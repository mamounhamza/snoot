import type { Reaction } from "./ranking";

export interface PublicEntry {
  slug: string;
  name: string;
  brand: string;
  concentration: string | null;
  reaction: Reaction;
  rank: number;
  score: number;
}

export interface SharedEntry { slug: string; name: string; brand: string; mine: number; theirs: number }

/** Smaller gaps than this are normal noise between two lists of different lengths. */
const DISAGREEMENT_GAP = 2;
const ROWS_SHOWN = 5;

export function compareLists(first: readonly PublicEntry[], second: readonly PublicEntry[]) {
  const others = new Map(second.map((entry) => [entry.slug, entry]));
  const shared = first.flatMap((entry) => {
    const other = others.get(entry.slug);
    return other ? [{ entry, other }] : [];
  });
  const toRow = ({ entry, other }: (typeof shared)[number]): SharedEntry => ({
    slug: entry.slug, name: entry.name, brand: entry.brand, mine: entry.score, theirs: other.score,
  });
  // A 10 and an 8 are far apart, but if both people loved it they agree. So a scent is on one list or the other.
  const bothLoved = ({ entry, other }: (typeof shared)[number]) => entry.reaction === "loved" && other.reaction === "loved";
  return {
    inCommon: shared.length,
    favorites: shared
      .filter(bothLoved)
      .map(toRow)
      .sort((a, b) => b.mine + b.theirs - (a.mine + a.theirs))
      .slice(0, ROWS_SHOWN),
    disagreements: shared
      .filter((pair) => !bothLoved(pair))
      .map(toRow)
      .filter((row) => Math.abs(row.mine - row.theirs) >= DISAGREEMENT_GAP)
      .sort((a, b) => Math.abs(b.mine - b.theirs) - Math.abs(a.mine - a.theirs))
      .slice(0, ROWS_SHOWN),
  };
}
