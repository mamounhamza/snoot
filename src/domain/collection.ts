import { capitalize, isOwned, LABEL_TEXT, type Label, type Occasion, type Season } from "./labels";
import type { Note } from "./notes";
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

/** What the collection page needs on top. Kept apart, so public pages never receive someone's wear dates. */
export interface ShelfEntry extends CollectionEntry {
  /** What it smells of. Not the person's own private notes. */
  scentNotes: Note[];
  /** "2026-05-01", or null when no wear was ever logged. */
  lastWorn: string | null;
}

export const OWNERSHIP_FILTERS = ["all", "owned", "full_bottle", "decant", "sample", "used_up", "tried", "want"] as const;
export type OwnershipFilter = (typeof OWNERSHIP_FILTERS)[number];

export const OWNERSHIP_FILTER_TEXT: Record<OwnershipFilter, string> = {
  all: "Everything",
  owned: "Everything I own",
  ...LABEL_TEXT,
};

export const SORTS = ["rank", "newest", "unworn", "name", "brand"] as const;
export type Sort = (typeof SORTS)[number];
export const SORT_TEXT: Record<Sort, string> = {
  rank: "My ranking",
  newest: "Newest first",
  unworn: "Longest since worn",
  name: "Name",
  brand: "Brand",
};

export interface CollectionFilter {
  ownership: OwnershipFilter;
  season: Season | null;
  occasion: Occasion | null;
  family: string | null;
  note: Note | null;
  sort: Sort;
}

export const NO_FILTER: CollectionFilter = {
  ownership: "all", season: null, occasion: null, family: null, note: null, sort: "rank",
};

function matchesOwnership(label: Label, filter: OwnershipFilter): boolean {
  if (filter === "all") return true;
  if (filter === "owned") return isOwned(label);
  return label === filter;
}

/** Filtering never changes a rank or score. Number 7 stays number 7 when the first six are hidden. */
export function filterCollection<T extends CollectionEntry & Partial<ShelfEntry>>(entries: readonly T[], filter: CollectionFilter): T[] {
  const kept = entries.filter(
    (entry) =>
      matchesOwnership(entry.label, filter.ownership) &&
      (!filter.season || entry.seasons.includes(filter.season)) &&
      (!filter.occasion || entry.occasions.includes(filter.occasion)) &&
      (!filter.family || entry.families.includes(filter.family)) &&
      (!filter.note || !!entry.scentNotes?.includes(filter.note)),
  );
  const compare: Record<Sort, (a: T, b: T) => number> = {
    rank: (a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || a.name.localeCompare(b.name),
    newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
    // What you only want can't be worn, so it goes last. Never logged comes first, longest on the shelf on top.
    unworn: (a, b) => Number(a.label === "want") - Number(b.label === "want") ||
      (a.lastWorn ?? "").localeCompare(b.lastWorn ?? "") || a.addedAt.localeCompare(b.addedAt),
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
    filter.note ? `With ${filter.note}` : null,
  ].filter(Boolean).join(", ");
}
