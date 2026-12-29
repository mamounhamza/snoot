import { expect, test } from "vitest";
import { EXAMPLE_SHELF, HERO_PAIRS, WALL } from "@/components/landing/examples";
import { catalog } from "@/db/seed/catalog";

test("every fragrance on the landing page is a real catalog entry", () => {
  const known = new Map(catalog.map((entry) => [entry.slug, entry.brand]));
  for (const scent of [...HERO_PAIRS.flat(), ...EXAMPLE_SHELF]) expect(known.get(scent.slug), scent.slug).toBe(scent.brand);
});

test("the note wall names each note once", () => {
  expect(new Set(WALL.map(([note]) => note)).size).toBe(WALL.length);
});
