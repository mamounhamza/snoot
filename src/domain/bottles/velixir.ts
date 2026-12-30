import { box, type Drawing, type Drawings, GOLD, line, type Material, mirrored, mix, type Portrait, rect, solid } from "./kit";

const CHAMPAGNE: Material = { base: "#dcae82", lit: "#ffeacf", shade: "#96683f" };

/**
 * Every Velixir comes in one bottle: faceted glass with sloped shoulders and a narrower foot,
 * a tall gold plate with the name running down it, and a flared gold cap like a small pedestal.
 * Only the color changes, and it often shifts from top to bottom.
 */
const OUTLINE = [[27, -190, 1], [54, -164, 3], [58, -160, 2], [58, -30, 2], [50, -20, 2], [48, 0, 3]] as const;
const STEPS = 6;

export function bottle(upper: string, lower: string, metal = GOLD): Portrait {
  const tall = 190;
  const bands = Array.from({ length: STEPS }, (_, i) => rect(-60, -tall + (i * tall) / STEPS, 120, tall / STEPS + 1, mix(upper, lower, i / (STEPS - 1)))).join("");
  const cap = mirrored([[41, -262, 3], [41, -247, 2], [24, -222, 8], [21, -206, 2], [23, -204, 1], [23, -188, 1]]);
  const plate = solid(box(19, -146, -44, 2), metal, 19) + line("M-14 -140H14V-50H-14Z", metal.shade, 1.5, 0.7)
    // The name reads from top to bottom.
    + rect(1, -130, 5, 62, metal.shade) + rect(-7, -122, 2.5, 44, metal.shade);
  return {
    body: mirrored(OUTLINE), half: 58, top: -tall, glass: upper, opacity: 1,
    behind: solid(cap, metal, 41) + line("M-41 -247H41", metal.shade, 2, 0.6) + line("M-22 -205H22", metal.shade, 2, 0.7),
    front: bands
      + line("M-58 -160H58M-50 -20H50", "#ffffff", 2, 0.45)
      + line("M-27 -190L-34 -160V-20M27 -190L34 -160V-20", "#ffffff", 2, 0.4)
      + line("M-48 -160V-30M48 -160V-30", "#1d1226", 2, 0.16)
      + plate,
    shine: "M-53 -148V-84",
  };
}

const seen = (upper: string, lower: string, metal = GOLD): Drawing => ({ sure: true, draw: () => bottle(upper, lower, metal) });

export const velixir: Drawings = {
  "velixir-adonis-edp": seen("#c79a55", "#e0bd83"),
  "velixir-aphrodite-edp": seen("#f8c3cc", "#e2385e", CHAMPAGNE),
  "velixir-apollo-edp": seen("#0f1626", "#41739f"),
  "velixir-artemis-edp": seen("#e58461", "#f0ab8d", CHAMPAGNE),
  "velixir-asteria-edp": seen("#ea5a4b", "#5a1f86", CHAMPAGNE),
  "velixir-athena-edp": seen("#e58f8c", "#f0b3ae"),
  "velixir-concordia-edp": seen("#b88bb6", "#ead9ea"),
  "velixir-demeter-edp": seen("#3b9c63", "#93d3b4"),
  "velixir-galatea-edp": seen("#e6ddd0", "#f4efe8"),
  "velixir-helios-edp": seen("#2c9150", "#0d5a2d"),
  "velixir-hera-edp": seen("#c078d8", "#4f1773"),
  "velixir-himeros-edp": seen("#5c3a12", "#f5c93c"),
  "velixir-icarus-edp": seen("#2a5f94", "#0f3f7a", CHAMPAGNE),
  "velixir-morpheus-edp": seen("#a9dfcb", "#62c4a2"),
  "velixir-nyx-edp": seen("#a893e0", "#f1eff4"),
  "velixir-orion-edp": seen("#a8642a", "#4b2510"),
  "velixir-paladin-edp": seen("#1d1820", "#5a1a63"),
  "velixir-persephone-edp": seen("#7f93c4", "#e34248", CHAMPAGNE),
  "velixir-poseidon-edp": seen("#53c0cf", "#2c2b78"),
  "velixir-selene-edp": seen("#dc5f50", "#3a9cb6", CHAMPAGNE),
  "velixir-uranus-edp": seen("#bccadf", "#22458f", CHAMPAGNE),
};
