import { describe, expect, it } from "vitest";
import { catalog } from "@/db/seed/catalog";
import { describeFilter, filterCollection, NO_FILTER, type ShelfEntry } from "@/domain/collection";
import { compareLists, type PublicEntry } from "@/domain/compareLists";
import { costPerWear, whatIsMissing } from "@/domain/costPerWear";
import { createMatcher, importProblem, matchList, matchListInSlices, MAX_IMPORT_CHARACTERS, MAX_IMPORT_LINES, splitLines } from "@/domain/importList";
import type { Note } from "@/domain/notes";
import { buildWantList, sortWantList, type WantScent } from "@/domain/wantList";

describe("comparing two lists", () => {
  const item = (slug: string, reaction: PublicEntry["reaction"], score: number): PublicEntry =>
    ({ slug, name: slug, brand: "House", concentration: null, reaction, rank: 1, score });

  it("never puts one scent under both headings, even when the scores are far apart", () => {
    // Six shared loves, so one falls off the end of "You both love". It must not turn up as a disagreement.
    const loves = ["a", "b", "c", "d", "e", "f"];
    const result = compareLists(
      [...loves.map((slug) => item(slug, "loved", 10)), item("x", "loved", 9)],
      [...loves.map((slug) => item(slug, "loved", 7)), item("x", "disliked", 2)],
    );
    expect(result.favorites).toHaveLength(5);
    expect(result.disagreements.map((row) => row.slug)).toEqual(["x"]);
  });
});

describe("cost per wear", () => {
  it("divides the price paid by the logged wears", () => {
    expect(costPerWear(8820, 21)).toEqual({ status: "ready", each: "4.20", wears: 21 });
  });

  it("names what is missing", () => {
    const missing = (cents: number | null, wears: number) => {
      const cost = costPerWear(cents, wears);
      return cost.status === "waiting" ? whatIsMissing(cost) : null;
    };
    expect(missing(null, 0)).toBe("Add the price you paid and log 3 more wears to see what each wear costs you.");
    expect(missing(null, 5)).toBe("Add the price you paid to see what each wear costs you.");
    expect(missing(5000, 2)).toBe("Log 1 more wear to see what each wear costs you.");
    expect(missing(0, 3)).toBeNull();
  });
});

describe("collection filters", () => {
  const entry = (slug: string, extra: Partial<ShelfEntry>): ShelfEntry => ({
    fragranceId: slug, slug, name: slug, brand: "House", concentration: null, families: [], label: "full_bottle", reaction: null,
    rank: null, score: null, seasons: [], occasions: [], addedAt: "2026-01-01", inCatalog: true, scentNotes: [], lastWorn: null, ...extra,
  });
  const list = [
    entry("wanted", { label: "want", scentNotes: ["vanilla"] }),
    entry("recent", { lastWorn: "2026-06-01", scentNotes: ["vanilla", "rum"] }),
    entry("old", { lastWorn: "2026-02-01" }),
    entry("never-new", { addedAt: "2026-05-01" }),
    entry("never-old", {}),
  ];
  const slugs = (filter: Partial<typeof NO_FILTER>) => filterCollection(list, { ...NO_FILTER, ...filter }).map(({ slug }) => slug);

  it("keeps only what has the note", () => {
    expect(slugs({ note: "vanilla", sort: "name" })).toEqual(["recent", "wanted"]);
    expect(describeFilter({ ...NO_FILTER, note: "vanilla" })).toBe("With vanilla");
  });
  it("sorts by longest since worn, with never logged first and wanted last", () => {
    expect(slugs({ sort: "unworn" })).toEqual(["never-old", "never-new", "old", "recent", "wanted"]);
  });
});

