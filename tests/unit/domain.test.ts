import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { filterCollection, NO_FILTER, type CollectionEntry } from "@/domain/collection";
import { compareLists, type PublicEntry } from "@/domain/compareLists";
import { toCsv } from "@/domain/csv";
import { buildDeck, matchupResult, matchupSlug, parseMatchupSlug, slugify, sortPair } from "@/domain/matchup";
import { scoreAt } from "@/domain/ranking";
import { editDistance, searchFragrances, withoutDupeWords } from "@/domain/search";
import { TASTE_MINIMUM, tasteNotes, tasteProfile } from "@/domain/taste";
import type { Note } from "@/domain/notes";
import { monthGrid, mostWorn, suggestWear } from "@/domain/wear";
import { STARTERS } from "@/config/app";
import { catalog } from "@/db/seed/catalog";
import { bottleSvg } from "@/server/bottle";

function entry(slug: string, extra: Partial<CollectionEntry> = {}): CollectionEntry {
  return {
    fragranceId: slug, slug, name: slug, brand: "House", concentration: null, families: [], label: "full_bottle",
    reaction: null, rank: null, score: null, seasons: [], occasions: [], addedAt: "2026-01-01", inCatalog: true, ...extra,
  };
}

describe("matchups", () => {
  it("treats A vs B and B vs A as one pair", () => {
    expect(sortPair("b", "a")).toEqual(sortPair("a", "b"));
    expect(matchupSlug("dior-x", "chanel-y")).toBe(matchupSlug("chanel-y", "dior-x"));
    expect(() => sortPair("a", "a")).toThrow();
  });

  it("hides everything at 19 votes and shows it at 20", () => {
    expect(matchupResult(12, 7)).toEqual({ status: "waiting", needed: 20 });
    expect(matchupResult(12, 8)).toEqual({ status: "ready", total: 20, percentA: 60, percentB: 40 });
  });

  it("always adds up to 100 percent", () => {
    for (let a = 0; a <= 23; a++) {
      const result = matchupResult(a, 23 - a);
      expect(result.status === "ready" && result.percentA + result.percentB).toBe(100);
    }
  });

  it("splits every catalog pair back into its two slugs", () => {
    expect(parseMatchupSlug("one-vs-two")).toEqual(["one", "two"]);
    for (const bad of ["one", "one-vs-one", "-vs-two", "a-vs-b-vs-c"]) expect(parseMatchupSlug(bad)).toBeNull();
    for (const { slug } of catalog) expect(slug).not.toContain("-vs-");
    expect(slugify("Day vs Night")).toBe("day-versus-night");
  });

  it("deals unvoted pairs, closest ranks first", () => {
    const deck = buildDeck([entry("a", { rank: 1 }), entry("b", { rank: 5 }), entry("c", { rank: 6 })], new Set(["a|b"]));
    expect(deck.map((pair) => pair.map((item) => item.slug))).toEqual([["b", "c"], ["a", "c"]]);
  });
});

describe("search", () => {
  const first = (query: string) => {
    const found = searchFragrances(catalog, query)[0];
    return found && `${found.brand} ${found.name}`;
  };

  it.each([
    ["sauvage", "Dior Sauvage"],
    ["suavage", "Dior Sauvage"],
    ["bacarat rouge", "Maison Francis Kurkdjian Baccarat Rouge 540"],
    ["aventis", "Creed Aventus"],
    ["egoiste", "Chanel Égoïste"],
    ["platinum egoiste", "Chanel Platinum Égoïste"],
    ["jadore", "Dior J'adore"],
    ["creed green", "Creed Green Irish Tweed"],
    ["kamrah", "Lattafa Khamrah"],
    ["sauvage edt", "Dior Sauvage"],
    ["tabacco van", "Tom Ford Tobacco Vanille"],
  ])("finds %s", (query, expected) => expect(first(query)).toBe(expected));

  it.each([
    ["br540", "Maison Francis Kurkdjian Baccarat Rouge 540"], ["cdnim", "Armaf Club de Nuit Intense Man"], ["bdc", "Chanel Bleu de Chanel"], ["adg", "Giorgio Armani Acqua di Giò"],
    ["jpg le male", "Jean Paul Gaultier Le Male"], ["ysl y", "Yves Saint Laurent Y"], ["tf oud wood", "Tom Ford Oud Wood"], ["pdm layton", "Parfums de Marly Layton"],
    ["LV Ombre Nomade", "Louis Vuitton Ombre Nomade"], ["GIT", "Creed Green Irish Tweed"], ["one million", "Rabanne 1 Million"], ["paco rabanne invictus", "Rabanne Invictus"],
    ["chanel no5", "Chanel No. 5"], ["chanel number 5", "Chanel No. 5"], ["santal33", "Le Labo Santal 33"], ["9 pm", "Afnan 9PM"], ["d&g the one", "Dolce & Gabbana The One"],
  ])("knows the nickname %s", (query, expected) => expect(first(query)).toBe(expected));

  it("doesn't mistake the start of a name for a nickname", () => {
    // On the way to "Chanel". A nickname for Carolina Herrera would hide it.
    expect(searchFragrances(catalog, "ch").some(({ brand }) => brand === "Chanel")).toBe(true);
    expect(first("h24")).toBe("Hermès H24");
    expect(first("9pm")).toBe("Afnan 9PM");
  });

  it("tells strengths apart", () => {
    expect(searchFragrances(catalog, "sauvage edt")[0].slug).toBe("dior-sauvage-edt");
    expect(searchFragrances(catalog, "sauvage edp")[0].slug).toBe("dior-sauvage-edp");
  });

  it("returns nothing for nonsense and everything for a blank", () => {
    expect(searchFragrances(catalog, "zzqqxx")).toEqual([]);
    expect(searchFragrances(catalog, "  ")).toHaveLength(catalog.length);
  });

  it("counts a swap as one typo", () => expect(editDistance("sauvage", "suavage")).toBe(1));

  it("stays fast with 5,000 fragrances", () => {
    const large = Array.from({ length: 50 }, () => catalog).flat();
    const start = performance.now();
    searchFragrances(large, "bacarat rouge");
    expect(performance.now() - start).toBeLessThan(500);
  });
});

