import { describe, expect, it } from "vitest";
import type { Note, NotePyramid } from "@/domain/notes";
import { compareOnPaper, type OnPaperScent } from "@/domain/onPaper";
import { closestOnShelf } from "@/domain/shelf";
import { yourVerdict } from "@/domain/verdict";

const pyramid = (heart: Note[]): NotePyramid => ({ top: [], heart, base: [] });

describe("your verdict on a dupe", () => {
  const slugs = { original: "angel", dupe: "khamrah" };
  const placed = (slug: string, rank: number | null, score: number | null) => ({ slug, name: slug, rank, score });
  it("compares your own ranks", () => {
    expect(yourVerdict(placed("angel", 5, 7), placed("khamrah", 2, 9), slugs)).toEqual({ kind: "both", text: "You put khamrah 3 places above angel", scores: [7, 9] });
    expect(yourVerdict(placed("angel", 1, 9), placed("khamrah", 2, 8), slugs)).toMatchObject({ text: "You put angel 1 place above khamrah" });
  });
  it("points to the one you haven't ranked", () => {
    expect(yourVerdict(placed("angel", 1, 9), placed("khamrah", null, null), slugs)).toMatchObject({ kind: "one", rankNext: "khamrah" });
    expect(yourVerdict(undefined, placed("khamrah", 1, 9), slugs)).toMatchObject({ kind: "one", rankNext: "angel" });
  });
  it("says nothing without a rank", () => expect(yourVerdict(placed("angel", null, null), undefined, slugs)).toBeNull());
});

describe("closest on your shelf", () => {
  const entry = (fragranceId: string, notes: Note[]) => ({ fragranceId, notes: pyramid(notes) });
  const target = pyramid(["vanilla", "tobacco", "rum"]);
  const shelf = [entry("far", ["lemon"]), entry("near", ["vanilla", "tobacco"]), entry("pair", ["lemon"]), entry("nearer", ["vanilla", "tobacco", "rum"])];
  const everything = [target, ...shelf.map(({ notes }) => notes)];
  it("puts known pairs first and needs two shared notes otherwise", () => {
    const { known, similar } = closestOnShelf(target, shelf, new Set(["pair"]), everything);
    expect(known.map((item) => item.fragranceId)).toEqual(["pair"]);
    expect(similar.map((item) => item.fragranceId)).toEqual(["nearer", "near"]);
  });
  it("never shows more than three", () => {
    const many = Array.from({ length: 6 }, (_, index) => entry(`e${index}`, ["vanilla", "rum"]));
    const { known, similar } = closestOnShelf(target, many, new Set(["e0", "e5"]), everything);
    expect(known.length + similar.length).toBe(3);
  });
});

describe("two scents on paper", () => {
  const scent = (more: Partial<OnPaperScent>): OnPaperScent =>
    ({ concentration: "Eau de Parfum", segment: "niche", families: [], seasons: [], notes: pyramid([]), priceUsd: null, sizeMl: null, ...more });
  it("splits the notes three ways", () => {
    const { shared, onlyA, onlyB } = compareOnPaper(scent({ notes: pyramid(["rose", "oud"]) }), scent({ notes: pyramid(["oud", "lemon"]) }));
    expect([shared, onlyA, onlyB]).toEqual([["oud"], ["rose"], ["lemon"]]);
  });
  it("folds matching facts into one line, whatever their order", () => {
    const { same, different } = compareOnPaper(scent({ seasons: ["winter", "fall"] }), scent({ seasons: ["fall", "winter"], segment: "designer" }));
    expect(same).toEqual(["Eau de Parfum", "Fall, winter"]);
    expect(different).toEqual([{ term: "Kind of house", a: "Niche", b: "Designer" }]);
  });
  it("says when one price is missing and stays quiet when both are", () => {
    const priced = compareOnPaper(scent({ priceUsd: 100, sizeMl: 50 }), scent({})).different;
    expect(priced).toEqual([{ term: "Price", a: "About $100 for 50 ml", b: "No price yet" }]);
    expect(compareOnPaper(scent({}), scent({})).different).toEqual([]);
  });
});
