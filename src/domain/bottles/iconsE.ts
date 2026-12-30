import { curved, facet, pair } from "./designerB";
import { iconsB } from "./iconsB";
import {
  BLACK, box, circle, CRYSTAL, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

const known = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: () => Portrait): Drawing => ({ sure: false, note, draw });

/* ---------- Shared pieces ---------- */

const cap = (half: number, top: number, foot: number, metal: Material, round = 3) => solid(box(half, top, foot, round, 2), metal, half);
/** Print that runs up the side of a bottle. */
const upright = (x: number, top: number, bottom: number, wide: number, color: string, opacity = 1) => rect(x - wide / 2, top, wide, bottom - top, color, opacity);
/** A cylinder that spreads into a flat rim on top. */
const rimmed = (half: number, rim: number, top: number, foot: number, metal: Material) =>
  solid(mirrored([[rim, top, 6], [rim, top + 13, 5], [half, top + 23, 6], [half, foot, 2]]), metal, half) + rect(-rim + 5, top + 14, 2 * rim - 10, 2, metal.shade, 0.5);

interface Look { half: number; top: number; glass: string; juice?: string; behind: string; front?: string; over?: string; round?: number; wall?: number; foot?: number; fill?: number; opacity?: number; shine?: string | false }
/** A plain rectangular bottle. Without a juice the glass hides what is inside. */
const slab = ({ half, top, juice, round = 5, wall = 9, foot = 18, fill, ...rest }: Look): Portrait => ({
  ...rest, half, top, body: box(half, top, 0, round), inner: juice ? box(half - wall, top + 10, -foot, Math.max(2, round - 2)) : undefined, liquid: juice, fill: fill ?? top + 24,
});

/* ---------- Hugo Boss ---------- */

/** Boss Bottled: a chemist's flask with domed shoulders, a stepped foot, a tall cap with a rim and the name running up the glass. */
function bossFlask(glass: string, metal: Material, emboss: string, ink: string, juice?: string): Portrait {
  const outline = (inset: number, foot: number) => mirrored([[24 - inset, -182 + inset, 3], [27 - inset, -174 + inset, 8], [53 - inset, -152 + inset, 28], [53 - inset, -15 + foot, 5]]);
  return {
    body: mirrored([[24, -182, 3], [27, -174, 8], [53, -152, 28], [53, -16, 3], [57, -11, 4], [57, 0, 5]]), half: 57, top: -182, glass, opacity: juice ? 0.92 : 1,
    inner: juice ? outline(8, -6) : undefined, liquid: juice, fill: -150,
    behind: rimmed(25, 32, -262, -180, metal),
    front: upright(-19, -138, -26, 19, emboss, 0.9) + [-111, -82, -53].map((y) => rect(-30, y, 22, 4, juice ?? glass)).join("") + upright(15, -122, -40, 5, ink)
      + rect(-57, -17, 114, 3, "#ffffff", 0.45),
    shine: "M-42 -138V-92",
  };
}

/** The Scent for him: a round column held between two ledges, with a ringed steel cap. */
const scentColumn = (glass: string, juice: string): Portrait => ({
  body: mirrored([[42, -190, 4], [55, -182, 4], [55, -170, 3], [48, -166, 3], [48, -20, 3], [57, -15, 4], [57, 0, 4]]), half: 57, top: -190, glass, opacity: 0.93,
  inner: box(39, -164, -22, 3), liquid: juice, fill: -164,
  behind: cap(23, -208, -186, STEEL, 2) + rimmed(22, 28, -254, -206, STEEL) + rect(-23, -208, 46, 3, STEEL.shade),
  front: rect(-60, -182, 120, 12, "#ffffff", 0.45) + upright(-13, -150, -38, 17, "#ffe2a0", 0.75) + [-122, -94, -66].map((y) => rect(-22, y, 18, 4, juice)).join("") + upright(16, -140, -48, 4, PAPER) + rect(-57, -17, 114, 3, "#ffffff", 0.6),
  shine: "M-33 -150V-96",
});

/* ---------- Ralph Lauren ---------- */

/** The Polo flask in color: round shoulders, a short neck, a capped rim, and a small mark in the middle. */
function poloFlask(glass: string, lit: string, metal: Material, ink: string, script = false): Portrait {
  const mark = script
    ? line("M-32 -92C-14 -112 -8 -84 6 -100C14 -108 20 -96 34 -112", ink, 6) + line("M-26 -74L32 -90", ink, 4)
    // A leaning oval stands in for the rider.
    : place(shape(oval(0, 0, 13, 19), ink), 0, -98, 24);
  return {
    body: mirrored([[22, -188, 2], [23, -177, 7], [67, -172, 26], [67, 0, 16]]), half: 67, top: -188, glass,
    behind: cap(23, -206, -184, metal, 1) + rimmed(26, 32, -250, -200, metal),
    front: line(mirrored([[57, -162, 20], [57, -10, 10]]), lit, 2, 0.7) + shape("M-57 -14V-150Q-56 -162 -40 -162H6L-36 -10Z", lit, 0.25) + mark + print(-28, [18], ink, 2.5),
    shine: "M-50 -146V-96",
  };
}

/* ---------- Dior ---------- */

/** The old Dior ladies' bottle: wide clear glass, woven metal at the neck and a square glass stopper. */
const diorStopper = (juice: string): Portrait => ({
  body: mirrored([[66, -160, 14], [58, -70, 30], [56, 0, 6]]), half: 66, top: -160, glass: "#eef2ee", opacity: 0.85,
  inner: mirrored([[56, -148, 9], [50, -70, 26], [48, -20, 5]]), liquid: juice, fill: -138,
  behind: solid(mirrored([[24, -244, 3], [35, -238, 5], [35, -224, 6], [19, -204, 3], [19, -196, 2]]), CRYSTAL, 35) + cap(23, -198, -156, STEEL, 4) + [-190, -182, -174, -166].map((y) => rect(-23, y, 46, 2.5, STEEL.shade, 0.6)).join(""),
  front: print(-92, [27, 14], INK, 4, 6) + print(-60, [13], INK, 4),
});

/* ---------- Bvlgari ---------- */

/** Bvlgari Man: a tall block whose metal collar carries the house name, with a small button on top. */
const bvlgariMan = (glass: string, collar: Material, ink: string, juice?: string): Portrait => slab({
  half: 56, top: -218, glass, juice, round: 6, wall: 9, foot: 16, fill: -166, opacity: juice ? 0.9 : 1,
  behind: cap(23, -242, -214, collar, 4) + rect(-4, -234, 8, 6, collar.shade),
  front: solid(mirrored([[56, -218, 6], [56, -176, 14], [0, -168, 60]]), collar, 56) + print(-203, [40], collar.shade, 6) + print(-98, [15], ink, 3) + print(-88, [33], ink, 9) + print(-66, [22], ink, 3),
  shine: "M-40 -156V-108",
});

/** BLV and the classic men's bottle: a steel wedge drops from the cap into the glass. */
const wedge = (glass: string, juice: string, half: number, top: number, metal: Material, ink: string): Portrait => slab({
  half, top, glass, juice, round: 3, wall: 8, foot: 14, opacity: 0.93,
  behind: cap(22, top - 26, top + 3, metal, 2) + solid(mirrored([[35, top - 54, 4], [33, top - 40, 3], [22, top - 26, 2]]), metal, 34),
  front: solid(mirrored([[24, top, 0], [19, top + 22, 12], [0, top + 36, 6]]), metal, 22) + print(-84, [34], ink, 9) + print(-64, [20, 14], ink, 3, 5),
});

/* ---------- Givenchy ---------- */

