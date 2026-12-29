import { drawPortrait, type Drawings } from "./kit";
import { sample } from "./sample";

/** Every bottle that was drawn to resemble the real one. */
export const drawings: Drawings = { ...sample };

/** The drawn portrait of a known fragrance, or null when nobody has drawn it. */
export function portraitSvg(slug: string): string | null {
  return Object.hasOwn(drawings, slug) ? drawPortrait(drawings[slug].draw()) : null;
}
