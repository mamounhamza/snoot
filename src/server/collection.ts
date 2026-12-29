import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { collectionItem, fragrance, rankingSession } from "@/db/schema";
import type { CollectionEntry } from "@/domain/collection";
import { MAX_IMPORT_LINES } from "@/domain/importList";
import { canBeRanked, LABELS, OCCASIONS, SEASONS, type Label } from "@/domain/labels";
import { flattenGroups, without } from "@/domain/ranking";
import { UserError } from "./errors";
import { listFragrances, requireFragrance } from "./fragrances";
import { limitAction } from "./limits";
import { clearPlace, lockList, readGroups, saveGroup, type Db } from "./lists";
import type { Database } from "@/db/client";

/** Everything on one person's shelf, without the private notes and price. */
export async function listCollection(db: Db, userId: string): Promise<CollectionEntry[]> {
  const rows = await db.select({ item: collectionItem, scent: fragrance })
    .from(collectionItem)
    .innerJoin(fragrance, eq(fragrance.id, collectionItem.fragranceId))
    .where(eq(collectionItem.userId, userId))
    .orderBy(desc(collectionItem.createdAt));
  const places = new Map(flattenGroups(await readGroups(db, userId)).map((place) => [place.id, place]));

  return rows.map(({ item, scent }) => {
    const place = places.get(scent.id);
    return {
      fragranceId: scent.id,
      slug: scent.slug,
      name: scent.name,
      brand: scent.brand,
      concentration: scent.concentration,
      families: scent.families,
      label: item.label,
      reaction: item.reaction,
      rank: place?.rank ?? null,
      score: place?.score ?? null,
      seasons: item.seasons.length ? item.seasons : scent.seasons,
      occasions: item.occasions.length ? item.occasions : scent.occasions,
      addedAt: item.createdAt.toISOString(),
      inCatalog: scent.status === "approved",
    };
  });
}

export async function findItem(db: Db, userId: string, fragranceId: string) {
  const [item] = await db.select().from(collectionItem)
    .where(and(eq(collectionItem.userId, userId), eq(collectionItem.fragranceId, fragranceId)));
  return item ?? null;
}

/** Add to the shelf, or change the label of something already there. */
export async function setLabel(db: Database, userId: string, slug: string, label: Label) {
  z.enum(LABELS).parse(label);
  await db.transaction(async (tx) => {
    await lockList(tx, userId);
    const scent = await requireFragrance(tx, slug, userId);
    if (!canBeRanked(label)) await takeOffList(tx, userId, scent.id);
    await tx.insert(collectionItem)
      .values({ id: crypto.randomUUID(), userId, fragranceId: scent.id, label })
      .onConflictDoUpdate({ target: [collectionItem.userId, collectionItem.fragranceId], set: { label } });
  });
}

/** Saves a wish. Unlike setLabel, it leaves anything already in the collection alone, so it can't cost someone a rank. */
export async function addWant(db: Database, userId: string, slug: string) {
  await db.transaction(async (tx) => {
    await lockList(tx, userId);
    const scent = await requireFragrance(tx, slug, userId);
    await tx.insert(collectionItem)
      .values({ id: crypto.randomUUID(), userId, fragranceId: scent.id, label: "want" })
      .onConflictDoNothing();
  });
}

/** Takes a wish back. Undo is one quick tap, so it never deletes something owned or anything the person wrote. */
export async function undoWant(db: Database, userId: string, slug: string) {
  await db.transaction(async (tx) => {
    await lockList(tx, userId);
    const scent = await requireFragrance(tx, slug, userId);
    const item = await findItem(tx, userId, scent.id);
    if (!item) return;
    if (item.label !== "want") throw new UserError("You have this one now, so it stays in your collection.");
    if (item.notes || item.pricePaidCents !== null || item.seasons.length > 0 || item.occasions.length > 0) {
      throw new UserError("You saved details on this one. Remove it from its own page.");
    }
    await tx.delete(collectionItem).where(eq(collectionItem.id, item.id));
  });
}

