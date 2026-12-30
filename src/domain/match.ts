/**
 * How alike two noses are: of every two scents both people ranked, how often would they pick
 * the same one? The same question the app asks while ranking, so the number means something.
 */

/** Fewer shared scents than this give so few pairs that the number would be luck. */
export const MATCH_MINIMUM = 4;

export interface Match { inCommon: number; percent: number | null }

export interface Scored { slug: string; score: number }

export function tasteMatch(first: readonly Scored[], second: readonly Scored[]): Match {
  const others = new Map(second.map(({ slug, score }) => [slug, score]));
  const shared = first.flatMap(({ slug, score }) => (others.has(slug) ? [[score, others.get(slug)!]] : []));
  if (shared.length < MATCH_MINIMUM) return { inCommon: shared.length, percent: null };
  let same = 0;
  let pairs = 0;
  for (let i = 0; i < shared.length; i++) {
    for (let j = i + 1; j < shared.length; j++) {
      pairs += 1;
      if ((shared[i][0] - shared[j][0]) * (shared[i][1] - shared[j][1]) > 0) same += 1;
    }
  }
  return { inCommon: shared.length, percent: Math.round((same / pairs) * 100) };
}

/** Scents they loved that you haven't ranked, best first. */
export function lovedByThem<T extends { slug: string; reaction: string; score: number }>(theirs: readonly T[], mine: ReadonlySet<string>, limit: number): T[] {
  return theirs.filter(({ slug, reaction }) => reaction === "loved" && !mine.has(slug)).sort((a, b) => b.score - a.score).slice(0, limit);
}

export const GUESS_ROUNDS = 5;
/** Below this there aren't enough different pairs for a round. */
export const GUESS_MINIMUM = 5;

/** Pairs from someone's list to guess about. Neighbors on a long list are a coin toss even for its owner, so they are at least two places apart. */
export function guessPairs<T>(ranked: readonly T[], random: () => number = Math.random): [better: T, worse: T][] {
  if (ranked.length < GUESS_MINIMUM) return [];
  const pairs: [number, number][] = [];
  for (let i = 0; i < ranked.length; i++) for (let j = i + 2; j < ranked.length; j++) pairs.push([i, j]);
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.slice(0, GUESS_ROUNDS).map(([better, worse]) => [ranked[better], ranked[worse]]);
}

export interface Tally { ranked: number; thisMonth: number; houses: number }
export type BoardSort = keyof Tally;

/** Equal counts share a place, and the next one skips ahead, like in sport. */
export function placeOnBoard<T extends Tally>(people: readonly T[], sort: BoardSort): (T & { place: number })[] {
  const sorted = [...people].sort((a, b) => b[sort] - a[sort] || b.ranked - a.ranked);
  return sorted.map((person) => ({ ...person, place: 1 + sorted.filter((other) => other[sort] > person[sort]).length }));
}

/** "3 hours ago" */
export function ago(then: Date, now: Date): string {
  const minutes = Math.max(0, Math.floor((now.getTime() - then.getTime()) / 60_000));
  const say = (amount: number, unit: string) => `${amount} ${unit}${amount === 1 ? "" : "s"} ago`;
  if (minutes < 2) return "just now";
  if (minutes < 60) return say(minutes, "minute");
  if (minutes < 24 * 60) return say(Math.floor(minutes / 60), "hour");
  const days = Math.floor(minutes / (24 * 60));
  if (days < 30) return say(days, "day");
  return days < 365 ? say(Math.floor(days / 30), "month") : say(Math.floor(days / 365), "year");
}
