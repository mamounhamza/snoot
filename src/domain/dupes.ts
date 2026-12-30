import { allNotes, noteWeights, type Note, type NotePyramid } from "./notes";

export const CLOSENESS = ["very close", "close", "same idea"] as const;
export type Closeness = (typeof CLOSENESS)[number];

export const CLOSENESS_TEXT: Record<Closeness, string> = {
  "very close": "Very close",
  close: "Close",
  "same idea": "Same idea",
};

/** Houses outside the Middle East that are also known for making their own version of famous scents. */
const OTHER_DUPE_HOUSES: ReadonlySet<string> = new Set(["Velixir"]);

export function isDupeHouse({ segment, brand }: { segment: string | null; brand: string }): boolean {
  return segment === "middle_eastern" || OTHER_DUPE_HOUSES.has(brand);
}

/** "Middle Eastern bottles", or just "bottles" when one of them comes from somewhere else. */
export function dupesInWords(dupes: readonly { segment: string | null }[], [one, many]: readonly [string, string]): string {
  return `${dupes.every(({ segment }) => segment === "middle_eastern") ? "Middle Eastern " : ""}${dupes.length === 1 ? one : many}`;
}

export interface Priced { priceUsd: number | null; sizeMl: number | null }

/** Bottles come in different sizes, so only the price per ml is a fair comparison. */
export function pricePerMl({ priceUsd, sizeMl }: Priced): number | null {
  return priceUsd === null || !sizeMl ? null : priceUsd / sizeMl;
}

/** How much less the dupe costs for the same amount, as a whole percent. Null when unknown or not cheaper. */
export function savingPercent(original: Priced, dupe: Priced): number | null {
  const [full, less] = [pricePerMl(original), pricePerMl(dupe)];
  if (full === null || less === null || less >= full) return null;
  return Math.round((1 - less / full) * 100);
}

/**
 * How alike two note lists are, from 0 to 1: the shared weight divided by all the weight.
 * (A weighted Jaccard index.) It compares what houses publish, not how things smell.
 */
export function noteOverlap(a: NotePyramid, b: NotePyramid, weight: (note: Note) => number): number {
  const [notesA, notesB] = [allNotes(a), allNotes(b)];
  const total = (notes: Note[]) => notes.reduce((sum, note) => sum + weight(note), 0);
  const shared = total(notesA.filter((note) => notesB.includes(note)));
  const all = total([...new Set([...notesA, ...notesB])]);
  return all === 0 ? 0 : shared / all;
}

export function sharedNotes(a: NotePyramid, b: NotePyramid): Note[] {
  const other = allNotes(b);
  return allNotes(a).filter((note) => other.includes(note));
}

/** Sharing fewer notes than this is coincidence. */
const MINIMUM_SHARED = 2;

/** For scents with no known dupe: the closest note lists. The page must never call these dupes. */
export function closestByNotes<T extends { notes: NotePyramid }>(target: NotePyramid, others: readonly T[], everything: readonly NotePyramid[], limit = 3): T[] {
  const weight = noteWeights(everything);
  return others
    .filter((other) => sharedNotes(target, other.notes).length >= MINIMUM_SHARED)
    .map((other) => ({ other, overlap: noteOverlap(target, other.notes, weight) }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map(({ other }) => other);
}
