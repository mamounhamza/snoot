import { describe, expect, it } from "vitest";
import { catalog } from "@/db/seed/catalog";
import { dupesInWords, isDupeHouse } from "@/domain/dupes";
import { bestLayers, layersFor } from "@/domain/layering";
import { allNotes, type NotePyramid } from "@/domain/notes";

const everything = catalog.map(({ notes }) => notes);
const scent = (name: string, notes: Partial<NotePyramid>) => ({ name, notes: { top: [], heart: [], base: [], ...notes } });

const sweet = scent("Sweet", { heart: ["praline"], base: ["vanilla", "tonka bean", "sandalwood"] });
const citrus = scent("Citrus", { top: ["bergamot", "lemon", "grapefruit"], base: ["sandalwood"] });
const twin = scent("Twin", { heart: ["praline"], base: ["vanilla", "tonka bean", "sandalwood", "musk"] });
const oud = scent("Oud", { heart: ["oud", "leather"], base: ["smoke", "vanilla"] });
const tobacco = scent("Tobacco", { heart: ["tobacco", "leather"], base: ["incense", "honey"] });
const unknown = scent("Unknown", {});

describe("layering", () => {
  it("pairs opposites, says why, and sprays the heavier one first", () => {
    const [layer] = layersFor(sweet, [citrus], everything);
    expect(layer.partner).toBe(citrus);
    expect(layer.why).toMatch(/keeps the .+ from getting heavy\. Both have sandalwood, so they blend\.$/);
    expect(layer.first).toBe("this");
    expect(layersFor(citrus, [sweet], everything)[0].first).toBe("partner");
  });

  it("gives the same score whichever one you start from", () => {
    expect(layersFor(sweet, [citrus], everything)[0].score).toBeCloseTo(layersFor(citrus, [sweet], everything)[0].score);
  });

  it("leaves out near twins, two loud ones, and scents without notes", () => {
    expect(layersFor(sweet, [twin, unknown], everything)).toEqual([]);
    expect(layersFor(oud, [tobacco], everything)).toEqual([]);
    expect(layersFor(unknown, [sweet], everything)).toEqual([]);
  });

  it("names only notes that one has and the other lacks, for real scents", () => {
    const some = catalog.filter(({ notes }) => allNotes(notes).length > 2).filter((_, index) => index % 40 === 0);
    let found = 0;
    for (const target of some) {
      for (const { partner, why } of layersFor(target, some.filter((other) => other !== target), everything)) {
        found += 1;
        const [mine, theirs] = [allNotes(target.notes), allNotes(partner.notes)];
        const [reason, joined = ""] = why.split(". Both have ");
        for (const note of mine.filter((one) => theirs.includes(one))) expect(reason, why).not.toMatch(new RegExp(`the ${note}( |$)`, "i"));
        for (const note of joined.replace(/, so they blend\.$/, "").split(" and ").filter(Boolean)) expect(mine.includes(note as never) && theirs.includes(note as never), why).toBe(true);
      }
    }
    expect(found).toBeGreaterThan(20);
  });

  it("uses each bottle once when it pairs a whole shelf", () => {
    const pairs = bestLayers([sweet, citrus, twin, oud], everything);
    const used = pairs.flatMap(({ scent: one, partner }) => [one.name, partner.name]);
    expect(pairs.length).toBeGreaterThan(0);
    expect(new Set(used).size).toBe(used.length);
  });
});

describe("dupe houses", () => {
  it("are the Middle Eastern ones and Velixir", () => {
    expect(isDupeHouse({ segment: "middle_eastern", brand: "Lattafa" })).toBe(true);
    expect(isDupeHouse({ segment: "niche", brand: "Velixir" })).toBe(true);
    expect(isDupeHouse({ segment: "niche", brand: "Byredo" })).toBe(false);
  });

  it("are only called Middle Eastern when all of them are", () => {
    const [gulf, other] = [{ segment: "middle_eastern" }, { segment: "niche" }];
    expect(dupesInWords([gulf, gulf], ["bottle", "bottles"])).toBe("Middle Eastern bottles");
    expect(dupesInWords([gulf, other], ["bottle", "bottles"])).toBe("bottles");
    expect(dupesInWords([other], ["bottle", "bottles"])).toBe("bottle");
  });
});
