import { SEASONS, SEGMENTS, type Season, type Segment } from "./labels";
import { NOTE_GROUP_NAMES, type NoteGroup } from "./notes";
import { SCENT_GROUPS } from "./scentGroups.generated";
import { searchFragrances } from "./search";

/** What the browser needs to search, filter and draw one tile. Notes stay on the server: 1,500 lists are heavy. */
export interface CatalogScent {
  slug: string;
  name: string;
  brand: string;
  concentration: string | null;
  segment: Segment | null;
  seasons: Season[];
  priceUsd: number | null;
  sizeMl: number | null;
}

export const PRICE_LIMITS = [50, 100] as const;
export type PriceLimit = (typeof PRICE_LIMITS)[number];

export interface CatalogFilter {
  query: string;
  segment: Segment | null;
  group: NoteGroup | null;
  season: Season | null;
  maxPrice: PriceLimit | null;
}
export const NO_CATALOG_FILTER: CatalogFilter = { query: "", segment: null, group: null, season: null, maxPrice: null };

const LONGEST_QUERY = 100;

/** Anyone can type anything into an address, so unknown values are dropped. The names match the ones /find uses. */
export function catalogFilterFromParams(params: { get(name: string): string | null }): CatalogFilter {
  const pick = <T>(options: readonly T[], name: string) => options.find((option) => String(option) === params.get(name)) ?? null;
  return {
    query: (params.get("q") ?? "").slice(0, LONGEST_QUERY),
    segment: pick(SEGMENTS, "house"),
    group: pick(NOTE_GROUP_NAMES, "smells"),
    season: pick(SEASONS, "season"),
    maxPrice: pick(PRICE_LIMITS, "max"),
  };
}

/** How many pages of a long list are open. At least one, whatever the address says. */
export function pagesFromParam(value: string | null | undefined): number {
  return /^[1-9]\d{0,2}$/.test(value ?? "") ? Number(value) : 1;
}

export function catalogUrl({ query, segment, group, season, maxPrice }: CatalogFilter, pages = 1): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (segment) params.set("house", segment);
  if (group) params.set("smells", group);
  if (season) params.set("season", season);
  if (maxPrice) params.set("max", String(maxPrice));
  if (pages > 1) params.set("page", String(pages));
  return params.size > 0 ? `/fragrances?${params}` : "/fragrances";
}

type Rule = "segment" | "group" | "season" | "maxPrice";
/** Scents without known notes have a made-up color, so they never count as a match for a scent group. */
const mainGroup = (scent: CatalogScent) => SCENT_GROUPS[scent.slug]?.[0] ?? null;

const PASSES: Record<Rule, (scent: CatalogScent, filter: CatalogFilter) => boolean> = {
  segment: (scent, { segment }) => !segment || scent.segment === segment,
  group: (scent, { group }) => !group || mainGroup(scent) === group,
  season: (scent, { season }) => !season || scent.seasons.includes(season),
  maxPrice: (scent, { maxPrice }) => !maxPrice || (scent.priceUsd !== null && scent.priceUsd <= maxPrice),
};
const RULES = Object.keys(PASSES) as Rule[];

export interface CatalogView {
  found: CatalogScent[];
  /** What each option would show if you picked it now, with everything else left as it is. */
  counts: { segment: Record<Segment, number>; group: Record<NoteGroup, number>; season: Record<Season, number>; maxPrice: Record<PriceLimit, number> };
  /** Left out only because we don't know their price or season. The page has to say so. */
  hidden: { price: number; season: number };
}

export function viewCatalog(scents: readonly CatalogScent[], filter: CatalogFilter): CatalogView {
  const named = searchFragrances(scents, filter.query);
  // An option replaces the one picked in its own row, so its count must ignore that row.
  const without = (skipped: Rule) => named.filter((scent) => RULES.every((rule) => rule === skipped || PASSES[rule](scent, filter)));
  const count = <T extends string | number>(options: readonly T[], pool: CatalogScent[], fits: (scent: CatalogScent, option: T) => boolean) =>
    Object.fromEntries(options.map((option) => [option, pool.filter((scent) => fits(scent, option)).length])) as Record<T, number>;
  const [anyPrice, anySeason] = [without("maxPrice"), without("season")];
  return {
    found: named.filter((scent) => RULES.every((rule) => PASSES[rule](scent, filter))),
    counts: {
      segment: count(SEGMENTS, without("segment"), (scent, option) => scent.segment === option),
      group: count(NOTE_GROUP_NAMES, without("group"), (scent, option) => mainGroup(scent) === option),
      season: count(SEASONS, anySeason, (scent, option) => scent.seasons.includes(option)),
      maxPrice: count(PRICE_LIMITS, anyPrice, (scent, option) => scent.priceUsd !== null && scent.priceUsd <= option),
    },
    hidden: {
      price: filter.maxPrice ? anyPrice.filter((scent) => scent.priceUsd === null).length : 0,
      season: filter.season ? anySeason.filter((scent) => scent.seasons.length === 0).length : 0,
    },
  };
}

/** Scents we looked up come first, since those notes were checked against a listing. The rest keep their order. */
export function checkedFirst<T extends { sourceUrl: string | null }>(scents: readonly T[]): T[] {
  return [...scents.filter((scent) => scent.sourceUrl), ...scents.filter((scent) => !scent.sourceUrl)];
}
