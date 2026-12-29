import { describe, expect, it } from "vitest";
import { closestByNotes, noteOverlap, savingPercent } from "@/domain/dupes";
import { NOTES, noteWeights, type NotePyramid } from "@/domain/notes";
import { explain, favoriteNotes, NO_WISH, recommend, relaxations, signatureNotes, type Candidate, type Wish } from "@/domain/recommend";
import { applyText, namedScent, readWish } from "@/domain/wish";
import { avoidedParts, toggleNote, toggleWholeGroup } from "@/components/find/edits";
import { wishFromParams, wishToUrl } from "@/components/find/wishUrl";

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
  it("hears every way of saying no", () => {
    for (const text of ["don't want oud", "I don’t like oud", "anything but oud", "nothing oud", "oud-free", "can't stand oud", "not a fan of oud"]) {
      expect(readWish(text), text).toMatchObject({ love: [], avoid: ["oud"] });
    }
  });
  it("refuses a whole kind of smell, not three examples of it", () => expect(readWish("no citrus").avoid).toEqual(expect.arrayContaining(["bergamot", "mandarin", "yuzu"])));
  it("keeps a note you named when you refuse a mood around it", () => {
    const wish = readWish("vanilla but not too sweet");
    expect(wish.love).toEqual(["vanilla"]);
    expect(wish.avoid).toContain("caramel");
    expect(wish.avoid).not.toContain("vanilla");
  });
  it("doesn't let a refused note swallow the season or the house", () => {
    expect(readWish("no rose, winter, niche")).toMatchObject({ avoid: ["rose"], season: "winter", segment: "niche" });
    expect(readWish("not winter").season).toBeNull();
  });
  it("reads prices the way people write them", () => {
    const prices: [string, number | null][] = [["50 dollars max", 50], ["$50-100", 100], ["under a hundred", 100], ["no more than $80", 80], ["less than 40 bucks", 40], ["$1,200", 1200], ["cheap", 60], ["over $200", null], ["under 30 ml", null], ["baccarat rouge 540", null]];
    for (const [text, price] of prices) expect(readWish(text).maxPrice, text).toBe(price);
    expect(readWish("vanilla, no more than $80, rose")).toMatchObject({ love: ["vanilla", "rose"], avoid: [] });
  });
  it("forgives a typo but doesn't turn ordinary words into notes", () => {
    expect(readWish("lavendar and vanila").love).toEqual(["lavender", "vanilla"]);
    expect(readWish("something intense that smells like money")).toEqual(NO_WISH);
  });
  it("knows a date from a date", () => {
    expect(readWish("winter dates").love).toEqual([]);
    expect(readWish("dates and honey").love).toEqual(["dates", "honey"]);
  });
  it("lets a named note beat a feeling, and rules nothing out for one", () => {
    expect(readWish("elegant, with cherry").love).toEqual(["cherry"]);
    expect(readWish("elegant").love).toEqual(["iris", "rose", "sandalwood"]);
    expect(readWish("not too dark").avoid).toEqual([]);
  });
  it("hears a budget without a number", () => {
    for (const text of ["not too expensive", "cheaper", "won't break the bank", "something affordable"]) expect(readWish(text), text).toEqual({ ...NO_WISH, maxPrice: 60 });
    expect(readWish("i want to smell expensive").maxPrice).toBeNull();
  });
  it("isn't fooled by words that every object has", () => expect(readWish("constructor tostring valueof")).toEqual(NO_WISH));
});

