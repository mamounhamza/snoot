import { describe, expect, it } from "vitest";
import { ago, GUESS_MINIMUM, GUESS_ROUNDS, guessPairs, lovedByThem, MATCH_MINIMUM, placeOnBoard, tasteMatch } from "@/domain/match";
import { groupBy } from "@/domain/groupBy";

const list = (...slugs: string[]) => slugs.map((slug, index) => ({ slug, score: 10 - index }));

describe("taste match", () => {
  it("is 100 for the same order, 0 for the opposite, and ignores what only one ranked", () => {
    expect(tasteMatch(list("a", "b", "c", "d"), list("a", "x", "b", "c", "d"))).toEqual({ inCommon: 4, percent: 100 });
    expect(tasteMatch(list("a", "b", "c", "d"), list("d", "c", "b", "a"))).toEqual({ inCommon: 4, percent: 0 });
  });
  it("is the share of pairs both would pick the same way", () => {
    // Only a and b are swapped, so 5 of the 6 pairs agree.
    expect(tasteMatch(list("a", "b", "c", "d"), list("b", "a", "c", "d")).percent).toBe(83);
  });
  it("says nothing until there is enough in common", () => {
    expect(tasteMatch(list("a", "b", "c"), list("a", "b", "c"))).toEqual({ inCommon: MATCH_MINIMUM - 1, percent: null });
  });
});

describe("the guessing game", () => {
  it("deals different pairs, the better one first, never next to each other", () => {
    const ranked = Array.from({ length: 12 }, (_, index) => index);
    const pairs = guessPairs(ranked);
    expect(pairs).toHaveLength(GUESS_ROUNDS);
    expect(new Set(pairs.map(String)).size).toBe(GUESS_ROUNDS);
    for (const [better, worse] of pairs) expect(worse - better).toBeGreaterThanOrEqual(2);
  });
  it("has enough for a full round at the minimum, and none below it", () => {
    expect(guessPairs(Array.from({ length: GUESS_MINIMUM }, (_, i) => i))).toHaveLength(GUESS_ROUNDS);
    expect(guessPairs([1, 2, 3, 4])).toEqual([]);
  });
});

it("suggests what they loved and you don't have, best first", () => {
  const theirs = [{ slug: "a", reaction: "loved", score: 8 }, { slug: "b", reaction: "loved", score: 10 }, { slug: "c", reaction: "fine", score: 6 }, { slug: "d", reaction: "loved", score: 9 }];
  expect(lovedByThem(theirs, new Set(["d"]), 5).map(({ slug }) => slug)).toEqual(["b", "a"]);
});

it("shares a place between equal counts", () => {
  const people = [[3, 9], [5, 5], [3, 4], [0, 1]].map(([thisMonth, ranked]) => ({ thisMonth, ranked, houses: 1 }));
  expect(placeOnBoard(people, "thisMonth").map(({ place, ranked }) => [place, ranked])).toEqual([[1, 5], [2, 9], [2, 4], [4, 1]]);
});

it("says how long ago in plain words", () => {
  const now = new Date("2026-06-15T12:00:00Z");
  const before = (minutes: number) => ago(new Date(now.getTime() - minutes * 60_000), now);
  expect([-5, 1, 30, 60, 60 * 30, 60 * 24 * 45, 60 * 24 * 800].map(before)).toEqual(["just now", "just now", "30 minutes ago", "1 hour ago", "1 day ago", "1 month ago", "2 years ago"]);
});

it("groups like Map.groupBy", () => {
  const numbers = [1, 2, 3, 4, 5];
  expect([...groupBy(numbers, (n) => n % 2)]).toEqual([[1, [1, 3, 5]], [0, [2, 4]]]);
});
