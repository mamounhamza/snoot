import { type BottleFacts, drawFacts } from "./described";
import { drawNamed, drawPortrait, type Drawings } from "./kit";
import factRows from "./facts.json" with { type: "json" };
import { alhambra } from "./alhambra";
import { designerA } from "./designerA";
import { designerB } from "./designerB";
import { designerC } from "./designerC";
import { flankersA } from "./flankersA";
import { flankersB } from "./flankersB";
import { flankersC } from "./flankersC";
import { flankersD } from "./flankersD";
import { gulfA } from "./gulfA";
import { gulfB } from "./gulfB";
import { gulfC } from "./gulfC";
import { iconsA } from "./iconsA";
import { iconsB } from "./iconsB";
import { iconsC } from "./iconsC";
import { iconsD } from "./iconsD";
import { iconsE } from "./iconsE";
import { lattafa } from "./lattafa";
import { nicheA } from "./nicheA";
import { nicheB } from "./nicheB";
import { nicheC } from "./nicheC";
import { nicheD } from "./nicheD";
import { privateA } from "./privateA";
import { privateB } from "./privateB";
import { privateC } from "./privateC";
import { privateD } from "./privateD";
import { sample } from "./sample";
import { velixir } from "./velixir";

/** Every bottle that was drawn by hand to resemble the real one. */
export const drawings: Drawings = {
  ...alhambra, ...designerA, ...designerB, ...designerC, ...flankersA, ...flankersB, ...flankersC, ...flankersD, ...gulfA, ...gulfB, ...gulfC, ...iconsA, ...iconsB, ...iconsC, ...iconsD, ...iconsE, ...lattafa, ...nicheA, ...nicheB, ...nicheC, ...nicheD, ...privateA, ...privateB, ...privateC, ...privateD, ...sample, ...velixir,
};

const facts = factRows as Record<string, BottleFacts>;

/** The portrait of a known fragrance: its own drawing, or one made from the facts of its bottle. Null when we have neither. */
export function portraitSvg(slug: string): string | null {
  if (Object.hasOwn(drawings, slug)) return drawNamed(slug, drawings[slug].draw);
  return Object.hasOwn(facts, slug) ? drawPortrait(drawFacts(facts[slug], slug)) : null;
}