/** The house's reissued classics: a tall clear bottle, black cap and a pale square label. */
const givenchyClassic = (juice: string, label: string): Portrait => ({
  body: mirrored([[24, -194, 2], [26, -186, 6], [52, -178, 12], [54, 0, 7]]), half: 54, top: -194, glass: "#eef0ec", opacity: 0.86,
  inner: mirrored([[42, -168, 9], [45, -18, 4]]), liquid: juice, fill: -164,
  behind: cap(24, -200, -190, STEEL, 1) + cap(28, -254, -198, BLACK, 4),
  front: rect(-30, -128, 60, 64, label) + print(-108, [22, 14], INK, 6, 6) + rect(-54, -15, 108, 3, "#ffffff", 0.7),
});

/** Gentleman: round shoulders on a square block, and a wide band around the middle. */
const gentleman = (glass: string, juice: string, band: string, ink: string, lid: Material): Portrait => ({
  body: mirrored([[20, -178, 2], [24, -170, 8], [64, -146, 32], [64, 0, 8]]), half: 64, top: -178, glass, opacity: 0.93,
  inner: mirrored([[20, -164, 8], [54, -138, 26], [54, -18, 5]]), liquid: juice, fill: -142,
  behind: cap(19, -190, -172, STEEL, 1) + cap(27, -240, -188, lid, 3),
  front: rect(-64, -106, 128, 52, band) + line("M-64 -106H64M-64 -54H64", ink, 1.2, 0.4) + print(-90, [42], ink, 7) + print(-74, [28], ink, 4),
  shine: "M-50 -128V-112",
});

/* ---------- Armani ---------- */

/** Armani Code: one tall black lacquered cylinder and its cap, nearly as wide. */
const code = (color: string, ink: string, plate?: Material): Portrait => ({
  body: mirrored([[43, -164, 16], [47, 0, 7]]), half: 47, top: -164, glass: color,
  behind: cap(32, -250, -160, paint(color), 5) + rect(-32, -172, 64, 2.5, mix(color, "#ffffff", 0.45), 0.8),
  front: line("M-37 -146V-8", mix(color, "#ffffff", 0.5), 2, 0.6) + (plate ? solid(box(27, -112, -56, 6), plate, 27) : "") + print(-96, [24, 17], plate ? INK : ink, 7, 6) + print(-68, [10], plate ? INK : ink, 2.5),
  shine: "M-32 -138V-92",
});

/* ---------- Prada ---------- */

/** Les Infusions: tall square glass, an oval seal and a lacquered cap. */
const infusion = (lid: Material, juice: string): Portrait => slab({
  half: 58, top: -188, glass: "#edf2ea", juice, round: 6, opacity: 0.86,
  behind: cap(16, -200, -184, STEEL, 1) + cap(28, -250, -198, lid, 3),
  front: shape(oval(1, -115, 35, 23), STEEL.shade) + shape(oval(0, -117, 34, 22), STEEL.base) + line(oval(0, -117, 28, 17), STEEL.lit, 1.5) + print(-122, [20, 12], INK, 5, 5),
});

/* ---------- Nautica ---------- */

/** Voyage: wide square glass under a steel cap like a mooring post. */
const voyage = (glass: string, juice: string, ink: string, lid: Material = STEEL): Portrait => slab({
  half: 78, top: -156, glass, juice, round: 4, wall: 14, foot: 20, fill: -142, opacity: 0.88,
  behind: cap(31, -170, -152, lid, 3) + cap(21, -196, -166, lid, 2) + cap(32, -214, -192, lid, 5),
  front: rect(-78, -156, 14, 156, "#ffffff", 0.35) + rect(64, -156, 14, 156, mix(juice, INK, 0.35), 0.35) + print(-104, [42], ink, 7) + print(-88, [24], ink, 4),
  shine: "M-54 -128V-82",
});

/* ---------- Montblanc ---------- */

const starwalker = (glass: string, juice: string): Portrait => slab({
  half: 62, top: -186, glass, juice, round: 12, opacity: 0.94,
  behind: cap(24, -196, -182, STEEL, 1) + cap(28, -238, -194, STEEL, 5) + ribs(28, -232, -200, 8, STEEL.shade, 0.5),
  front: print(-128, [38], STEEL.lit, 4) + print(-54, [14, 14], PAPER, 5, 3),
});

