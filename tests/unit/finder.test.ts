import { describe, expect, it } from "vitest";
import { closestByNotes, noteOverlap, savingPercent } from "@/domain/dupes";
import { NOTES, noteWeights, type NotePyramid } from "@/domain/notes";
import { favoriteNotes, NO_WISH, recommend, type Candidate } from "@/domain/recommend";
import { readWish } from "@/domain/wish";

const pyramid = (top: NotePyramid["top"], heart: NotePyramid["heart"] = [], base: NotePyramid["base"] = []): NotePyramid => ({ top, heart, base });
const scent = (slug: string, notes: NotePyramid, more: Partial<Candidate> = {}): Candidate => ({ slug, notes, segment: "niche", seasons: [], priceUsd: 100, ...more });

describe("the note list", () => {
  it("has no note twice", () => expect(new Set(NOTES).size).toBe(NOTES.length));
  it("weighs a rare note above a common one", () => {
    const weight = noteWeights([pyramid(["bergamot"]), pyramid(["bergamot"]), pyramid(["bergamot", "saffron"])]);
    expect(weight("saffron")).toBeGreaterThan(weight("bergamot"));
  });
});

describe("reading a wish", () => {
  it("understands notes, moods, season and budget together", () => {
    const wish = readWish("Smoky vanilla for winter dates under $60");
    expect(wish.love).toEqual(expect.arrayContaining(["smoke", "vanilla"]));
    expect(wish).toMatchObject({ season: "winter", maxPrice: 60, avoid: [] });
  });
  it("takes the longest name first", () => expect(readWish("orange blossom").love).toEqual(["orange blossom"]));
  it("keeps what follows a refusal separate", () => {
    const wish = readWish("no rose or oud but lots of vanilla");
    expect(wish.avoid).toEqual(["rose", "oud"]);
    expect(wish.love).toEqual(["vanilla"]);
  });
  it("lets a refusal win over a mood that includes the note", () => {
    const wish = readWish("floral, no rose");
    expect(wish.love).toContain("jasmine");
    expect(wish.love).not.toContain("rose");
  });
  it("reads a kind of house, plurals and accents", () => {
    expect(readWish("middle eastern with cherries? no, dates")).toMatchObject({ segment: "middle_eastern" });
    expect(readWish("lychées").love).toEqual(["lychee"]);
  });
  it("answers nonsense with an empty wish", () => expect(readWish("asdf 🤷 <script>")).toEqual(NO_WISH));
});

describe("recommending", () => {
  const list = [
    scent("both", pyramid(["bergamot"], ["tobacco"], ["vanilla"])),
    scent("one", pyramid(["bergamot"], ["rose"], ["vanilla"])),
    scent("cousin", pyramid(["bergamot"], ["leather"], ["vanilla"])),
    scent("none", pyramid(["lemon"], ["sea notes"])),
    scent("blank", pyramid([]), { priceUsd: 1 }),
  ];
  const slugs = (wish: Partial<typeof NO_WISH>) => recommend(list, { ...NO_WISH, ...wish }).map((match) => match.slug);

  it("puts full matches first, then near ones", () => expect(slugs({ love: ["vanilla", "tobacco"] })).toEqual(["both", "cousin", "one"]));
  it("never shows a note you avoid", () => expect(slugs({ love: ["vanilla"], avoid: ["rose"] })).not.toContain("one"));
  it("leaves out anything over budget or with an unknown price", () => {
    const priced = [scent("cheap", pyramid(["rose"]), { priceUsd: 30 }), scent("dear", pyramid(["rose"]), { priceUsd: 300 }), scent("unknown", pyramid(["rose"]), { priceUsd: null })];
    expect(recommend(priced, { ...NO_WISH, love: ["rose"], maxPrice: 60 }).map((match) => match.slug)).toEqual(["cheap"]);
  });
  it("lets a season break a tie but not beat a note", () => {
    const seasonal = [scent("winter", pyramid(["rose"]), { seasons: ["winter"] }), scent("plain", pyramid(["rose"])), scent("full", pyramid(["rose", "oud"]))];
    expect(recommend(seasonal, { ...NO_WISH, love: ["rose", "oud"], season: "winter" }).map((match) => match.slug)).toEqual(["full", "winter", "plain"]);
  });
  it("skips scents whose notes we don't know", () => expect(slugs({})).not.toContain("blank"));
});

describe("learning favorite notes", () => {
  const all = [pyramid(["oud"]), pyramid(["rose"]), pyramid(["oud", "rose"])];
  it("rises with high scores and falls with low ones", () =>
    expect(favoriteNotes([{ score: 9, notes: all[0] }, { score: 2, notes: all[1] }, { score: 6, notes: all[2] }], all)).toEqual(["oud"]));
  it("says nothing from two bottles", () => expect(favoriteNotes([{ score: 9, notes: all[0] }, { score: 9, notes: all[1] }], all)).toEqual([]));
});

describe("dupes", () => {
  it("compares price for the same amount", () => {
    expect(savingPercent({ priceUsd: 300, sizeMl: 50 }, { priceUsd: 30, sizeMl: 100 })).toBe(95);
    expect(savingPercent({ priceUsd: 30, sizeMl: 100 }, { priceUsd: 30, sizeMl: 50 })).toBeNull();
    expect(savingPercent({ priceUsd: null, sizeMl: 100 }, { priceUsd: 30, sizeMl: 50 })).toBeNull();
  });
  it("scores identical lists 1 and different lists 0", () => {
    const [a, b] = [pyramid(["oud", "rose"]), pyramid(["lemon"])];
    const weight = noteWeights([a, b]);
    expect(noteOverlap(a, a, weight)).toBe(1);
    expect(noteOverlap(a, b, weight)).toBe(0);
    expect(noteOverlap(pyramid([]), pyramid([]), weight)).toBe(0);
  });
  it("needs two shared notes before calling anything close", () => {
    const target = pyramid(["oud", "rose", "saffron"]);
    const others = [{ id: "one", notes: pyramid(["oud", "lemon"]) }, { id: "two", notes: pyramid(["oud", "saffron"]) }];
    expect(closestByNotes(target, others, [target, ...others.map((other) => other.notes)]).map((other) => other.id)).toEqual(["two"]);
  });
});
