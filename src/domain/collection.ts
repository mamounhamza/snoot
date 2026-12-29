import { capitalize, isOwned, LABEL_TEXT, type Label, type Occasion, type Season } from "./labels";
import type { Reaction } from "./ranking";

export interface CollectionEntry {
  fragranceId: string;
  slug: string;
  name: string;
  brand: string;
  concentration: string | null;
  families: string[];
  label: Label;
  reaction: Reaction | null;
  rank: number | null;
  score: number | null;
  /** The person's own tags, or the catalog's when they added none. */
  seasons: Season[];
  occasions: Occasion[];
  addedAt: string;
  /** False for the person's own submissions that aren't approved yet. */
  inCatalog: boolean;
}

export const OWNERSHIP_FILTERS = ["all", "owned", "full_bottle", "decant", "sample", "tried", "want"] as const;
export type OwnershipFilter = (typeof OWNERSHIP_FILTERS)[number];

export const OWNERSHIP_FILTER_TEXT: Record<OwnershipFilter, string> = {
  all: "Everything",
  owned: "Everything I own",
  ...LABEL_TEXT,
};

export const SORTS = ["rank", "newest", "name", "brand"] as const;
export type Sort = (typeof SORTS)[number];
export const SORT_TEXT: Record<Sort, string> = {
  rank: "My ranking",
  newest: "Newest first",
  name: "Name",
  brand: "Brand",
};

export interface CollectionFilter {
  ownership: OwnershipFilter;
  season: Season | null;
  occasion: Occasion | null;
  family: string | null;
  sort: Sort;
}

export const NO_FILTER: CollectionFilter = {
  ownership: "all", season: null, occasion: null, family: null, sort: "rank",
};

function matchesOwnership(label: Label, filter: OwnershipFilter): boolean {
  if (filter === "all") return true;
  if (filter === "owned") return isOwned(label);
  return label === filter;
}

/** Filtering never changes a rank or score. Number 7 stays number 7 when the first six are hidden. */
export function filterCollection(entries: readonly CollectionEntry[], filter: CollectionFilter): CollectionEntry[] {
  const kept = entries.filter(
    (entry) =>
      matchesOwnership(entry.label, filter.ownership) &&
      (!filter.season || entry.seasons.includes(filter.season)) &&
      (!filter.occasion || entry.occasions.includes(filter.occasion)) &&
      (!filter.family || entry.families.includes(filter.family)),
  );
  const compare: Record<Sort, (a: CollectionEntry, b: CollectionEntry) => number> = {
    rank: (a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || a.name.localeCompare(b.name),
    newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
    name: (a, b) => a.name.localeCompare(b.name),
    brand: (a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name),
  };
  // Infinity - Infinity is NaN, which is falsy, so two unranked items fall through to the name.
  return kept.sort(compare[filter.sort]);
}

export function describeFilter(filter: CollectionFilter): string {
  return [
    filter.ownership !== "all" ? OWNERSHIP_FILTER_TEXT[filter.ownership] : null,
    filter.season ? capitalize(filter.season) : null,
    filter.occasion ? capitalize(filter.occasion) : null,
    filter.family ? capitalize(filter.family) : null,
  ].filter(Boolean).join(", ");
}