const importInput = z.array(z.object({ slug: z.string().min(1).max(200), label: z.enum(LABELS) }))
  .min(1, "Pick at least one fragrance.")
  .max(MAX_IMPORT_LINES, `Add up to ${MAX_IMPORT_LINES} at a time.`)
  .refine((items) => new Set(items.map((item) => item.slug)).size === items.length, "The same fragrance is on the list twice.");

/** Adds a pasted list, all of it or nothing. What is already there stays as it is. Returns the slugs that are new. */
export async function importItems(db: Database, userId: string, input: unknown): Promise<string[]> {
  const items = importInput.parse(input);
  await limitAction(db, userId, "import");
  return db.transaction(async (tx) => {
    await lockList(tx, userId);
    const ids = new Map((await listFragrances(tx, userId)).map((scent) => [scent.slug, scent.id]));
    const rows = items.map(({ slug, label }) => {
      const fragranceId = ids.get(slug);
      if (!fragranceId) throw new UserError("One of those isn’t in the catalog anymore. Nothing was added, so check the list again.");
      return { id: crypto.randomUUID(), userId, fragranceId, label };
    });
    const added = await tx.insert(collectionItem).values(rows).onConflictDoNothing().returning({ fragranceId: collectionItem.fragranceId });
    const isNew = new Set(added.map((item) => item.fragranceId));
    return items.filter(({ slug }) => isNew.has(ids.get(slug)!)).map(({ slug }) => slug);
  });
}

/** Clears the rank and closes the gap it leaves. */
export async function takeOffList(tx: Db, userId: string, fragranceId: string) {
  const item = await findItem(tx, userId, fragranceId);
  await tx.delete(rankingSession)
    .where(and(eq(rankingSession.userId, userId), eq(rankingSession.fragranceId, fragranceId)));
  if (!item?.reaction) return;
  const groups = await readGroups(tx, userId);
  await clearPlace(tx, userId, fragranceId);
  await saveGroup(tx, userId, item.reaction, without(groups[item.reaction], fragranceId));
}

/**
 * Past votes stay saved, but they need ownership of both fragrances to count, so
 * removing one hides its votes. Adding it back brings them back.
 */
export async function removeItem(db: Database, userId: string, slug: string) {
  await db.transaction(async (tx) => {
    await lockList(tx, userId);
    const scent = await requireFragrance(tx, slug, userId);
    await takeOffList(tx, userId, scent.id);
    await tx.delete(collectionItem)
      .where(and(eq(collectionItem.userId, userId), eq(collectionItem.fragranceId, scent.id)));
  });
}

export const detailsInput = z.object({
  notes: z.string().trim().max(2000, "Keep notes under 2,000 characters."),
  // Money is stored in cents, so sums never pick up rounding errors.
  price: z.string().trim().regex(/^(\d{1,6}([.,]\d{1,2})?)?$/, "Enter a price like 85 or 85.50."),
  seasons: z.array(z.enum(SEASONS)).max(SEASONS.length),
  occasions: z.array(z.enum(OCCASIONS)).max(OCCASIONS.length),
});

export async function saveDetails(db: Db, userId: string, slug: string, input: unknown) {
  const data = detailsInput.parse(input);
  const scent = await requireFragrance(db, slug, userId);
  const updated = await db.update(collectionItem)
    .set({
      notes: data.notes || null,
      pricePaidCents: data.price ? Math.round(Number(data.price.replace(",", ".")) * 100) : null,
      seasons: [...new Set(data.seasons)],
      occasions: [...new Set(data.occasions)],
    })
    .where(and(eq(collectionItem.userId, userId), eq(collectionItem.fragranceId, scent.id)))
    .returning({ id: collectionItem.id });
  if (updated.length === 0) throw new UserError("Add this fragrance to your collection first.");
}
