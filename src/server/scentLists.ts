import { and, asc, count, desc, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import type { Scent } from "@/components/ScentName";
import { fragrance, profile, scentList, scentListItem, user } from "@/db/schema";
import { UserError } from "./errors";
import { requireFragrance } from "./fragrances";
import { limitAction } from "./limits";
import type { Db } from "./lists";

export const LIST_TITLE_MAX = 60;
const MAX_LISTS = 50;
const MAX_SCENTS = 100;

const titleInput = z.string().trim().min(1, "Give the list a name.").max(LIST_TITLE_MAX, `Keep the name under ${LIST_TITLE_MAX} characters.`);

export interface ListSummary { id: string; title: string; isPublic: boolean; scents: Scent[] }

async function withScents(db: Db, lists: { id: string; title: string; isPublic: boolean }[]): Promise<ListSummary[]> {
  if (lists.length === 0) return [];
  const rows = await db.select({ listId: scentListItem.listId, slug: fragrance.slug, name: fragrance.name, brand: fragrance.brand, concentration: fragrance.concentration })
    .from(scentListItem).innerJoin(fragrance, eq(fragrance.id, scentListItem.fragranceId))
    .where(and(inArray(scentListItem.listId, lists.map(({ id }) => id)), eq(fragrance.status, "approved")))
    .orderBy(asc(scentListItem.addedAt), asc(fragrance.slug));
  return lists.map((list) => ({ ...list, scents: rows.flatMap(({ listId, ...scent }) => (listId === list.id ? [scent] : [])) }));
}

const columns = { id: scentList.id, title: scentList.title, isPublic: scentList.isPublic };

export async function listOwnLists(db: Db, userId: string): Promise<ListSummary[]> {
  return withScents(db, await db.select(columns).from(scentList).where(eq(scentList.userId, userId)).orderBy(desc(scentList.createdAt)));
}

/** For a public page. A list needs both its own switch and the page's. */
export async function listPublicLists(db: Db, handle: string): Promise<ListSummary[]> {
  return withScents(db, await db.select(columns).from(scentList).innerJoin(profile, eq(profile.userId, scentList.userId))
    .where(and(eq(profile.handle, handle), eq(profile.isPublic, true), eq(scentList.isPublic, true))).orderBy(desc(scentList.createdAt)));
}

/** Null for a missing list and for a private one alike. */
export async function readList(db: Db, id: string, viewerId: string | null) {
  const [found] = await db.select({ ...columns, ownerId: scentList.userId, owner: user.name, handle: profile.handle, pageOn: profile.isPublic })
    .from(scentList).innerJoin(user, eq(user.id, scentList.userId)).leftJoin(profile, eq(profile.userId, scentList.userId)).where(eq(scentList.id, id));
  if (!found) return null;
  const mine = found.ownerId === viewerId;
  if (!mine && !(found.isPublic && found.pageOn)) return null;
  const [list] = await withScents(db, [{ id: found.id, title: found.title, isPublic: found.isPublic }]);
  return { ...list, mine, owner: found.owner, handle: found.pageOn ? found.handle : null, seenByOthers: found.isPublic && found.pageOn === true };
}

async function requireOwn(db: Db, userId: string, id: string) {
  const [own] = await db.select({ id: scentList.id }).from(scentList).where(and(eq(scentList.id, id), eq(scentList.userId, userId)));
  if (!own) throw new UserError("That list isn’t there anymore.");
}

export async function createList(db: Db, userId: string, title: unknown): Promise<string> {
  const name = titleInput.parse(title);
  await limitAction(db, userId, "list");
  const [{ lists }] = await db.select({ lists: count() }).from(scentList).where(eq(scentList.userId, userId));
  if (lists >= MAX_LISTS) throw new UserError(`You can have up to ${MAX_LISTS} lists.`);
  const id = crypto.randomUUID();
  await db.insert(scentList).values({ id, userId, title: name });
  return id;
}

const changes = z.object({ title: titleInput, isPublic: z.boolean() });

export async function saveList(db: Db, userId: string, id: string, input: unknown) {
  const data = changes.parse(input);
  await requireOwn(db, userId, id);
  await db.update(scentList).set(data).where(and(eq(scentList.id, id), eq(scentList.userId, userId)));
}

export async function deleteList(db: Db, userId: string, id: string) {
  await db.delete(scentList).where(and(eq(scentList.id, id), eq(scentList.userId, userId)));
}

export async function setOnList(db: Db, userId: string, id: string, slug: string, on: boolean) {
  await limitAction(db, userId, "list");
  await requireOwn(db, userId, id);
  const scent = await requireFragrance(db, slug, null);
  if (!on) {
    await db.delete(scentListItem).where(and(eq(scentListItem.listId, id), eq(scentListItem.fragranceId, scent.id)));
    return;
  }
  const [{ scents }] = await db.select({ scents: count() }).from(scentListItem).where(eq(scentListItem.listId, id));
  if (scents >= MAX_SCENTS) throw new UserError(`A list holds up to ${MAX_SCENTS} scents.`);
  await db.insert(scentListItem).values({ listId: id, fragranceId: scent.id }).onConflictDoNothing();
}
