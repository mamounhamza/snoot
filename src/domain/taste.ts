import type { CollectionEntry } from "./collection";

/** With fewer ranked fragrances than this, a "profile" would mostly be noise. */
export const TASTE_MINIMUM = 8;
/** One bottle isn't a pattern. */
const MINIMUM_PER_ROW = 2;
const ROWS_SHOWN = 4;

export interface TasteRow { name: string; count: number; averageScore: number }

export type TasteProfile =
  | { status: "waiting"; ranked: number; needed: number }
  | { status: "ready"; ranked: number; brands: TasteRow[]; seasons: TasteRow[]; families: TasteRow[] };

function averages(entries: readonly CollectionEntry[], namesOf: (entry: CollectionEntry) => readonly string[]): TasteRow[] {
  const scores = new Map<string, number[]>();
  for (const entry of entries) {
    for (const name of namesOf(entry)) scores.set(name, [...(scores.get(name) ?? []), entry.score!]);
  }
  return [...scores]
    .filter(([, list]) => list.length >= MINIMUM_PER_ROW)
    .map(([name, list]) => ({
      name,
      count: list.length,
      averageScore: list.reduce((sum, score) => sum + score, 0) / list.length,
    }))
    .sort((a, b) => b.averageScore - a.averageScore || b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, ROWS_SHOWN);
}

export function tasteProfile(entries: readonly CollectionEntry[]): TasteProfile {
  const ranked = entries.filter((entry) => entry.score !== null);
  if (ranked.length < TASTE_MINIMUM) {
    return { status: "waiting", ranked: ranked.length, needed: TASTE_MINIMUM };
  }
  return {
    status: "ready",
    ranked: ranked.length,
    brands: averages(ranked, (entry) => [entry.brand]),
    seasons: averages(ranked, (entry) => entry.seasons),
    families: averages(ranked, (entry) => entry.families),
  };
}
