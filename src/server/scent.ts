import type { Scent } from "@/components/ScentName";
import type { Fragrance } from "./fragrances";

/** Only what a page shows. Whole rows would also send who submitted them. */
export function toScent({ slug, name, brand, concentration }: Fragrance): Scent {
  return { slug, name, brand, concentration };
}
