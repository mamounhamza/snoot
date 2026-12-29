import type { Priced } from "./dupes";

/** When the prices in the seed were looked up. Shown wherever a price is. */
export const PRICES_CHECKED = "December 2026";

/** "About $325 for 100 ml". Never exact, because shops differ and prices move. */
export function aboutPrice({ priceUsd, sizeMl }: Priced): string | null {
  return priceUsd === null || sizeMl === null ? null : `About $${priceUsd} for ${sizeMl} ml`;
}

/** Opens a search there. We link out instead of copying anything from the site. */
export function fragranticaSearch(brand: string, name: string): string {
  return `https://www.fragrantica.com/search/?query=${encodeURIComponent(`${brand} ${name}`)}`;
}
