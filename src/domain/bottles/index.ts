import { alhambra } from "./alhambra";
import { type BottleFacts, drawFacts } from "./described";
import { designerA } from "./designerA";
import { designerB } from "./designerB";
import { designerC } from "./designerC";
import factRows from "./facts.json" with { type: "json" };
import { gulfA } from "./gulfA";
import { gulfB } from "./gulfB";
import { drawPortrait, type Drawings } from "./kit";
import { lattafa } from "./lattafa";
import { nicheA } from "./nicheA";
import { nicheB } from "./nicheB";
import { sample } from "./sample";

/** Every bottle that was drawn by hand to resemble the real one. */
export const drawings: Drawings = { ...sample, ...designerA, ...designerB, ...designerC, ...nicheA, ...nicheB, ...lattafa, ...gulfA, ...gulfB, ...alhambra };

const facts = factRows as Record<string, BottleFacts>;

/** The portrait of a known fragrance: its own drawing, or one made from the facts of its bottle. Null when we have neither. */
export function portraitSvg(slug: string): string | null {
  if (Object.hasOwn(drawings, slug)) return drawPortrait(drawings[slug].draw());
  return Object.hasOwn(facts, slug) ? drawPortrait(drawFacts(facts[slug])) : null;
}
