import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { wear } from "@/db/schema";
import { canBeRanked } from "@/domain/labels";
import { daysBetween, type WearLog } from "@/domain/wear";
import { findItem } from "./collection";
import { UserError } from "./errors";
import { requireFragrance } from "./fragrances";
import type { Db } from "./lists";

const day = z.iso.date();

export async function listWears(db: Db, userId: string): Promise<WearLog[]> {
  return db.select({ fragranceId: wear.fragranceId, wornOn: wear.wornOn })
    .from(wear).where(eq(wear.userId, userId)).orderBy(desc(wear.wornOn));
}

/** The browser sends the date, because only it knows what "today" is where the person lives. */
export async function logWear(db: Db, userId: string, slug: string, today: string, serverToday = new Date().toISOString().slice(0, 10)) {
  day.parse(today);
  // Time zones reach one day either way. Anything further isn't today anywhere.
  if (Math.abs(daysBetween(serverToday, today)) > 1) throw new UserError("Check the date on your device.");
  const scent = await requireFragrance(db, slug, userId);
  const item = await findItem(db, userId, scent.id);
  if (!item || !canBeRanked(item.label)) throw new UserError("Add this fragrance to your collection first.");
  await db.insert(wear).values({ userId, fragranceId: scent.id, wornOn: today }).onConflictDoNothing();
}

export async function removeWear(db: Db, userId: string, slug: string, wornOn: string) {
  day.parse(wornOn);
  const scent = await requireFragrance(db, slug, userId);
  await db.delete(wear).where(and(eq(wear.userId, userId), eq(wear.fragranceId, scent.id), eq(wear.wornOn, wornOn)));
}