describe("catalog", () => {
  it("contains every starter", () => {
    for (const slug of STARTERS) expect(catalog.map((item) => item.slug)).toContain(slug);
  });

  it("has about 100 unique entries from all three kinds of house", () => {
    expect(catalog.length).toBeGreaterThanOrEqual(95);
    expect(new Set(catalog.map((item) => item.slug)).size).toBe(catalog.length);
    expect(new Set(catalog.map((item) => item.segment)).size).toBe(3);
  });

  it("lists every uncertain entry in DATA_REVIEW.md", () => {
    const review = readFileSync("DATA_REVIEW.md", "utf8");
    for (const item of catalog.filter((candidate) => candidate.reviewNote)) expect(review).toContain(item.slug);
  });
});

describe("filters", () => {
  const list = [
    entry("a", { rank: 2, label: "tried", seasons: ["summer"] }),
    entry("b", { rank: 1, label: "sample", seasons: ["winter"] }),
    entry("c", { label: "want" }),
  ];
  const slugs = (filter: Partial<typeof NO_FILTER>) => filterCollection(list, { ...NO_FILTER, ...filter }).map((item) => item.slug);

  it("sorts by rank with unranked last", () => expect(slugs({})).toEqual(["b", "a", "c"]));
  it("counts bottles, decants and samples as owned", () => expect(slugs({ ownership: "owned" })).toEqual(["b"]));
  it("combines filters", () => {
    expect(slugs({ season: "summer" })).toEqual(["a"]);
    expect(slugs({ season: "summer", ownership: "owned" })).toEqual([]);
  });
});

describe("csv", () => {
  it("quotes special characters and defuses formulas", () => {
    expect(toCsv(["a", "b"], [['say "hi", ok', "=1+1"], [-3, null]])).toBe('a,b\r\n"say ""hi"", ok",\'=1+1\r\n-3,\r\n');
  });
});

describe("finding a house or a dupe by what people type", () => {
  const first = (query: string) => searchFragrances(catalog, query)[0];
  it("knows Velixir by its usual misspellings", () => {
    for (const typed of ["velixir", "vlixer", "Vlixir", "velixer"]) expect(first(typed)?.brand, typed).toBe("Velixir");
    expect(first("vlixer icarus")?.slug).toBe("velixir-icarus-edp");
  });
  it("reads blu de chanel", () => expect(first("blu de chanel")?.name).toContain("Bleu de Chanel"));
  it("drops the words around a dupe question", () => {
    for (const typed of ["dupe for aventus", "aventus dupe", "smells like Aventus", "cheap alternative to aventus"]) expect(withoutDupeWords(typed), typed).toBe("aventus");
  });
});

describe("matchup deck", () => {
  it("doesn't ask about a pair whose reactions already settle it", () => {
    const loved = entry("a", { rank: 1, reaction: "loved" });
    const fine = entry("b", { rank: 2, reaction: "fine" });
    const lovedToo = entry("c", { rank: 3, reaction: "loved" });
    expect(buildDeck([loved, fine, lovedToo], new Set()).map((pair) => pair.map(({ fragranceId }) => fragranceId))).toEqual([["a", "c"]]);
  });
});

