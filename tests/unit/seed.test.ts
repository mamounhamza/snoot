import popular from "@/db/seed/popular.json" with { type: "json" };
import flankersA from "@/db/seed/flankersA.json" with { type: "json" };
import flankersB from "@/db/seed/flankersB.json" with { type: "json" };
import flankersC from "@/db/seed/flankersC.json" with { type: "json" };
import flankersD from "@/db/seed/flankersD.json" with { type: "json" };
import privateLines from "@/db/seed/private.json" with { type: "json" };
import { describe, expect, it } from "vitest";
import { catalog, seedDupes } from "@/db/seed/catalog";
import { isDupeHouse, savingPercent } from "@/domain/dupes";
import { allNotes, isNote } from "@/domain/notes";
import { SCENT_GROUPS } from "@/domain/scentGroups.generated";

const bySlug = new Map(catalog.map((entry) => [entry.slug, entry]));

describe("the researched data", () => {
  it("has every fragrance once", () => expect(bySlug.size).toBe(catalog.length));

  it("uses only notes from the shared list", () => {
    for (const entry of catalog) for (const note of allNotes(entry.notes)) expect(isNote(note), `${entry.slug}: ${note}`).toBe(true);
  });

  it("names a source for every price, and for all notes except the ones marked as general knowledge", () => {
    const general = new Set([...popular, ...[...privateLines, ...flankersA, ...flankersB, ...flankersC, ...flankersD].filter(({ source }) => source === null)].map(({ slug }) => slug));
    for (const entry of catalog) {
      const claims = entry.priceUsd !== null || (allNotes(entry.notes).length > 0 && !general.has(entry.slug));
      if (claims) expect(entry.sourceUrl, entry.slug).toMatch(/^https:\/\//);
      // No source is what makes the page say "not checked", so these must never have one by accident.
      if (general.has(entry.slug)) expect(entry.sourceUrl, entry.slug).toBeNull();
      expect(entry.priceUsd === null, entry.slug).toBe(entry.sizeMl === null);
    }
  });

  it("gives every fragrance with notes a color", () => {
    for (const entry of catalog) if (allNotes(entry.notes).length > 0) expect(SCENT_GROUPS[entry.slug], entry.slug).toBeDefined();
  });
});

describe("the dupes", () => {
  it("point from a known original to a known scent from a dupe house, with a source", () => {
    for (const { original, dupe, sources } of seedDupes) {
      expect(bySlug.has(original), original).toBe(true);
      expect(isDupeHouse(bySlug.get(dupe)!), dupe).toBe(true);
      expect(sources.length, `${original} > ${dupe}`).toBeGreaterThan(0);
    }
  });

  it("are cheaper per ml whenever both prices are known", () => {
    for (const { original, dupe } of seedDupes) {
      const [full, less] = [bySlug.get(original)!, bySlug.get(dupe)!];
      if (full.priceUsd !== null && less.priceUsd !== null) expect(savingPercent(full, less), `${original} > ${dupe}`).not.toBeNull();
    }
  });
});
