import { and, count, eq, or } from "drizzle-orm";
import { z } from "zod";
import { fragrance } from "@/db/schema";
import { CONCENTRATIONS } from "@/domain/labels";
import { slugify } from "@/domain/matchup";
import { UserError } from "./errors";
import { limitAction } from "./limits";
import type { Db } from "./lists";

export type Fragrance = typeof fragrance.$inferSelect;

/** Approved entries are public. A submission is visible only to the person who sent it. */
function visibleTo(userId: string | null) {
  const approved = eq(fragrance.status, "approved");
  return userId ? or(approved, and(eq(fragrance.submittedBy, userId), eq(fragrance.status, "pending"))) : approved;
}

/** Alphabetical the way people expect, so "Étoile" sits with the E's. */
const order = new Intl.Collator("en");
const byHouse = (a: Fragrance, b: Fragrance) => order.compare(a.brand, b.brand) || order.compare(a.name, b.name);

/**
 * Almost every page needs the approved list, and reading 1,500 rows takes longer than the rest of the page.
 * The app itself never changes an approved scent (`npm run submissions` and `npm run setup` do, with the
 * app stopped), so the list is kept for a few minutes. That also stays right on a shared database.
 */
const KEEP_MS = 5 * 60 * 1000;
const approvedLists = new WeakMap<object, { rows: Promise<Fragrance[]>; readAt: number }>();

function approvedFragrances(db: Db): Promise<Fragrance[]> {
  const kept = approvedLists.get(db);
  if (kept && Date.now() - kept.readAt < KEEP_MS) return kept.rows;
  const rows = db.select().from(fragrance).where(eq(fragrance.status, "approved")).then((found) => found.sort(byHouse));
  approvedLists.set(db, { rows, readAt: Date.now() });
  // A failed read must not be remembered.
  rows.catch(() => approvedLists.delete(db));
  return rows;
}

export async function listFragrances(db: Db, userId: string | null): Promise<Fragrance[]> {
  const [approved, mine] = await Promise.all([
    approvedFragrances(db),
    userId ? db.select().from(fragrance).where(and(eq(fragrance.submittedBy, userId), eq(fragrance.status, "pending"))) : [],
  ]);
  return mine.length > 0 ? [...approved, ...mine].sort(byHouse) : [...approved];
}

export async function findFragrance(db: Db, slug: string, userId: string | null): Promise<Fragrance | null> {
  const [found] = await db.select().from(fragrance).where(and(eq(fragrance.slug, slug), visibleTo(userId)));
  return found ?? null;
}

export async function requireFragrance(db: Db, slug: string, userId: string | null): Promise<Fragrance> {
  const found = await findFragrance(db, slug, userId);
  if (!found) throw new UserError("We couldn't find that fragrance.");
  return found;
}

const line = (label: string, max: number) =>
  z.string().trim().min(1, `Enter the ${label}.`).max(max, `Keep the ${label} under ${max} characters.`)
    .regex(/[\p{L}\p{N}]/u, `The ${label} needs at least one letter or number.`);

export const submissionInput = z.object({
  name: line("fragrance name", 80),
  brand: line("brand", 60),
  concentration: z.enum(CONCENTRATIONS).nullable(),
});

const MAX_PENDING = 25;

export async function submitFragrance(db: Db, userId: string, input: unknown): Promise<Fragrance> {
  const data = submissionInput.parse(input);
  await limitAction(db, userId, "submit");

  const base = slugify(`${data.brand} ${data.name}`) || "fragrance";
  const mine = await listFragrances(db, userId);
  const same = (text: string) => slugify(text);
  const twin = mine.find(
    (entry) => same(entry.brand) === same(data.brand) && same(entry.name) === same(data.name) &&
      (entry.concentration === data.concentration || data.concentration === null),
  );
  if (twin) throw new UserError(`${twin.brand} ${twin.name} is already here. Search for it instead.`);

  const [{ pending }] = await db.select({ pending: count() }).from(fragrance)
    .where(and(eq(fragrance.submittedBy, userId), eq(fragrance.status, "pending")));
  if (pending >= MAX_PENDING) throw new UserError(`You can have ${MAX_PENDING} submissions waiting at once.`);

  // The random ending keeps one person from learning that someone else submitted the same name.
  const id = crypto.randomUUID();
  const [created] = await db.insert(fragrance).values({
    id: `sub_${id}`,
    slug: `${base}-${id.slice(0, 8)}`,
    ...data,
    needsReview: true,
    status: "pending",
    submittedBy: userId,
  }).returning();
  return created;
}
