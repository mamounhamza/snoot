import { closestByNotes, sharedNotes, type Priced } from "./dupes";
import { allNotes, type Note, type NotePyramid } from "./notes";

export interface WantScent extends Priced {
  slug: string;
  name: string;
  brand: string;
  concentration: string | null;
  notes: NotePyramid;
}

type Named = Pick<WantScent, "slug" | "name" | "brand">;

/** Everything one row of the want list says. It gives facts and never tells anyone to buy. */
export interface WantRow extends Named, Priced {
  concentration: string | null;
  addedAt: string;
  hasNotes: boolean;
  dupe: (Named & Priced) | null;
  /** The closest thing they own. `known` means people compare the two, so it isn't only a guess from notes. */
  closest: (Named & { known: boolean; shared: Note[] }) | null;
  favorites: Note[];
}

export const WANT_SORTS = ["newest", "price"] as const;
export type WantSort = (typeof WANT_SORTS)[number];
export const WANT_SORT_TEXT: Record<WantSort, string> = { newest: "Newest first", price: "Cheapest first" };

const named = ({ slug, name, brand }: WantScent): Named => ({ slug, name, brand });
const NOTES_NAMED = 3;

export function buildWantList({ wanted, owned, pairs, favorites, everything }: {
  wanted: readonly { scent: WantScent; addedAt: string }[];
  owned: readonly WantScent[];
  /** Known pairs, closest first. */
  pairs: readonly { original: WantScent; dupe: WantScent }[];
  favorites: readonly Note[];
  everything: readonly NotePyramid[];
}): WantRow[] {
  return wanted.map(({ scent, addedAt }) => {
    const partners = pairs.flatMap(({ original, dupe }) =>
      original.slug === scent.slug ? [dupe] : dupe.slug === scent.slug ? [original] : []);
    const partner = partners.map(({ slug }) => owned.find((one) => one.slug === slug)).find((one) => one !== undefined);
    const closest = partner ?? closestByNotes(scent.notes, owned, everything, 1).at(0);
    const cheapest = pairs.filter(({ original }) => original.slug === scent.slug).map(({ dupe }) => dupe)
      .sort((a, b) => (a.priceUsd ?? Infinity) - (b.priceUsd ?? Infinity) || 0).at(0);
    const inside = allNotes(scent.notes);
    return {
      ...named(scent), concentration: scent.concentration, priceUsd: scent.priceUsd, sizeMl: scent.sizeMl, addedAt,
      hasNotes: inside.length > 0,
      dupe: cheapest ? { ...named(cheapest), priceUsd: cheapest.priceUsd, sizeMl: cheapest.sizeMl } : null,
      closest: closest
        ? { ...named(closest), known: closest === partner, shared: sharedNotes(scent.notes, closest.notes).slice(0, NOTES_NAMED) }
        : null,
      favorites: favorites.filter((note) => inside.includes(note)),
    };
  });
}

/** A scent without a price goes last, because "unknown" is not "cheap". */
export function sortWantList(rows: readonly WantRow[], sort: WantSort): WantRow[] {
  const newest = (a: WantRow, b: WantRow) => b.addedAt.localeCompare(a.addedAt);
  if (sort === "newest") return [...rows].sort(newest);
  return [...rows].sort((a, b) => {
    if (a.priceUsd === null || b.priceUsd === null) return Number(a.priceUsd === null) - Number(b.priceUsd === null) || newest(a, b);
    return a.priceUsd - b.priceUsd || newest(a, b);
  });
}