describe("bottles", () => {
  it("draws the same bottle every time and different ones across the catalog", () => {
    expect(bottleSvg("dior-sauvage-edt")).toBe(bottleSvg("dior-sauvage-edt"));
    const drawings = new Set(catalog.map((item) => bottleSvg(item.slug)));
    expect(drawings.size).toBe(catalog.length);
    for (const drawing of drawings) expect(drawing).not.toMatch(/NaN|undefined/);
  });
  it("are all drawings, with no photo anywhere", () => {
    for (const { slug } of catalog) expect(bottleSvg(slug), slug).not.toMatch(/<image|data:image|href=/);
  });
});

describe("taste profile", () => {
  const ranked = Array.from({ length: TASTE_MINIMUM }, (_, i) =>
    entry(`f${i}`, { brand: i < 4 ? "First" : `Solo ${i}`, score: scoreAt("loved", i, 8), rank: i + 1, families: ["woody"] }));

  it("waits for enough ranked fragrances", () => {
    expect(tasteProfile(ranked.slice(1))).toEqual({ status: "waiting", ranked: 7, needed: 8 });
  });

  it("ignores groups of one", () => {
    const profile = tasteProfile(ranked);
    expect(profile.status === "ready" && profile.brands.map((row) => row.name)).toEqual(["First"]);
    expect(profile.status === "ready" && profile.families[0].count).toBe(8);
  });

  it("shows the count and average behind each favorite note, and skips scents without notes", () => {
    const pyramid = (...heart: Note[]) => ({ top: [], heart, base: [] });
    const rated = [
      { score: 10, notes: pyramid("vanilla", "rose") }, { score: 8, notes: pyramid("vanilla") }, { score: 1, notes: pyramid("oud") },
    ];
    const everything = rated.map(({ notes }) => notes);
    expect(tasteNotes(rated, everything)[0]).toEqual({ note: "vanilla", count: 2, averageScore: 9 });
    expect(tasteNotes(rated, everything).map(({ note }) => note)).not.toContain("oud");
    expect(tasteNotes([...rated.slice(0, 2), { score: 9, notes: pyramid() }], everything)).toEqual([]);
  });
});

describe("comparing two lists", () => {
  const item = (slug: string, reaction: PublicEntry["reaction"], score: number): PublicEntry =>
    ({ slug, name: slug, brand: "House", concentration: null, reaction, rank: 1, score });

  it("finds shared favorites and the biggest gaps", () => {
    const result = compareLists(
      [item("a", "loved", 10), item("b", "loved", 9), item("c", "fine", 5), item("only-mine", "loved", 8)],
      [item("a", "loved", 9), item("b", "disliked", 1), item("c", "fine", 5.5)],
    );
    expect(result.inCommon).toBe(3);
    expect(result.favorites.map((row) => row.slug)).toEqual(["a"]);
    expect(result.disagreements.map((row) => row.slug)).toEqual(["b"]);
  });
});

describe("wear log", () => {
  it("counts the most worn", () => {
    expect(mostWorn([{ fragranceId: "a", wornOn: "2026-01-01" }, { fragranceId: "b", wornOn: "2026-01-01" }, { fragranceId: "b", wornOn: "2026-01-02" }])[0])
      .toEqual({ fragranceId: "b", count: 2 });
  });

  it("lays out a month from Monday", () => {
    const grid = monthGrid(2026, 2);
    expect(grid[0][6]).toBe("2026-02-01");
    expect(grid.flat().filter(Boolean)).toHaveLength(28);
    expect(grid.every((week) => week.length === 7)).toBe(true);
  });

  const today = "2026-06-15";
  const best = entry("best", { rank: 1, score: 10, seasons: ["summer"] });
  const second = entry("second", { rank: 2, score: 8.5, seasons: ["summer", "winter"] });

  it("suggests the best owned match and explains why", () => {
    const wished = entry("wished", { label: "want" });
    const disliked = entry("disliked", { reaction: "disliked", score: 3.9 });
    const picks = suggestWear([wished, disliked, second, best], [], { season: "summer", occasion: null, today });
    expect(picks.map((pick) => pick.fragranceId)).toEqual(["best", "second"]);
    expect(picks[0].reason).toBe("Number 1 on your list, tagged for summer, no wears logged.");
  });

  it("rests something worn recently, then brings it back", () => {
    const wornOn = (day: string) => suggestWear([best, second], [{ fragranceId: "best", wornOn: day }], { season: null, occasion: null, today });
    expect(wornOn("2026-06-14")[0].fragranceId).toBe("second");
    expect(wornOn("2026-06-01")[0].fragranceId).toBe("best");
  });
});

describe("affiliate links", () => {
  it("are never imported by ranking, voting or any server code", () => {
    for (const folder of ["src/domain", "src/server", "src/db"]) {
      for (const file of readdirSync(folder, { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".ts"))) {
        expect(readFileSync(path.join(folder, file), "utf8"), file).not.toContain("config/affiliates");
      }
    }
  });
});