describe("want list", () => {
  const scent = (slug: string, priceUsd: number | null, ...heart: Note[]): WantScent =>
    ({ slug, name: slug, brand: "House", concentration: null, priceUsd, sizeMl: priceUsd === null ? null : 100, notes: { top: [], heart, base: [] } });
  const wanted = scent("wanted", 300, "vanilla", "tobacco", "rum");
  const [cheap, dear, unpriced] = [scent("cheap", 30, "vanilla"), scent("dear", 60), scent("unpriced", null)];
  const twin = scent("twin", 90, "vanilla", "rum");
  const build = (owned: WantScent[]) => buildWantList({
    wanted: [{ scent: wanted, addedAt: "2026-01-01" }], owned, favorites: ["rum", "rose"],
    pairs: [unpriced, dear, cheap].map((dupe) => ({ original: wanted, dupe })), everything: [wanted.notes, twin.notes, cheap.notes],
  })[0];

  it("shows the cheapest known dupe and the favorite notes it has", () => {
    expect(build([])).toMatchObject({ dupe: { slug: "cheap", priceUsd: 30 }, favorites: ["rum"], closest: null });
  });
  it("puts a known pair on the shelf before a guess from notes", () => {
    expect(build([twin]).closest).toEqual({ slug: "twin", name: "twin", brand: "House", known: false, shared: ["vanilla", "rum"] });
    expect(build([twin, cheap]).closest).toMatchObject({ slug: "cheap", known: true });
  });
  it("sorts an unknown price last", () => {
    const rows = buildWantList({ wanted: [unpriced, dear, cheap].map((one, day) => ({ scent: one, addedAt: `2026-01-0${day + 1}` })), owned: [], pairs: [], favorites: [], everything: [] });
    expect(sortWantList(rows, "price").map(({ slug }) => slug)).toEqual(["cheap", "dear", "unpriced"]);
    expect(sortWantList(rows, "newest").map(({ slug }) => slug)).toEqual(["cheap", "dear", "unpriced"]);
  });
});

describe("pasting a list", () => {
  const match = (text: string) => matchList(catalog, text)[0];

  it("cleans list markers, sizes, blanks and repeats", () => {
    expect(splitLines("1. Aventus by Creed\n\n- Creed Aventus 100ml\n• creed aventus\n1 Million")).toEqual(["Aventus Creed", "Creed Aventus", "1 Million"]);
  });
  it("is sure only when the whole name was typed and one scent fits", () => {
    expect(match("Khamrah")).toMatchObject({ status: "exact", scent: { slug: "lattafa-khamrah-edp" } });
    expect(match("Dior - Sauvage EDT")).toMatchObject({ status: "exact", scent: { slug: "dior-sauvage-edt" } });
    expect(match("Giorgio Armani Acqua di Gio, Eau de Toilette")).toMatchObject({ status: "exact" });
  });
  it("asks when several fit, or the spelling is off", () => {
    expect(match("Sauvage")).toMatchObject({ status: "unsure" });
    const typo = match("Dior Suavage EDT");
    expect(typo.status === "unsure" && typo.options[0].slug).toBe("dior-sauvage-edt");
    const alias = match("YSL Black Opium");
    expect(alias.status === "unsure" && new Set(alias.options.map(({ name }) => name))).toEqual(new Set(["Black Opium"]));
    const short = match("CDNIM");
    expect(short.status === "unsure" && new Set(short.options.map(({ name }) => name))).toEqual(new Set(["Club de Nuit Intense Man"]));
  });
  it("says so when we don't have it", () => {
    expect(match("Zzgarden Midnight Puddle")).toEqual({ status: "missing", line: "Zzgarden Midnight Puddle" });
  });
  it("finds every scent in the catalog from its own full name", () => {
    const text = (batch: typeof catalog) => batch.map(({ brand, name, concentration }) => `${brand} ${name} ${concentration}`).join("\n");
    const lost: string[] = [];
    const matcher = createMatcher(catalog);
    for (const item of catalog) {
      const result = matcher(text([item]));
      const offered = result.status === "exact" ? [result.scent] : result.status === "unsure" ? result.options : [];
      if (!offered.includes(item)) lost.push(item.slug);
    }
    expect(lost).toEqual([]);
  });
  it("looks up 200 full names quickly in the whole catalog", () => {
    const text = catalog.slice(-MAX_IMPORT_LINES).map(({ brand, name, concentration }) => `${brand} ${name} ${concentration}`).join("\n");
    const start = performance.now();
    matchList(catalog, text);
    // Takes well under 100 ms. The rest is room for a busy machine. Without the index it took seconds.
    expect(performance.now() - start).toBeLessThan(700);
  });
  it("gives the same answers in slices, and pauses on the way", async () => {
    const text = catalog.slice(0, 20).map(({ name }) => `${name}x`).join("\n");
    let pauses = 0;
    const sliced = await matchListInSlices(catalog, text, () => { pauses++; });
    expect(sliced).toEqual(matchList(catalog, text));
    expect(pauses).toBeGreaterThan(0);
  });
  it("stops at the limits", () => {
    const lines = (count: number) => Array.from({ length: count }, (_, i) => `scent ${i}`).join("\n");
    expect(importProblem(lines(MAX_IMPORT_LINES))).toBeNull();
    expect(importProblem(lines(MAX_IMPORT_LINES + 1))).toContain("201");
    expect(importProblem("a".repeat(MAX_IMPORT_CHARACTERS + 1))).toContain("20,000");
  });
});
