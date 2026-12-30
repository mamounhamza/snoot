import { slugify } from "./matchup";
import { GROUP_COLORS, groupsOf } from "./palette";
import { groupBy } from "./groupBy";

export interface House {
  slug: string;
  brand: string;
  count: number;
  /** The colors of its scents, most common first. "share" adds up to 1. */
  colors: { field: string; share: number }[];
}

const byName = new Intl.Collator("en", { sensitivity: "base", numeric: true });

/** Every house once, A to Z, with a color bar made from its own scents. */
export function listHouses(scents: readonly { slug: string; brand: string }[]): House[] {
  return [...groupBy(scents, (scent) => slugify(scent.brand))]
    .map(([slug, own]) => ({
      slug, brand: own[0].brand, count: own.length,
      colors: [...groupBy(own, (scent) => groupsOf(scent.slug)[0])]
        .sort(([, a], [, b]) => b.length - a.length)
        .map(([group, members]) => ({ field: GROUP_COLORS[group].field, share: members.length / own.length })),
    }))
    .sort((a, b) => byName.compare(a.brand, b.brand));
}

/** "Hermès" files under H and "Étoile" under E. Anything that isn't a letter shares one group. */
export function letterOf(brand: string): string {
  const first = brand.normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "").charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : "0–9";
}

/** A hard-edged color bar as one CSS value. No blending: each color stops where the next one starts. */
export function colorBar(colors: House["colors"]): string {
  let end = 0;
  const stops = colors.map(({ field, share }) => {
    const start = end;
    end += share * 100;
    return `${field} ${start.toFixed(1)}% ${end.toFixed(1)}%`;
  });
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}
