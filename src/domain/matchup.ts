import { MIN_PUBLIC_VOTES } from "@/config/app";
import type { Reaction } from "./ranking";

/** Sorting the two ids makes "A vs B" and "B vs A" the same database row. */
export function sortPair(a: string, b: string): [string, string] {
  if (a === b) throw new Error("A fragrance cannot face itself.");
  return a < b ? [a, b] : [b, a];
}

export function pairKey(a: string, b: string): string {
  return sortPair(a, b).join("|");
}

const SEPARATOR = "-vs-";

export function matchupSlug(slugA: string, slugB: string): string {
  return sortPair(slugA, slugB).join(SEPARATOR);
}

/** Fragrance slugs never contain "-vs-" (see slugify), so there is exactly one place to split. */
export function parseMatchupSlug(pair: string): [string, string] | null {
  const parts = pair.split(SEPARATOR);
  if (parts.length !== 2 || !parts[0] || !parts[1] || parts[0] === parts[1]) return null;
  return [parts[0], parts[1]];
}

export type MatchupResult =
  | { status: "waiting"; needed: number }
  | { status: "ready"; total: number; percentA: number; percentB: number };

/**
 * The split is left out completely below the threshold, so it can't leak through
 * page data even though the page doesn't show it.
 */
export function matchupResult(votesA: number, votesB: number): MatchupResult {
  const total = votesA + votesB;
  if (total < MIN_PUBLIC_VOTES) return { status: "waiting", needed: MIN_PUBLIC_VOTES };
  const percentA = Math.round((votesA / total) * 100);
  return { status: "ready", total, percentA, percentB: 100 - percentA };
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/(^|-)vs(?=-|$)/g, "$1versus");
}

export interface DeckEntry { fragranceId: string; slug: string; rank: number | null; reaction?: Reaction | null }

const DECK_SIZE = 20;

/**
 * Pairs the person hasn't voted on yet. Neighbors on their list come first, because
 * a close call says more than number 1 against number 40. One they loved against one
 * they didn't is already answered, so it isn't asked.
 */
export function buildDeck<T extends DeckEntry>(owned: readonly T[], voted: ReadonlySet<string>): [T, T][] {
  const pairs: { pair: [T, T]; distance: number }[] = [];
  owned.forEach((first, i) => {
    for (const second of owned.slice(i + 1)) {
      if (voted.has(pairKey(first.fragranceId, second.fragranceId))) continue;
      if (first.reaction && second.reaction && first.reaction !== second.reaction) continue;
      const distance = first.rank && second.rank ? Math.abs(first.rank - second.rank) : Infinity;
      pairs.push({ pair: [first, second], distance });
    }
  });
  return pairs
    .sort((a, b) => (a.distance === b.distance ? 0 : a.distance - b.distance))
    .slice(0, DECK_SIZE)
    .map(({ pair }) => pair);
}