export const iconsE: Drawings = {
  "azzaro-pour-homme-edt": known(() => slab({
    // Whisky-colored glass under a black cap as wide as the bottle.
    half: 56, top: -178, glass: "#a97c12", juice: "#c99a1e", round: 3, wall: 6, foot: 12, fill: -178, opacity: 1,
    behind: cap(54, -256, -177, BLACK, 3) + rect(-54, -181, 108, 3, GOLD.base),
    front: rect(-56, -44, 112, 44, "#6e3f0b", 0.55) + shape("M-56 -92Q-20 -76 0 -92T56 -90V-74Q20 -78 0 -72T-56 -74Z", "#f0cf5e", 0.4) + print(-156, [32, 19], "#4a3208", 6, 6)
      + [[-124, 5], [-108, 8], [-92, 11], [-76, 14], [-60, 17]].map(([y, w]) => rect(-w, y, 2 * w, 7, "#f2d56e", 0.75)).join(""),
    shine: "M-42 -150V-86",
  })),

  "hugo-boss-boss-bottled-edt": known(() => bossFlask("#dfe0b8", paint("#8c8880"), "#f6f3c4", "#8c8a6a", "#dedb92")),
  "hugo-boss-boss-bottled-edp": guess("Drawn from the brown bottle with a gold cap; the shop's photo was filed under a different strength.", () => bossFlask("#93836a", paint("#c2a877"), "#b9a988", "#d9c9a4")),
  "hugo-boss-boss-bottled-elixir-parfum": known(() => bossFlask("#241d1c", paint("#b8904a"), "#a07c42", "#c9a25c")),
  "hugo-boss-boss-bottled-night-edt": known(() => bossFlask("#191b36", BLACK, "#39406f", "#d5d8e6")),
  "hugo-boss-boss-bottled-unlimited-edt": known(() => bossFlask("#dfe1f1", paint("#c9cde4"), "#f7f7fd", "#3a3d55")),
  "hugo-boss-boss-bottled-infinite-edp": guess("The flask is the house bottle; the blue tint and dark cap are from memory.", () => bossFlask("#24406a", paint("#1c2a40"), "#4b6b99", "#e6ebf4")),
  "hugo-boss-boss-bottled-parfum": guess("The flask is the house bottle; the dark brown tint is from memory.", () => bossFlask("#3a2318", BLACK, "#7c4c2c", "#c9b08a")),
  "hugo-boss-boss-the-scent-edt": known(() => scentColumn("#edd9a6", "#dc9a2c")),
  // Pale peach glass with cut corners, a metal neck and a wide flat cap.
  "hugo-boss-boss-the-scent-for-her-edp": known(() => ({
    body: mirrored([[36, -178, 3], [58, -154, 4], [58, -26, 4], [38, 0, 4]]), half: 58, top: -178, glass: "#f7ebe0", opacity: 0.92,
    inner: mirrored([[31, -168, 3], [48, -148, 3], [48, -32, 3], [32, -18, 3]]), liquid: "#f4d9bf", fill: -154,
    behind: cap(16, -216, -174, paint("#d9b98c"), 2) + cap(39, -240, -212, paint("#e3cba6"), 3),
    front: pair([[36, -178], [58, -154], [48, -148], [31, -168]], "#ffffff", "#d8b797", 0.7) + pair([[58, -26], [38, 0], [32, -18], [48, -32]], "#fff6ec", "#cfa988", 0.8) + upright(0, -140, -44, 17, "#fffaf0", 0.85) + [-116, -92, -68].map((y) => rect(-9, y, 18, 3.5, "#f4d9bf")).join(""),
    shine: "M-40 -138V-90",
  })),

  "ralph-lauren-polo-blue-edt": known(() => poloFlask("#1b2fa6", "#6f86f0", STEEL, "#e3e7f2")),
  "ralph-lauren-polo-blue-edp": known(() => poloFlask("#16268c", "#5a71dc", STEEL, "#e3e7f2")),
  "ralph-lauren-polo-black-edt": known(() => poloFlask("#17161b", "#6b6873", STEEL, "#c9b594")),
  "ralph-lauren-polo-double-black-edt": guess("The Polo flask in matte black is known; the cap and mark colors are from memory.", () => poloFlask("#201f24", "#55525c", BLACK, "#a9abb3")),
  "ralph-lauren-polo-red-edt": known(() => poloFlask("#d81f22", "#ff8a80", BLACK, "#221318")),
  "ralph-lauren-polo-red-rush-edt": guess("The red Polo flask is known; the lighter red and pale mark are from memory.", () => poloFlask("#e33a35", "#ffa498", STEEL, PAPER)),
  "ralph-lauren-polo-67-edt": known(() => poloFlask("#152444", "#5c78a8", paint("#1a2947"), "#f1f3f7", true)),
  // A squat turquoise bottle with sloping shoulders.
  "ralph-lauren-ralph-edt": known(() => ({
    body: mirrored([[26, -148, 3], [30, -138, 8], [68, -112, 28], [68, 0, 16]]), half: 68, top: -148, glass: "#8fdcea", opacity: 0.92,
    inner: mirrored([[24, -132, 6], [56, -104, 22], [56, -18, 10]]), liquid: "#48bfd8", fill: -110,
    behind: cap(24, -164, -142, STEEL, 1) + cap(34, -222, -162, paint("#2ba0be"), 4), front: print(-68, [42], PAPER, 12) + print(-42, [27], PAPER, 3), shine: "M-54 -88V-58",
  })),
  // Black flask: a gunmetal shoulder over dark glass, a round stopper and a hinge on its side.
  "ralph-lauren-ralphs-club-edp": known(() => slab({
    half: 72, top: -168, glass: "#191a26", round: 15,
    behind: cap(21, -190, -164, paint("#55545c"), 2) + solid(curved([[24, -240], [33, -228], [32, -212], [24, -198], [20, -190]]), paint("#3c3b42"), 31) + line("M22 -194Q46 -194 45 -212Q44 -221 33 -221", "#3c3b42", 6),
    front: solid(box(72, -168, -110, 15, 0), paint("#5d5c66"), 72) + rect(-72, -112, 144, 3, "#c5c5cd") + print(-140, [36], "#dcdce2", 4) + line("M0 -98L16 -74L0 -50L-16 -74ZM0 -88L9 -74L0 -60L-9 -74Z", "#d9dae2", 2.5) + print(-26, [17], "#c5c5cd", 2.5),
    shine: "M-56 -96V-46",
  })),
  // Clear square glass, a ringed neck and a flat silver bar for a cap.
  "ralph-lauren-romance-edp": known(() => slab({
    half: 78, top: -156, glass: "#eef0ef", juice: "#f7efe6", round: 3, wall: 11, foot: 20, opacity: 0.86,
    behind: cap(22, -200, -152, STEEL, 2) + rect(-22, -184, 44, 2, STEEL.shade) + rect(-22, -164, 44, 2, STEEL.shade) + print(-177, [15], INK, 3) + cap(38, -230, -198, STEEL, 2),
    front: line("M-66 -146V-20H66V-146", "#b8bcc2", 1.8) + print(-94, [30, 20], "#a3a7ad", 4, 6),
  })),

  "dior-diorissimo-edt": known(() => diorStopper("#eee68e")),
  // A ball of ribbed yellow glass under a fluted gold cap and a clear bead.
  "dior-dolce-vita-edt": known(() => ({
    body: "M-38 0A80 80 0 1 1 38 0Z", half: 80, top: -151, inner: circle(0, -74, 65), glass: "#f8e58a", opacity: 0.92, liquid: "#f3cf3c", fill: -112,
    behind: solid(circle(0, -224, 21), CRYSTAL, 21) + shape(circle(-5, -230, 6), "#ffffff") + solid(mirrored([[13, -206, 2], [18, -196, 4], [34, -178, 6], [30, -168, 4], [40, -154, 6], [34, -140, 3]]), GOLD, 36) + rect(-29, -182, 58, 3, GOLD.shade) + rect(-32, -166, 64, 3, GOLD.shade),
    front: [[-34, -104, 14], [2, -92, 16], [38, -106, 13], [-48, -62, 14], [-14, -52, 15], [24, -56, 15], [52, -70, 11], [-26, -20, 12], [10, -16, 13], [40, -26, 11]].map(([x, y, r]) => shape(circle(x, y, r), "#fff3a8", 0.85) + line(`M${x - r * 0.6} ${y + r * 0.7}Q${x + r * 0.7} ${y + r} ${x + r * 0.95} ${y - r * 0.2}`, "#c99a1e", 2.5, 0.7)).join(""),
    shine: "M-64 -92V-62",
  })),
  // An arch of amber glass framed by two curved clear wings.
  "dior-dune-edt": known(() => ({
    body: mirrored([[22, -172, 3], [66, -160, 46], [72, -70, 60], [54, 0, 14]]), half: 70, top: -172, glass: "#f0c08a", opacity: 0.9,
    behind: cap(20, -192, -166, paint("#c98a5a"), 2) + rect(-20, -182, 40, 3, "#8a5232") + solid(curved([[10, -238], [25, -226], [25, -206], [14, -192]]), paint("#d99a68"), 25),
    front: shape(mirrored([[18, -164, 4], [48, -150, 34], [48, -8, 12]]), "#e9a452") + shape(mirrored([[40, -130, 20], [40, -16, 8]]), "#f3b96c", 0.7) + line(mirrored([[48, -152, 34], [48, -8, 12]]), "#fff0d8", 3) + print(-124, [27], INK, 9) + print(-106, [18], INK, 3) + print(-38, [22, 10], INK, 3.5, 4),
    shine: "M-59 -118V-72",
  })),
  // A narrow midnight column whose cap carries on the same line.
  "dior-dior-addict-edp": known(() => slab({
    half: 42, top: -178, glass: "#17162c", round: 3, behind: cap(19, -262, -244, STEEL, 8) + cap(42, -246, -184, paint("#17162c"), 8) + cap(42, -186, -176, STEEL, 1),
    front: line("M-32 -168V-10M33 -168V-10", "#4c4b78", 2.5, 0.8) + print(-24, [16], "#dfe2ea", 6), shine: "M-22 -158V-98",
  })),
  // Clear pink glass, thick below, with threads of silver wound around the cap.
  "dior-joy-by-dior-edp": known(() => ({
    body: mirrored([[56, -168, 15], [56, -20, 24], [46, 0, 6]]), half: 56, top: -168, inner: mirrored([[46, -158, 10], [46, -30, 18], [36, -24, 6]]), glass: "#f8e6ea", opacity: 0.88, liquid: "#f3bfcc", fill: -146,
    behind: cap(27, -178, -164, STEEL, 1) + cap(32, -238, -176, STEEL, 7) + [-228, -220, -212, -204, -196, -188].map((y) => rect(-32, y, 64, 2.5, STEEL.shade, 0.65)).join(""),
    front: print(-104, [37], "#8e8f98", 15) + print(-76, [13], "#8e8f98", 4),
    shine: "M-42 -148V-120",
  })),

  // A green flask with rounded shoulders and a black cap like a carriage lamp.
  "hermes-eau-dorange-verte-edc": known(() => ({
    body: mirrored([[20, -190, 3], [21, -182, 6], [47, -166, 20], [51, 0, 10]]), half: 51, top: -190, glass: "#3fb58f", opacity: 0.95,
    inner: mirrored([[19, -180, 6], [38, -160, 15], [41, -18, 6]]), liquid: "#2c9f7c", fill: -158,
    behind: cap(19, -204, -186, BLACK, 1) + solid(curved([[12, -252], [28, -244], [36, -228], [35, -214], [22, -200]]), BLACK, 35) + cap(13, -258, -248, BLACK, 3) + rect(-34, -220, 68, 2.5, BLACK.lit, 0.7),
    front: line(circle(0, -116, 21), "#a7e6cf", 2.5) + line(circle(0, -116, 15), "#a7e6cf", 1.5) + print(-120, [9, 6], "#a7e6cf", 3, 4) + print(-46, [21, 14], PAPER, 3.5, 5),
  })),
  "hermes-h24-edt": known(() => slab({
    half: 60, top: -178, glass: "#eef3dd", juice: "#dfeaa6", round: 4, opacity: 0.88, wall: 8,
    behind: cap(25, -254, -180, STEEL, 5) + cap(56, -182, -174, STEEL, 2), front: print(-132, [16], "#2f6f73", 11, 5, 24) + print(-30, [16], "#5f7a70", 2.5),
  })),
  // A flat silver stirrup that the glass swings out of.
  "hermes-voyage-dhermes-edt": known(() => ({
    body: "M-54 0V-128A54 54 0 0 1 54 -128V0Z", half: 54, top: -182, glass: "#d7d9d6",
    behind: place(shape(box(48, -166, 34, 26), "#eef3e6") + line(box(45, -163, 31, 24), "#b9c4b2", 2.5) + cap(14, -206, -162, STEEL, 2) + cap(18, -224, -196, STEEL, 2), 10, -40, 18),
    front: line("M-45 -4V-127A45 45 0 0 1 45 -127V-4", "#ffffff", 3) + shape("M16 -190H60V0H28Z", "#8f938f", 0.45) + shape(circle(0, -122, 18), "#a4a8a5") + shape(circle(-1, -123, 15), "#eef0ed") + line(circle(-1, -123, 9), "#9ba09c", 2) + print(-24, [18], "#858a86", 3),
    shine: "M-32 -108V-46",
  })),

  // Curvy amber glass with a stopper like a twist of leaves.
  "givenchy-amarige-edt": known(() => ({
    body: curved([[20, -160], [48, -146], [64, -106], [58, -60], [40, -26], [42, 0]]), half: 63, top: -160, glass: "#f6e2a4", opacity: 0.92,
    inner: curved([[18, -148], [40, -134], [52, -104], [47, -62], [30, -28]]), liquid: "#eebf4a", fill: -138,
    behind: cap(20, -176, -154, GOLD, 2) + solid("M-22 -174C-40 -196 -30 -214 -14 -222C-14 -240 0 -250 12 -254C8 -240 24 -236 25 -218C36 -204 34 -188 22 -174Z", IVORY, 30) + line("M-12 -176C-24 -198 -4 -208 6 -250M6 -176C-2 -198 18 -206 18 -226", "#c9b48a", 3),
    front: print(-102, [27], INK, 5) + print(-42, [20], INK, 3), shine: "M-46 -118V-86",
  })),
  // A stepped amber tower with a gold ring standing on top.
  "givenchy-pi-edt": known(() => ({
    body: mirrored([[24, -178, 2], [32, -174, 2], [66, -20, 3], [66, 0, 3]]), half: 66, top: -178, glass: "#eebf6e", opacity: 0.96,
    behind: line("M-19 -196V-214A19 19 0 0 1 19 -214V-196", GOLD.shade, 13) + line("M-19 -196V-214A19 19 0 0 1 19 -214V-196", GOLD.base, 9) + cap(27, -200, -174, GOLD, 2) + cap(4, -226, -200, GOLD, 1),
    front: [[-30, -168, 60, "#f9dfa4"], [16, -150, 24, "#d3923a"], [-44, -124, 32, "#fbe7b8"], [6, -112, 38, "#d3923a"], [-52, -78, 40, "#f6d490"], [22, -72, 40, "#c9862f"]].map(([x, y, w, color]) => rect(+x, +y, +w, -y - 14, String(color), 0.6)).join("")
      + line("M-24 -166V-132H-38V-84H-50V-24M6 -166V-118H22V-76H48V-24M-14 -132V-54H6V-92", "#fff2cf", 2.5) + rect(-66, -12, 132, 3, "#fff2cf"),
    shine: false,
  })),
  // A blue shell slides down over a clear glass tumbler.
  "givenchy-blue-label-pour-homme-edt": known(() => ({
    body: mirrored([[54, -96, 0], [50, -14, 16], [44, 0, 6]]), half: 54, top: -96, glass: "#eef2f6", opacity: 0.88, inner: mirrored([[44, -90, 0], [41, -22, 12]]), liquid: "#dfeaf5", fill: -96,
    over: solid("M-55 -100V-216Q0 -258 55 -216V-100Q0 -66 -55 -100Z", paint("#2a5fc0"), 55) + shape(oval(0, -196, 8, 18), "#153a86") + shape(oval(0, -188, 4, 9), STEEL.lit) + print(-116, [24], "#9dbcf0", 3),
    shine: "M-38 -66V-32",
  })),
  "givenchy-gentleman-edt": guess("Shape seen on the Cologne version; the black cap and grey band are from memory.", () => gentleman("#eef1f3", "#e9eef0", "#d3d8da", INK, BLACK)),
  "givenchy-gentleman-edp": guess("Shares the Gentleman bottle; the black glass and band are from memory.", () => gentleman("#2a2a31", "#4b3a30", "#17161b", PAPER, BLACK)),
  "givenchy-gentleman-reserve-privee-edp": guess("Shares the Gentleman bottle; the whisky color is known, the band is from memory.", () => gentleman("#d9a468", "#b06a2c", "#1f1a1c", "#e9c79a", BLACK)),
  "givenchy-xeryus-rouge-edt": known(() => givenchyClassic("#eeeecb", "#b9b5a6")),
  "givenchy-ysatis-edt": known(() => givenchyClassic("#f6dc52", "#ece3cf")),

  "bvlgari-blv-pour-homme-edt": known(() => wedge("#2f77dc", "#1560cf", 64, -178, STEEL, "#a9cdfb")),
  "bvlgari-pour-homme-edt": guess("Shape seen on the Extreme version; the pale tint is from memory.", () => wedge("#edf0ec", "#e9ebdc", 60, -186, STEEL, "#5a5d58")),
  "bvlgari-man-edt": guess("Shape seen on other bottles of the line; the clear glass is from memory.", () => bvlgariMan("#eef0ef", STEEL, "#4b4e55", "#e9ead8")),
  "bvlgari-man-in-black-edp": known(() => bvlgariMan("#232026", paint("#2b272c"), "#c98d63")),
  "bvlgari-man-wood-essence-edp": known(() => bvlgariMan("#d3d9a0", paint("#b9ada0"), PAPER, "#a3ab38")),
  // Frosted green glass with a gilded stopper and a long paper label.
  "bvlgari-eau-parfumee-au-the-vert-edc": known(() => ({
    body: mirrored([[46, -190, 3], [46, -176, 2], [50, -168, 3], [50, 0, 7]]), half: 50, top: -190, glass: "#9fd4c0",
    behind: cap(20, -216, -186, GOLD, 2) + solid(mirrored([[31, -248, 5], [31, -232, 4], [20, -214, 3]]), GOLD, 31),
    front: solid(mirrored([[23, -190, 0], [18, -174, 8], [0, -168, 8]]), GOLD, 22) + rect(-50, -26, 100, 26, "#6fb39c", 0.6) + rect(-20, -152, 40, 120, "#f3f5e8") + print(-142, [14], INK, 3.5) + print(-126, [9, 9], INK, 2, 3) + line("M0 -92V-64", "#5a7a4a", 2.5) + shape(oval(-6, -92, 7, 5), "#c99a3a") + shape(oval(6, -84, 6, 4), "#7f8f3f") + print(-44, [9], INK, 2),
    shine: "M-36 -152V-96",
  })),
  // A golden disc with a jeweled ring for a stopper.
  "bvlgari-goldea-edp": guess("The round glass and ring stopper belong to the Goldea line; the gold tone is from memory.", () => ({
    body: "M-32 0A72 76 0 1 1 32 0Z", half: 72, top: -146, glass: "#e6b95a", behind: cap(16, -166, -140, GOLD, 2) + line(circle(0, -200, 29), GOLD.shade, 13) + line(circle(0, -200, 29), GOLD.base, 9) + solid(mirrored([[5, -204, 4], [10, -166, 2]]), GOLD, 9),
    front: line(circle(0, -72, 60), "#fff0c0", 2.5) + shape("M-90 -30Q0 -80 90 -110V0H-90Z", "#b67d24", 0.35) + print(-84, [32], "#6b430c", 6) + print(-70, [20], "#6b430c", 3), shine: "M-56 -92V-60",
  })),

  "giorgio-armani-armani-code-edt": known(() => code("#17161a", "#d9dade")),
  "giorgio-armani-armani-code-parfum": known(() => code("#1c1a1f", "#c9cacf")),
  "giorgio-armani-armani-code-profumo-parfum": guess("The Code bottle is known; the copper print is from memory.", () => code("#1b1416", "#c98f62")),
  "giorgio-armani-armani-code-absolu-edp": guess("The Code bottle is known; the brown lacquer is from memory.", () => code("#4a261c", "#d9b48a")),
  // A sea-green pebble of a bottle with a smaller pebble on top.
  "giorgio-armani-acqua-di-gioia-edp": known(() => ({
    body: "M-34 0C-92 -26 -90 -168 0 -168C90 -168 92 -26 34 0Z", half: 76, top: -168, glass: "#c9efe0", opacity: 0.94, inner: "M-28 -12C-74 -34 -72 -156 0 -156C72 -156 74 -34 28 -12Z", liquid: "#8adcbf", fill: -140,
    behind: cap(14, -178, -162, paint("#8fcdb6"), 1) + solid(polygon([[-24, -226, 13], [-4, -240, 12], [24, -234, 14], [33, -204, 13], [18, -176, 9], [-18, -176, 9], [-34, -200, 13]]), paint("#63c79f"), 32),
    front: shape("M-70 -40Q0 0 70 -40V0H-70Z", "#eefbf5", 0.5) + print(-102, [21], INK, 5) + print(-88, [30], INK, 6) + print(-73, [17], INK, 2.5), shine: "M-55 -116V-76",
  })),

  "burberry-goddess-edp": known(() => slab({
    // Golden square glass, a ringed ball of a cap and a round seal.
    half: 72, top: -168, glass: "#f6e3a8", juice: "#ecc869", round: 7, wall: 9, foot: 14, opacity: 0.95,
    behind: cap(21, -184, -164, GOLD, 2) + solid(curved([[14, -252], [28, -246], [33, -230], [33, -206], [25, -182]]), GOLD, 32) + [-234, -222, -210, -198].map((y) => rect(-32, y, 64, 3, GOLD.shade, 0.7)).join(""),
    front: shape(circle(1, -111, 32), "#b9892e") + shape(circle(0, -113, 31), "#f0cd72") + line(circle(0, -113, 24), "#a9792a", 1.8) + shape(circle(0, -113, 13), "#c9973a") + print(-50, [24, 15], "#6b4a16", 4.5, 5),
  })),
  "burberry-hero-edt": known(() => slab({
    // Thick clear glass standing on a flared foot, with a tall black cap.
    half: 72, top: -164, glass: "#f0ecdf", juice: "#efd894", round: 8, wall: 9, foot: 24, opacity: 0.88,
    behind: cap(20, -178, -160, STEEL, 1) + solid(mirrored([[30, -246, 3], [34, -176, 2]]), BLACK, 33), front: print(-104, [36], INK, 7) + print(-88, [16], INK, 6) + facet([[-72, 0], [72, 0], [58, -14], [-58, -14]], "#ffffff", 0.7),
  })),
  "burberry-hero-edp": guess("Shares the Hero bottle, confirmed for the lighter version; the brown tint is from memory.", () => slab({
    half: 72, top: -164, glass: "#8a5230", juice: "#6b3a1c", round: 8, wall: 9, foot: 24, opacity: 0.96,
    behind: cap(20, -178, -160, STEEL, 1) + solid(mirrored([[30, -246, 3], [34, -176, 2]]), BLACK, 33), front: print(-104, [36], PAPER, 7) + print(-88, [16], PAPER, 6) + facet([[-72, 0], [72, 0], [58, -14], [-58, -14]], "#d9a070", 0.6),
  })),
  // Clear glass rounded at the shoulder, with a tall pewter cap.
  "burberry-weekend-for-women-edp": known(() => ({
    body: mirrored([[28, -172, 3], [62, -160, 20], [62, 0, 13]]), half: 62, top: -172, inner: mirrored([[26, -160, 3], [52, -150, 15], [52, -30, 9]]), glass: "#eceeed", opacity: 0.88, liquid: "#f1efe2", fill: -146,
    behind: cap(29, -180, -168, STEEL, 1) + cap(32, -254, -178, paint("#9a9bb0"), 6), front: print(-116, [36], "#5b5c68", 5) + print(-103, [22], "#5b5c68", 3.5) + print(-58, [24], "#5b5c68", 3),
  })),

  "calvin-klein-escape-edp": known(() => ({
    // An amber column under a steel cap of the same width.
    body: box(38, -178, 0, 5), half: 38, top: -178, inner: box(29, -178, -16, 5), glass: "#f6e6c4", opacity: 0.9, liquid: "#eeac3e", fill: -164,
    behind: cap(35, -254, -182, STEEL, 7) + cap(37, -186, -176, STEEL, 1), front: line("M0 -174V-26", "#c9822a", 2, 0.6) + print(-46, [14, 9], INK, 3, 4), shine: "M-22 -152V-84",
  })),
  // Slim square glass; the stopper is a steel keystone with a small hole.
  "calvin-klein-eternity-edp": known(() => slab({
    half: 51, top: -188, glass: "#eef1e4", juice: "#e8ecab", round: 6, wall: 9, foot: 14, opacity: 0.88,
    behind: cap(24, -204, -184, STEEL, 2) + cap(15, -220, -200, STEEL, 1) + solid(polygon([[-34, -256, 3], [34, -256, 3], [32, -236, 3], [16, -218, 4], [-16, -218, 4], [-32, -236, 3]]), STEEL, 34) + shape(oval(0, -241, 6, 5), STEEL.shade),
    front: print(-160, [36], INK, 8) + line("M0 -140V-24", "#b9bf80", 1.8) + print(-36, [18, 12], INK, 3, 4),
  })),

  "rabanne-pour-homme-edt": known(() => slab({
    // Broad-shouldered green glass with a dark square cap and a square outline.
    half: 72, top: -174, glass: "#1f7a36", round: 9,
    behind: cap(20, -190, -168, BLACK, 1) + cap(33, -240, -186, paint("#1c3a26"), 5), front: shape("M-72 0V-174H-6L-52 0Z", "#7fd06a", 0.35) + line(box(37, -140, -66, 5), "#bfe6b0", 2.5) + line(box(22, -125, -81, 5), "#bfe6b0", 4) + print(-46, [42, 27], PAPER, 4, 5),
  })),
  // A tall violet capsule with a silver strip.
  "rabanne-ultraviolet-man-edt": known(() => ({
    body: mirrored([[42, -200, 6], [42, 0, 15]]), half: 42, top: -200, glass: "#3c2a96",
    behind: solid(mirrored([[36, -258, 9], [42, -240, 6], [42, -204, 0]]), STEEL, 42) + rect(-42, -206, 84, 6, "#251a63") + shape(oval(0, -232, 6, 6), STEEL.shade),
    front: ribs(42, -200, 0, 7, "#7b6be0", 0.55) + shape(box(13, -182, -24, 6), "#251a63") + upright(0, -170, -36, 6, "#a99cf2"), shine: "M-31 -176V-84",
  })),
  // A cut golden gem hung with a heavy ring.
  "rabanne-million-gold-edp": known(() => ({
    body: mirrored([[24, -184, 2], [32, -164, 3], [80, -104, 4], [44, 0, 5]]), half: 80, top: -184, glass: "#dba53a",
    behind: cap(26, -256, -180, GOLD, 3) + rect(-26, -206, 52, 3, GOLD.shade),
    front: pair([[24, -184], [32, -164], [80, -104], [36, -100]], "#ffe9ac", "#b0761c") + pair([[80, -104], [44, 0], [36, -100]], "#f1c763", "#8a5410") + pair([[36, -100], [44, 0], [0, 0], [0, -40]], "#d99e35", "#a86c18") + pair([[24, -184], [36, -100], [0, -40], [0, -184]], "#f6d480", "#c98d2a") + line("M-24 -184L-36 -100L0 -40L36 -100L24 -184M-80 -104L-36 -100L-44 0M80 -104L36 -100L44 0", "#fff3cf", 1.8, 0.8)
      + line("M0 -184V-128", GOLD.shade, 9) + line("M0 -184V-128", GOLD.lit, 4),
    over: line(box(17, -136, -62, 17), "#6b430c", 13) + line(box(17, -136, -62, 17), "#eebb4e", 8.5) + line("M-19 -116V-84", "#fff3cf", 2.5), shine: false,
  })),

  "prada-amber-pour-homme-edt": known(() => slab({
    // A silver third on top, pale lilac below, and a small cap.
    half: 68, top: -190, glass: "#e9ebf3", juice: "#cfcee9", round: 3, wall: 9, foot: 16, fill: -124, opacity: 0.93,
    behind: cap(16, -232, -186, STEEL, 3), front: rect(-68, -190, 136, 64, "#c9ccd3") + shape("M10 -190H68V-126H-14Z", "#969bab", 0.55) + line("M-68 -126H68", "#7d8295", 2) + print(-172, [44, 38], "#6f7485", 2, 4) + print(-36, [28], PAPER, 8, 5, 18),
  })),
  "prada-prada-edp": known(() => slab({
    // Low, wide glass with its cap standing to the left.
    half: 92, top: -108, glass: "#f0efe4", juice: "#e6cf6e", round: 3, wall: 10, foot: 16, fill: -80, opacity: 0.9,
    behind: solid(polygon([[-52, -180, 3], [-14, -180, 3], [-14, -104, 1], [-52, -104, 1]]), STEEL, 19, -33) + rect(-56, -112, 46, 5, STEEL.shade), front: rect(-92, -98, 184, 3, "#ffffff", 0.8) + print(-46, [40], INK, 9, 5, -30), shine: "M74 -78V-34",
  })),
  "prada-infusion-diris-edp": known(() => infusion(paint("#a9d0a4"), "#e6f0cf")),
  "prada-infusion-dhomme-edt": guess("The Infusion bottle is confirmed; this version's cap and juice are from memory.", () => infusion(BLACK, "#eef0dc")),
  "prada-infusion-de-vanille-edp": guess("The Infusion bottle is confirmed; this version's cap and juice are from memory.", () => infusion(paint("#e9d9ac"), "#f4e4b8")),
  // Green glass with a sunken triangle and a big black cap.
  "prada-paradigme-edp": known(() => ({
    body: mirrored([[60, -176, 9], [68, -164, 6], [68, 0, 7]]), half: 68, top: -176, glass: "#3f9a3a",
    behind: cap(21, -192, -170, STEEL, 1) + cap(46, -246, -190, BLACK, 5),
    front: rect(-68, -70, 136, 70, "#1f5a26", 0.5) + facet([[-58, -166], [58, -166], [0, -92]], "#6cc255") + facet([[8, -166], [58, -166], [0, -92]], "#4aa53f") + line("M-58 -166L0 -92L58 -166Z", "#c4efae", 2.5) + print(-154, [31], "#17301a", 7) + print(-140, [13], "#17301a", 3) + shape(polygon([[-7, -130, 2], [7, -130, 2], [5, -116, 3], [0, -110, 2], [-5, -116, 3]]), "#17301a"),
    shine: "M-55 -128V-74",
  })),

  // Peach glass cut into six sides, a black cap and a flat bow.
  "gucci-flora-by-gucci-edt": known(() => ({
    body: mirrored([[42, -140, 4], [84, -108, 5], [84, -30, 5], [64, 0, 5]]), half: 84, top: -140, glass: "#fbe6da", opacity: 0.92, inner: mirrored([[38, -128, 3], [70, -102, 4], [70, -36, 4], [54, -20, 4]]), liquid: "#f7c3a2", fill: -110,
    behind: cap(31, -156, -134, BLACK, 2) + cap(35, -216, -160, BLACK, 3),
    front: line("M-38 -140V0M38 -140V0", "#ffffff", 2.5, 0.8) + print(-88, [27], INK, 8) + print(-72, [20, 13], INK, 4, 5),
    over: facet([[0, -153], [-50, -170], [-44, -153], [-52, -138]], BLACK.base) + facet([[0, -153], [50, -170], [44, -153], [52, -138]], BLACK.shade) + rect(-9, -162, 18, 17, BLACK.lit) + rect(-7, -160, 14, 13, BLACK.base), shine: "M-63 -90V-54",
  })),
  // Lilac lacquer, a gold cap and a tall arched label full of flowers.
  "gucci-flora-gorgeous-magnolia-edp": known(() => ({
    body: mirrored([[20, -190, 2], [21, -178, 6], [50, -152, 8], [54, 0, 6]]), half: 54, top: -190, glass: "#a99ddb",
    behind: cap(19, -258, -186, GOLD, 3) + ribs(19, -254, -190, 5, GOLD.shade, 0.4),
    front: shape("M-36 -12V-128Q-34 -152 0 -154Q34 -152 36 -128V-12Z", INK) + shape("M-32 -16V-126Q-30 -147 0 -149Q30 -147 32 -126V-16Z", "#f6efd9") + line("M0 -18C-4 -50 6 -70 0 -102M0 -44C-12 -54 -18 -66 -18 -80M0 -36C12 -46 20 -54 20 -72", "#4f8f5c", 2.5)
      + [[-18, -84], [19, -76], [0, -102], [-20, -46], [20, -40]].map(([x, y]) => shape(polygon([[x - 9, y - 6, 3], [x, y - 11, 3], [x + 9, y - 6, 3], [x + 6, y + 7, 3], [x - 6, y + 7, 3]]), "#d9475f") + shape(circle(x, y, 2.5), "#f8d77a")).join("") + print(-134, [18], INK, 5) + print(-124, [11], INK, 3),
    shine: "M-44 -130V-92",
  })),

  // A slim glass panel that widens downwards, with a waisted steel cap.
  "lancome-miracle-edp": known(() => ({
    body: mirrored([[54, -174, 5], [58, -90, 40], [50, 0, 5]]), half: 57, top: -174, inner: mirrored([[45, -164, 4], [48, -90, 34], [41, -14, 4]]), glass: "#fbe9ea", opacity: 0.9, liquid: "#f9c9cd", fill: -152,
    behind: cap(19, -188, -170, STEEL, 2) + solid(mirrored([[22, -250, 3], [15, -212, 14], [20, -188, 3]]), STEEL, 21), front: print(-142, [30], "#a86a76", 5) + print(-34, [18], "#a86a76", 3),
  })),
  "lancome-magie-noire-edt": known(() => slab({
    half: 58, top: -176, glass: "#f0c878", juice: "#e29a26", round: 6, opacity: 0.94,
    behind: cap(20, -190, -172, GOLD, 1) + solid(mirrored([[31, -248, 4], [27, -188, 2]]), paint("#e3c98e"), 30), front: print(-112, [36, 32], "#8f5a12", 9, 7) + print(-36, [20], "#8f5a12", 3),
  })),
  // Amber glass that swells to one belly, with a flat gold cap like an upturned roof.
  "lancome-poeme-edp": known(() => ({
    body: mirrored([[46, -160, 7], [72, -128, 34], [48, 0, 6]]), half: 66, top: -160, inner: mirrored([[38, -148, 5], [58, -122, 28], [38, -16, 4]]), glass: "#f3c455", opacity: 0.94, liquid: "#eba51f", fill: -134,
    behind: cap(16, -194, -156, BLACK, 1) + cap(22, -170, -156, GOLD, 1) + solid(mirrored([[45, -226, 2], [22, -190, 2]]), GOLD, 40) + facet([[-45, -226], [45, -226], [39, -217], [-39, -217]], GOLD.lit),
    front: pair([[46, -160], [72, -128], [48, 0], [36, 0], [50, -122]], "#ffe49a", "#b9750f", 0.6) + print(-98, [30], "#8a5208", 7) + print(-30, [18], "#8a5208", 3), shine: false,
  })),

  // Clear glass with a mirrored band along the top.
  "montblanc-individuel-edt": known(() => slab({
    half: 64, top: -188, glass: "#eef1f5", juice: "#e6ebf1", round: 4, wall: 7, foot: 12, fill: -150, opacity: 0.9,
    behind: cap(20, -204, -184, STEEL, 2) + solid(box(24, -234, -200, 13, 3), BLACK, 24) + shape(oval(-2, -229, 8, 3), PAPER), front: solid(box(64, -188, -152, 4, 0), STEEL, 64) + rect(-64, -154, 128, 2.5, STEEL.shade) + print(-138, [18, 18], INK, 6, 3, -34) + print(-26, [18], "#8a8f9c", 3, 4, 32),
    shine: false,
  })),
  // Black lacquer grooved like a flower stem, closed by a dome.
  "montblanc-emblem-edt": known(() => ({
    body: "M-46 0V-176Q-46 -226 0 -238Q46 -226 46 -176V0Q36 -7 24 0Q12 -8 0 0Q-12 -8 -24 0Q-36 -7 -46 0Z", half: 46, top: -238, glass: "#1b191f",
    front: shape("M-24 0V-180Q-20 -214 0 -238Q20 -214 24 -180V0Z", "#38353f") + shape("M4 0V-180Q8 -214 0 -238Q20 -214 24 -180V0Z", "#0f0d12") + line("M-25 0V-180M25 0V-180", "#7b7885", 2) + line("M-46 -168H46", "#0b090d", 4) + line("M-46 -165H46", "#6b6875", 1.5), shine: "M-35 -146V-54",
  })),
  // Milky glass with cut lower corners under a white cap.
  "montblanc-signature-edp": known(() => ({
    body: mirrored([[24, -156, 3], [40, -148, 8], [82, -94, 26], [84, -34, 10], [66, 0, 7]]), half: 82, top: -156, glass: "#f3eef0", opacity: 0.95, inner: mirrored([[24, -142, 4], [66, -92, 22], [68, -38, 8], [56, -18, 4]]), liquid: "#ece1e6", fill: -116,
    behind: cap(24, -168, -150, GOLD, 1) + cap(33, -214, -166, IVORY, 6) + print(-193, [18], "#a9a2a6", 3), front: print(-74, [30], GOLD.shade, 3), shine: "M-64 -78V-46",
  })),
  "montblanc-starwalker-edt": guess("Bottle shape seen on the Extreme version; the lighter grey is from memory.", () => starwalker("#8d929c", "#aeb3bb")),

  // Sea-blue glass shaped like a splash, narrow at the neck, with a clear blue cap.
  "davidoff-cool-water-woman-edt": known(() => ({
    body: mirrored([[20, -186, 4], [22, -160, 16], [52, -92, 40], [52, -20, 22], [46, 0, 8]]), half: 50, top: -186, inner: mirrored([[13, -172, 4], [16, -150, 14], [40, -88, 32], [40, -26, 14]]), glass: "#b5e4f6", opacity: 0.94, liquid: "#5fbce4", fill: -146,
    behind: cap(21, -200, -182, STEEL, 2) + solid(mirrored([[18, -250, 7], [24, -238, 6], [22, -200, 4]]), paint("#5aa9dc"), 23) + rect(-23, -226, 46, 3, "#cdeefb"),
    front: shape("M-46 0Q-24 -58 -18 0ZM-10 0Q0 -66 10 0ZM18 0Q24 -58 46 0Z", "#e9f8fe", 0.75) + print(-94, [23, 27], "#23679a", 5, 6), shine: "M-30 -98V-70",
  })),
  // Red glass with a waistline and a tall black cap.
  "davidoff-hot-water-edt": known(() => slab({
    half: 52, top: -196, glass: "#7d1219", juice: "#a8161e", round: 7, wall: 8, foot: 14, fill: -196, opacity: 1,
    behind: cap(21, -206, -190, BLACK, 1) + cap(25, -258, -204, BLACK, 5), front: rect(-52, -150, 104, 3, "#e8686a", 0.7) + rect(-52, -64, 104, 3, "#e8686a", 0.8) + rect(-52, -61, 104, 61, "#5a0c12", 0.45) + print(-134, [27], "#f0b4a8", 3) + print(-114, [30], "#1d0a0e", 17) + print(-90, [21], "#1d0a0e", 5),
  })),
  // Dark flask with square shoulders and a cream cap.
  "davidoff-zino-edt": known(() => slab({
    half: 76, top: -168, glass: "#251a17", round: 22,
    behind: cap(26, -180, -164, GOLD, 1) + solid(box(37, -248, -178, 12, 3), paint("#e3c58a"), 37), front: line(box(66, -158, -10, 16), "#6b4a34", 2, 0.8) + shape("M-66 -20V-140Q-64 -158 -48 -158H-4L-38 -10Z", "#6b4a34", 0.3) + print(-140, [27], "#d9bf8e", 3) + line("M-20 -44Q-6 -58 2 -46T24 -50", GOLD.base, 4) + print(-32, [26], GOLD.base, 5),
  })),

  "nautica-voyage-edt": known(() => voyage("#c9def2", "#8fb8e6", "#eef5fc")),
  "nautica-voyage-n-83-edt": known(() => voyage("#c2daf2", "#7fb0e4", "#e6f0fb")),
  "nautica-midnight-voyage-edt": guess("Shares the Voyage bottle; the midnight tint and dark cap are from memory.", () => voyage("#2c4468", "#14233f", "#c9d8ea", paint("#4a5060"))),
  // Blue glass with one straight side and one that bellies like a sail.
  "nautica-blue-edt": known(() => ({
    body: "M-72 -4V-160Q-72 -166 -66 -166H-8Q74 -150 78 -8Q78 0 70 0H-66Q-72 0 -72 -4Z", half: 75, top: -166, glass: "#8cc8f4", opacity: 0.94, inner: "M-61 -18V-154H-10Q60 -140 65 -18Z", liquid: "#3f98e2", fill: -148,
    behind: solid(polygon([[-60, -190, 1], [-20, -190, 1], [-20, -162, 1], [-60, -162, 1]]), STEEL, 20, -40) + solid(oval(-40, -207, 27, 20), STEEL, 27, -40) + rect(-62, -192, 44, 3, STEEL.shade),
    front: shape("M-40 -26V-136Q-6 -92 -10 -26Z", "#d3ecfd", 0.4) + line("M-46 -140Q-54 -80 -46 -24", "#d3ecfd", 3) + print(-44, [23], PAPER, 5, 5, 26), shine: "M-54 -128V-82",
  })),

  "michael-kors-gorgeous-edp": known(() => slab({
    half: 58, top: -184, glass: "#fbe9de", juice: "#f6cdb8", round: 5, opacity: 0.9,
    behind: cap(22, -196, -180, GOLD, 1) + cap(39, -258, -194, BLACK, 4), front: print(-82, [30], INK, 3.5) + line("M-36 -52C-20 -76 -22 -42 -8 -58S8 -44 18 -58S32 -52 38 -68", INK, 3.5) + rect(-58, -15, 116, 2.5, "#ffffff", 0.8),
  })),
  // Clear glass in a brushed steel sleeve that is wider than tall.
  "michael-kors-michael-kors-edp": known(() => slab({
    half: 78, top: -150, glass: "#f3ece4", juice: "#f6dcb8", round: 3, wall: 12, foot: 18, fill: -148, opacity: 0.9,
    behind: solid(box(78, -218, -150, 3, 0), STEEL, 78) + shape(circle(0, -190, 4), STEEL.shade), front: rect(-78, -150, 12, 150, "#c9c2c2", 0.6) + rect(66, -150, 12, 150, "#a39a9c", 0.6) + print(-116, [41], "#7b7072", 4) + print(-104, [23], "#7b7072", 2.5),
  })),
  "michael-kors-wonderlust-edp": known(() => slab({
    // Round-shouldered glass and a wide pale gold cap on a gold collar.
    half: 66, top: -160, glass: "#f8e4d0", juice: "#f3c49e", round: 20, opacity: 0.92,
    behind: cap(42, -182, -154, GOLD, 2) + cap(48, -226, -180, paint("#e8cfa0"), 6) + rect(-48, -188, 96, 3, GOLD.shade), front: print(-112, [43], "#8f5a2a", 5) + print(-98, [34], "#8f5a2a", 4) + rect(-66, -16, 132, 3, "#ffffff", 0.7),
  })),
  "michael-kors-sexy-amber-edp": guess("The tall glass and riveted gold cap are shared by the line; the amber tint is from memory.", () => slab({
    half: 48, top: -176, glass: "#f4d48c", juice: "#e2a03c", round: 3, opacity: 0.94,
    behind: cap(50, -254, -178, paint("#cdb163"), 3) + [[-42, -246], [42, -246], [-42, -186], [42, -186]].map(([x, y]) => shape(circle(x, y, 3), "#7a5f1e")).join("") + print(-222, [27, 14], "#7a5f1e", 4, 5), front: upright(30, -150, -20, 9, "#fff3d2") + upright(17, -92, -20, 3.5, "#fff3d2"),
  })),

  // Twisted panes of yellow glass and a black cap leaning to one side.
  "estee-lauder-knowing-edp": known(() => ({
    body: mirrored([[52, -164, 14], [60, -110, 26], [56, 0, 8]]), half: 58, top: -164, glass: "#e9d23e", opacity: 0.97,
    behind: cap(27, -176, -160, GOLD, 1) + solid(polygon([[-38, -238, 8], [32, -248, 14], [42, -206, 10], [36, -174, 3], [-34, -174, 3], [-42, -204, 10]]), BLACK, 40),
    front: facet([[-58, -164], [-22, -164], [-36, -80], [-14, 0], [-60, 0]], "#fbf09a") + facet([[-22, -164], [18, -164], [30, -84], [8, 0], [-14, 0], [-36, -80]], "#e6c51f") + facet([[18, -164], [60, -164], [60, 0], [8, 0], [30, -84]], "#a8890f") + line("M-22 -164L-36 -80L-14 0M18 -164L30 -84L8 0", "#fffbd2", 3), shine: "M-46 -138V-98",
  })),
  // Fluted clear glass with a cap that is half gold and half frosted.
  "estee-lauder-white-linen-edp": known(() => ({
    body: mirrored([[38, -156, 4], [38, 0, 8]]), half: 38, top: -156, inner: box(30, -148, -14, 4), glass: "#f3efd9", opacity: 0.9, liquid: "#efe3a2", fill: -148,
    behind: cap(35, -250, -154, paint("#e6d9a8"), 6) + ribs(35, -244, -164, 7, GOLD.shade, 0.4) + rect(-35, -166, 70, 5, GOLD.base), front: ribs(38, -156, 0, 6, "#fffdf0", 0.8) + print(-44, [18, 12], "#8f7a3a", 3, 4), shine: false,
  })),

  "lacoste-essential-edt": known(() => slab({
    // Low clear glass with a raised outline and a brushed cap.
    half: 80, top: -146, glass: "#eef2ea", juice: "#e6eddb", round: 9, wall: 10, opacity: 0.9,
    behind: cap(28, -158, -142, STEEL, 1) + cap(33, -212, -156, paint("#a9aaa6"), 3), front: place(line(oval(0, 0, 38, 12), "#aab5a4", 3), -4, -90, -12) + print(-44, [32], "#3f6b48", 6) + print(-31, [16], "#6b7568", 3),
  })),
  // A slim waisted flask that goes from clear to hot pink.
  "lacoste-touch-of-pink-edt": known(() => ({
    body: mirrored([[40, -190, 10], [34, -110, 60], [42, 0, 10]]), half: 41, top: -190, glass: "#fbe3ee",
    behind: cap(32, -206, -186, STEEL, 2) + solid(mirrored([[27, -254, 5], [31, -204, 2]]), STEEL, 30) + rect(-12, -254, 24, 30, "#e23b8c"),
    front: [[-120, "#f8bdd8"], [-88, "#f28abb"], [-58, "#ea4f99"], [-28, "#d81f7c"]].map(([y, color]) => shape(`M-60 0V${y}Q0 ${+y + 16} 60 ${y}V0Z`, String(color))).join("") + print(-146, [23], "#c23c7e", 4), shine: "M-28 -164V-116",
  })),
  // A pale champagne pillar, cap and bottle in one line.
  "lacoste-pour-femme-edp": known(() => slab({
    half: 36, top: -176, glass: "#f0e2c0", juice: "#ecd6a4", round: 3, wall: 6, foot: 10, opacity: 0.96,
    behind: cap(36, -256, -180, paint("#ead9b2"), 4) + cap(33, -184, -174, GOLD, 0), front: upright(0, -150, -30, 9, "#b89a5e", 0.8) + line("M-20 -158H20V-20H-20Z", "#fff6df", 2),
  })),
  "lacoste-lhomme-edt": known(() => slab({
    // Peach juice behind a clear frame, with a dark plum cap.
    half: 66, top: -182, glass: "#e4e6ea", juice: "#f3c69c", round: 5, wall: 15, foot: 22, fill: -174, opacity: 0.94,
    behind: cap(24, -196, -178, STEEL, 1) + cap(32, -244, -194, paint("#322a4a"), 4), front: line("M-52 -173V-21H52V-173Z", "#7d8088", 2.5) + place(shape(oval(0, 0, 25, 8), "#6b7078"), 0, -128, -14) + print(-82, [31, 34], INK, 6, 6),
    shine: "M-59 -150V-80",
  })),

  "guerlain-habit-rouge-edt": known(() => slab({
    // Tall square glass, red cap and a red square label.
    half: 56, top: -194, glass: "#f0f0e2", juice: "#efe6a6", round: 4, opacity: 0.88,
    behind: cap(21, -208, -190, GOLD, 1) + solid(mirrored([[26, -258, 5], [29, -206, 2]]), paint("#8e1626"), 29), front: rect(-30, -120, 60, 66, "#b3182d") + line("M-26 -116H26V-58H-26Z", "#f2b9a9", 1) + print(-104, [18, 22], PAPER, 6, 5) + print(-74, [14], PAPER, 3),
  })),
  // The house's scrolled bottle with a red seal inside a white ring.
  "guerlain-samsara-edt": known(() => {
    const flask = iconsB["guerlain-lheure-bleue-edp"].draw();
    return { ...flask, front: (flask.front ?? "").replaceAll("#3f62ad", "#e6b25c").replaceAll("#22356e", "#e6b25c") + shape(circle(0, -68, 33), PAPER) + shape(circle(0, -68, 20), "#a8142c") + print(-71, [13], PAPER, 4)
      + [-150, -120, -90, -60, -30, 30, 60, 90, 120, 150].map((turn) => place(rect(-2, -29, 4, 6, INK), 0, -68, turn)).join("") };
  }),
};
