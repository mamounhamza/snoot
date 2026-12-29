import { and, desc, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { fragrance, wear } from "@/db/schema";
import { canBeRanked } from "@/domain/labels";
import { allNotes } from "@/domain/notes";
import { canLogDay, daysBetween, yearInScent, type WearLog, type YearInScent } from "@/domain/wear";
import { findItem, listCollection } from "./collection";
import { UserError } from "./errors";
import { requireFragrance } from "./fragrances";
import { limitAction } from "./limits";
import type { Db } from "./lists";

const day = z.iso.date("That isn't a date.");

const utcToday = () => new Date().toISOString().slice(0, 10);

export async function listWears(db: Db, userId: string): Promise<WearLog[]> {
  return db.select({ fragranceId: wear.fragranceId, wornOn: wear.wornOn })
    .from(wear).where(eq(wear.userId, userId)).orderBy(desc(wear.wornOn));
}

/** The browser sends the date, because only it knows what "today" is where the person lives. Past days are fine, for one you missed. */
export async function logWear(db: Db, userId: string, slug: string, wornOn: string, serverToday = utcToday()) {
  day.parse(wornOn);
  if (!canLogDay(wornOn, serverToday)) {
    throw new UserError(daysBetween(serverToday, wornOn) > 1 ? "Check the date. That day hasn't happened yet." : "Check the date. The log starts in 2000.");
  }
  const scent = await requireFragrance(db, slug, userId);
  const item = await findItem(db, userId, scent.id);
  if (!item || !canBeRanked(item.label)) throw new UserError("Add this fragrance to your collection first.");
  await limitAction(db, userId, "wear");
  await db.insert(wear).values({ userId, fragranceId: scent.id, wornOn }).onConflictDoNothing();
}

export async function removeWear(db: Db, userId: string, slug: string, wornOn: string) {
  day.parse(wornOn);
  const scent = await requireFragrance(db, slug, userId);
  await db.delete(wear).where(and(eq(wear.userId, userId), eq(wear.fragranceId, scent.id), eq(wear.wornOn, wornOn)));
}

/** One person's year, for the recap page and its images. Built from the shelf list, which never holds private notes or prices. */
export async function readYear(db: Db, userId: string, year: number): Promise<YearInScent> {
  const [shelf, wears] = await Promise.all([listCollection(db, userId), listWears(db, userId)]);
  const entries = shelf.filter((entry) => canBeRanked(entry.label));
  const ids = [...new Set(wears.map((log) => log.fragranceId))];
  const published = ids.length === 0 ? [] : await db.select({ id: fragrance.id, notes: fragrance.notes }).from(fragrance).where(inArray(fragrance.id, ids));
  return yearInScent(year, entries, wears, new Map(published.map(({ id, notes }) => [id, allNotes(notes)])));
}
