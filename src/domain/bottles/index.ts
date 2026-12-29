import { alhambra } from "./alhambra";
import { designerA } from "./designerA";
import { designerB } from "./designerB";
import { designerC } from "./designerC";
import { gulfA } from "./gulfA";
import { gulfB } from "./gulfB";
import { drawPortrait, type Drawings } from "./kit";
import { lattafa } from "./lattafa";
import { nicheA } from "./nicheA";
import { nicheB } from "./nicheB";
import { sample } from "./sample";

/** Every bottle that was drawn by hand to resemble the real one. */
export const drawings: Drawings = { ...sample, ...designerA, ...designerB, ...designerC, ...nicheA, ...nicheB, ...lattafa, ...gulfA, ...gulfB, ...alhambra };

/** The drawn portrait of a known fragrance, or null when nobody has drawn it. */
export function portraitSvg(slug: string): string | null {
  return Object.hasOwn(drawings, slug) ? drawPortrait(drawings[slug].draw()) : null;
}
