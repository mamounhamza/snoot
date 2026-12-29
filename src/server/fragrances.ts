import { and, asc, count, eq, or } from "drizzle-orm";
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

export async function listFragrances(db: Db, userId: string | null): Promise<Fragrance[]> {
  return db.select().from(fragrance).where(visibleTo(userId)).orderBy(asc(fragrance.brand), asc(fragrance.name));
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