describe("editing a wish", () => {
  const wish = (more: Partial<Wish>): Wish => ({ ...NO_WISH, ...more });
  it("lets typing change only what typing added", () => {
    const now = wish({ love: ["oud", "rose"], season: "winter" });
    expect(applyText(now, wish({ love: ["rose"] }), wish({ love: ["vanilla"] }))).toEqual(wish({ love: ["oud", "vanilla"], season: "winter" }));
  });
  it("doesn't bring back a chip you removed", () =>
    expect(applyText(wish({}), wish({ love: ["rose"] }), wish({ love: ["rose", "oud"] })).love).toEqual(["oud"]));
  it("never has a note both loved and avoided", () => {
    expect(toggleNote(wish({ avoid: ["rose"] }), "love", "rose")).toMatchObject({ love: ["rose"], avoid: [] });
    expect(applyText(wish({ avoid: ["rose"] }), NO_WISH, wish({ love: ["rose"] }))).toMatchObject({ love: ["rose"], avoid: [] });
  });
  it("treats a whole group as one thing", () => {
    const none = toggleWholeGroup(wish({ love: ["lemon", "oud"], avoid: ["rose"] }), "citrus");
    expect(none.love).toEqual(["oud"]);
    expect(avoidedParts(none)).toEqual({ groups: ["citrus"], notes: ["rose"] });
    expect(toggleWholeGroup(none, "citrus").avoid).toEqual(["rose"]);
  });
  it("survives the trip through the address bar", () => {
    const full = wish({ love: ["vanilla", "orange blossom"], avoid: ["rose"], season: "winter", segment: "middle_eastern", maxPrice: 60 });
    expect(wishToUrl(full)).toBe("/find?love=vanilla,orange+blossom&avoid=rose&season=winter&max=60&house=middle_eastern");
    expect(wishFromParams(new URL(wishToUrl(full), "http://x").searchParams)).toEqual(full);
  });
  it("drops anything in the address it doesn't know", () =>
    expect(wishFromParams(new URLSearchParams("love=<b>,oud,oud&avoid=x&season=constructor&max=-4&house=mine"))).toEqual(wish({ love: ["oud"] })));
});

describe("a scent mentioned by name", () => {
  const scents = [{ name: "Baccarat Rouge 540" }, { name: "Y" }, { name: "Vanilla" }, { name: "Aventus" }, { name: "Aventus Cologne" }];
  it("is found without its number, and the longest name wins", () => {
    expect(namedScent("something like baccarat rouge", scents)?.name).toBe("Baccarat Rouge 540");
    expect(namedScent("Aventus Cologne but cheaper", scents)?.name).toBe("Aventus Cologne");
  });
  it("isn't guessed from a note or a letter", () => expect(namedScent("y not vanilla", scents)).toBeNull());
  it("is described by its rarest notes", () =>
    expect(signatureNotes(pyramid(["bergamot", "saffron"]), [pyramid(["bergamot"]), pyramid(["bergamot", "saffron"])])[0]).toBe("saffron"));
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
  it("prefers the scent that is mostly about the note", () => {
    const roses = [scent("crowded", pyramid(["rose", "lemon", "musk", "oud"])), scent("focused", pyramid(["rose", "lemon"]))];
    expect(recommend(roses, { ...NO_WISH, love: ["rose"] }).map((match) => match.slug)).toEqual(["focused", "crowded"]);
  });
  it("says why, including what is missing", () => {
    const wish: Wish = { ...NO_WISH, love: ["vanilla", "tobacco"], season: "winter" };
    const why = (slug: string) => explain(recommend(list, wish).find((match) => match.slug === slug)!, wish, ["winter"]);
    expect(why("both")).toBe("Has vanilla and tobacco, plus bergamot. Good in winter.");
    expect(why("cousin")).toBe("Has vanilla, plus bergamot. No tobacco, but leather is close. Good in winter.");
    expect(why("one")).toBe("Has vanilla, plus rose and bergamot. No tobacco. Good in winter.");
  });
  it("says which rule to relax when nothing fits", () => {
    const options = relaxations(list, { ...NO_WISH, love: ["vanilla"], maxPrice: 20 });
    expect(options).toEqual([{ rule: { kind: "budget" }, wish: { ...NO_WISH, love: ["vanilla"] }, count: 3 }]);
    expect(relaxations(list, { ...NO_WISH, love: ["suede"] }).map(({ rule }) => rule)).toContainEqual({ kind: "swap", from: "suede", to: "leather" });
  });
  it("offers a bigger change when no single one helps", () =>
    expect(relaxations(list, { ...NO_WISH, love: ["suede"], maxPrice: 20 }).map(({ rule }) => rule)).toContainEqual({ kind: "swap", from: "suede", to: "leather", alone: true }));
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
