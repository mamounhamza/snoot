import { eq } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { dupe, fragrance } from "@/db/schema";
import { closestByNotes, savingPercent, sharedNotes, type Closeness } from "@/domain/dupes";
import type { Note } from "@/domain/notes";
import { listFragrances, type Fragrance } from "./fragrances";
import type { Db } from "./lists";

export interface DupePair {
  original: Fragrance;
  dupe: Fragrance;
  closeness: Closeness;
  difference: string | null;
  sources: string[];
  shared: Note[];
  /** Whole percent less per ml, or null when a price is missing. */
  saving: number | null;
}

const RANK: Record<Closeness, number> = { "very close": 0, close: 1, "same idea": 2 };

/** Every known pair, closest first, then the biggest saving. The table is small, so pages filter it themselves. */
export async function listDupes(db: Db): Promise<DupePair[]> {
  const [original, copy] = [alias(fragrance, "original"), alias(fragrance, "copy")];
  const rows = await db.select({ pair: dupe, original, copy }).from(dupe)
    .innerJoin(original, eq(original.id, dupe.originalId))
    .innerJoin(copy, eq(copy.id, dupe.dupeId));
  return rows
    .filter((row) => row.original.status === "approved" && row.copy.status === "approved")
    .map((row) => ({
      original: row.original, dupe: row.copy,
      closeness: row.pair.closeness, difference: row.pair.difference, sources: row.pair.sources,
      shared: sharedNotes(row.original.notes, row.copy.notes), saving: savingPercent(row.original, row.copy),
    }))
    .sort((a, b) => RANK[a.closeness] - RANK[b.closeness] || (b.saving ?? 0) - (a.saving ?? 0) || (a.dupe.slug < b.dupe.slug ? -1 : 1));
}

/** Middle Eastern scents with the most similar published notes. NOT known dupes, and pages must say so. */
export async function closestMiddleEastern(db: Db, target: Fragrance): Promise<Fragrance[]> {
  const all = await listFragrances(db, null);
  return closestByNotes(target.notes, all.filter((other) => other.segment === "middle_eastern" && other.id !== target.id), all.map((other) => other.notes));
}
