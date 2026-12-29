import { describe, expect, it } from "vitest";
import type { CollectionEntry } from "@/domain/collection";
import type { Note } from "@/domain/notes";
import { canLogDay, dayName, overdueTurns, parseYear, RECAP_MINIMUM, yearGrid, yearInScent, type WearLog } from "@/domain/wear";

function entry(slug: string, extra: Partial<CollectionEntry> = {}): CollectionEntry {
  return {
    fragranceId: `id_${slug}`, slug, name: slug, brand: "House", concentration: null, families: [], label: "full_bottle",
    reaction: "loved", rank: null, score: null, seasons: [], occasions: [], addedAt: "2025-01-01T00:00:00.000Z", inCatalog: true, ...extra,
  };
}
const wore = (slug: string, ...days: string[]): WearLog[] => days.map((wornOn) => ({ fragranceId: `id_${slug}`, wornOn }));
const june = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `2026-06-${String(from + i).padStart(2, "0")}`);

describe("days that can be logged", () => {
  it("takes the past from 2000 on and one day of time zone slack, never more", () => {
    const can = (day: string) => canLogDay(day, "2026-06-15");
    expect(["2000-01-01", "2020-02-29", "2026-06-14", "2026-06-15", "2026-06-16"].every(can)).toBe(true);
    expect(["1999-12-31", "2026-06-17", "2027-06-15"].some(can)).toBe(false);
  });

  it("names a day without a time zone moving it", () => {
    expect(dayName("2026-12-01", "2026-12-29")).toBe("Tuesday 1 December");
    expect(dayName("2025-12-18", "2026-12-29")).toBe("Thursday 18 December 2025");
  });

  it("reads only years someone could have logged", () => {
    const today = "2026-12-29";
    expect([parseYear("2026", today), parseYear("2000", today)]).toEqual([2026, 2000]);
    for (const text of ["1999", "2027", "9999", "26", "02026", "2026.5", "-2026", " 2026", "2e3", "abcd", ""]) expect(parseYear(text, today), text).toBeNull();
    // On New Year's Eve in London it is already next year in Auckland.
    expect(parseYear("2027", "2026-12-31")).toBe(2027);
  });
});

describe("give these a turn", () => {
  const today = "2026-06-30";
  const shelf = [entry("a", { rank: 2 }), entry("b", { rank: 1 }), entry("c"), entry("recent")];

  it("waits for 30 days of history", () => {
    expect(overdueTurns(shelf, wore("a", "2026-06-01"), today)).toEqual([]);
    expect(overdueTurns(shelf, wore("a", "2026-05-31"), today)).not.toEqual([]);
    expect(overdueTurns(shelf, [], today)).toEqual([]);
  });

  it("puts never logged first, best ranked first, then the longest gap", () => {
    const wears = [...wore("c", "2026-03-01", "2026-04-17"), ...wore("recent", "2026-06-29")];
    expect(overdueTurns(shelf, wears, today)).toEqual([
      { fragranceId: "id_b", daysAgo: null }, { fragranceId: "id_a", daysAgo: null }, { fragranceId: "id_c", daysAgo: 74 },
    ]);
  });

  it("leaves out what isn't owned or wasn't liked, and stops at five", () => {
    const others = [entry("tried", { label: "tried" }), entry("empty", { label: "used_up" }), entry("want", { label: "want" }), entry("bad", { reaction: "disliked" })];
    const wears = wore("recent", "2026-01-01", "2026-06-29");
    expect(overdueTurns([...others, entry("recent")], wears, today)).toEqual([]);
    expect(overdueTurns(["1", "2", "3", "4", "5", "6"].map((slug) => entry(slug)), wears, today)).toHaveLength(5);
  });
});

describe("year in scent", () => {
  it("has a cell for every day, leap years included", () => {
    expect(yearGrid(2026, [], new Map()).flat()).toHaveLength(365);
    const leap = yearGrid(2024, wore("a", "2024-02-29"), new Map([["id_a", "a"]]));
    expect(leap.flat()).toHaveLength(366);
    expect(leap[1][28]).toEqual(["a"]);
  });

  it("gives no recap one day short of the minimum, but still shows the days", () => {
    const data = yearInScent(2026, [entry("a")], wore("a", ...june(1, RECAP_MINIMUM - 1)), new Map());
    expect(data).toMatchObject({ daysLogged: RECAP_MINIMUM - 1, recap: null });
    expect(data.grid[5][0]).toEqual(["a"]);
  });

  it("counts only that year, only what is still on the shelf, and a day with two scents once", () => {
    const shelf = [
      entry("a", { rank: 1, score: 10 }),
      entry("b", { rank: 3, score: 8, addedAt: "2026-02-01T00:00:00.000Z" }),
      entry("c", { rank: 2, score: 9, addedAt: "2026-03-01T00:00:00.000Z" }),
    ];
    const wears = [...wore("a", ...june(1, 7)), ...wore("b", ...june(7, 10)), ...wore("b", "2025-12-31", "2027-01-01"), ...wore("removed", ...june(11, 30))];
    const notes = new Map<string, Note[]>([["id_a", ["rose", "vanilla"]], ["id_b", ["vanilla"]], ["id_removed", ["oud"]]]);
    const data = yearInScent(2026, shelf, wears, notes);
    expect(data.daysLogged).toBe(10);
    expect(data.grid[5][6]).toEqual(["a", "b"]);
    expect(data.recap).toEqual({
      mostWorn: { slug: "a", name: "a", brand: "House", days: 7 },
      topNote: { note: "vanilla", days: 10 },
      bestNew: { slug: "c", name: "c", brand: "House", score: 9 },
    });
  });

  it("copes with no published notes and nothing added that year", () => {
    expect(yearInScent(2026, [entry("a")], wore("a", ...june(1, 10)), new Map()).recap).toMatchObject({ topNote: null, bestNew: null });
  });
});
