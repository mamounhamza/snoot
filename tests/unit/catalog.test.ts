import { describe, expect, it } from "vitest";
import { checkedFirst, catalogFilterFromParams, catalogUrl, NO_CATALOG_FILTER, pagesFromParam, viewCatalog, type CatalogScent } from "@/domain/catalog";
import { colorBar, letterOf, listHouses } from "@/domain/houses";

const scent = (slug: string, more: Partial<CatalogScent> = {}): CatalogScent =>
  ({ slug, name: slug, brand: "House", concentration: null, segment: "niche", seasons: [], priceUsd: null, sizeMl: null, ...more });

describe("the catalog address", () => {
  it("survives a round trip", () => {
    const filter = { query: "rose & oud", segment: "niche", group: "floral", season: "winter", maxPrice: 50 } as const;
    const url = new URL(catalogUrl(filter, 3), "http://x");
    expect(catalogFilterFromParams(url.searchParams)).toEqual(filter);
    expect(pagesFromParam(url.searchParams.get("page"))).toBe(3);
  });
  it("is plain when nothing is picked", () => expect(catalogUrl({ ...NO_CATALOG_FILTER, query: "  " })).toBe("/fragrances"));
  it("drops anything it doesn't know", () => {
    expect(catalogFilterFromParams(new URLSearchParams("house=castle&smells=feet&season=monsoon&max=7"))).toEqual(NO_CATALOG_FILTER);
    for (const page of ["0", "-1", "1.5", "9999", "x", null]) expect(pagesFromParam(page)).toBe(1);
  });
});

describe("filtering the catalog", () => {
  const list = [
    scent("cheap", { priceUsd: 30, sizeMl: 100, seasons: ["winter"] }), scent("middle", { priceUsd: 80, sizeMl: 100, segment: "designer", seasons: ["summer"] }),
    scent("dear", { priceUsd: 300, sizeMl: 100, seasons: ["winter"] }), scent("unknown", { seasons: ["winter"] }), scent("blank"),
  ];
  const view = (filter: Partial<typeof NO_CATALOG_FILTER>) => viewCatalog(list, { ...NO_CATALOG_FILTER, ...filter });

  it("says how many scents it hides for having no known price or season", () => {
    expect(view({ maxPrice: 50 }).hidden).toEqual({ price: 2, season: 0 });
    expect(view({ maxPrice: 50, season: "winter" }).hidden).toEqual({ price: 1, season: 0 });
    expect(view({ season: "winter" }).hidden).toEqual({ price: 0, season: 1 });
    expect(view({}).hidden).toEqual({ price: 0, season: 0 });
  });
  it("promises exactly what each option then shows", () => {
    for (const start of [{}, { maxPrice: 100 }, { season: "winter" }, { segment: "niche", maxPrice: 50 }] as Partial<typeof NO_CATALOG_FILTER>[]) {
      for (const [rule, options] of Object.entries(view(start).counts)) {
        for (const [option, count] of Object.entries(options)) {
          const value = rule === "maxPrice" ? Number(option) : option;
          expect(view({ ...start, [rule]: value }).found.length, `${rule} ${option}`).toBe(count);
        }
      }
    }
  });
});

describe("houses", () => {
  const houses = listHouses([
    { slug: "b1", brand: "Zoologist" }, { slug: "a1", brand: "Hermès" }, { slug: "a2", brand: "Hermès" }, { slug: "c1", brand: "4711" },
  ]);
  it("come once each, A to Z", () => {
    expect(houses.map(({ slug, count }) => [slug, count])).toEqual([["4711", 1], ["hermes", 2], ["zoologist", 1]]);
    expect(houses[1].colors.reduce((sum, { share }) => sum + share, 0)).toBeCloseTo(1);
  });
  it("file under their first letter", () => expect(["Étoile", "4711", "d'Orsay", "‘Aliya"].map(letterOf)).toEqual(["E", "0–9", "D", "A"]));
  it("draw colors with hard edges", () =>
    expect(colorBar([{ field: "red", share: 0.75 }, { field: "blue", share: 0.25 }])).toBe("linear-gradient(90deg, red 0.0% 75.0%, blue 75.0% 100.0%)"));
});

describe("order", () => {
  it("puts looked-up scents first and keeps each part in order", () => {
    const scents = [{ id: 1, sourceUrl: null }, { id: 2, sourceUrl: "https://a.example" }, { id: 3, sourceUrl: null }, { id: 4, sourceUrl: "https://b.example" }];
    expect(checkedFirst(scents).map((scent) => scent.id)).toEqual([2, 4, 1, 3]);
  });
});
