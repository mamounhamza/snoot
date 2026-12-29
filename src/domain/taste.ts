import type { CollectionEntry } from "./collection";
import { allNotes, type Note, type NotePyramid } from "./notes";
import { favoriteNotes } from "./recommend";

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

export interface TasteNote { note: Note; count: number; averageScore: number }

/** The favorite notes, strongest first, with the numbers behind each one so nobody has to take our word for it. */
export function tasteNotes(ranked: readonly { score: number; notes: NotePyramid }[], everything: readonly NotePyramid[]): TasteNote[] {
  // A scent without known notes teaches nothing, so it doesn't count toward the minimum either.
  const known = ranked.filter(({ notes }) => allNotes(notes).length > 0);
  return favoriteNotes(known, everything).map((note) => {
    const scores = known.filter(({ notes }) => allNotes(notes).includes(note)).map(({ score }) => score);
    return { note, count: scores.length, averageScore: scores.reduce((sum, score) => sum + score, 0) / scores.length };
  });
}
