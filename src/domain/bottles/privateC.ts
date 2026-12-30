import {
  BLACK, box, circle, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { vuitton } from "./nicheA";

/** Scents of one private line share a bottle. None was compared with a picture, so each line says what is a guess. */
const family = <Facts>(house: string, note: string, draw: (facts: Facts) => Portrait, scents: Record<string, Facts>): Drawings =>
  Object.fromEntries(Object.entries(scents).map(([scent, facts]) => [`${house}-${scent}`, { sure: false, note, draw: () => draw(facts) }]));

const both = (piece: string) => piece + `<g transform="scale(-1 1)">${piece}</g>`;
const isDark = (color: string) => [1, 3, 5].reduce((sum, at, i) => sum + parseInt(color.slice(at, at + 2), 16) * [0.3, 0.59, 0.11][i], 0) < 145;

// ---------------------------------------------------------------- Hermès Hermessence: the lantern under a leather cap

interface Lantern { leather: string; juice: string; lacquer?: string }

function hermessence({ leather, juice, lacquer }: Lantern): Portrait {
  const hide = paint(leather);
  const thread = isDark(leather) ? "#f3e6d0" : mix(leather, INK, 0.6);
  // Saddle stitches run up the front of the cap.
  const stitches = Array.from({ length: 6 }, (_, i) => rect(-1.2, -244 + i * 8, 2.4, 5, thread)).join("");
  return {
    body: mirrored([[30, -184, 8], [52, -170, 16], [52, 0, 9]]), half: 52, top: -184, glass: lacquer ?? "#ffffff",
    ...(lacquer ? {} : { inner: mirrored([[25, -174, 6], [42, -163, 11], [42, -19, 6]]), liquid: juice, fill: -152 }),
    behind: solid(box(16, -198, -180, 1), STEEL, 16),
    front: rect(-52, -9, 104, 2, INK, 0.12) + print(-92, [27], lacquer && isDark(lacquer) ? PAPER : INK, 5) + print(-78, [18, 12], lacquer && isDark(lacquer) ? PAPER : INK, 3.5, 4),
    over: solid(box(28, -250, -192, 5, 3), hide, 28) + stitches + rect(-28, -196, 56, 4, STEEL.base) + rect(11, -196, 17, 4, STEEL.shade) + solid(box(9, -255, -249, 2, 0), STEEL, 9),
    shine: "M-37 -140V-98",
  };
}

/** The two oils of the line come in a small bottle. */
const hermesOil = ({ leather, juice }: Lantern): Portrait => ({
  body: mirrored([[22, -118, 7], [40, -106, 13], [40, 0, 8]]), half: 40, top: -118, glass: "#ffffff", inner: mirrored([[18, -109, 5], [31, -100, 9], [31, -17, 5]]), liquid: juice, fill: -92,
  behind: solid(box(12, -130, -114, 1), STEEL, 12), front: print(-62, [20], INK, 4.5) + print(-50, [13], INK, 3),
  over: solid(box(20, -178, -126, 5, 3), paint(leather), 20) + Array.from({ length: 5 }, (_, i) => rect(-1, -171 + i * 8, 2, 5, "#f3e6d0")).join("") + rect(-20, -129, 40, 3.5, STEEL.base),
  shine: "M-27 -84V-52",
});

// ---------------------------------------------------------------- Cartier

/** Les Heures: a heavy block of clear glass. The upright marks count the hour. */
function hours([hour, juice]: readonly [hour: number, juice: string]): Portrait {
  const gilt = isDark(juice) ? GOLD.lit : mix(GOLD.shade, INK, 0.4);
  const marks = Array.from({ length: hour }, (_, i) => rect((i - (hour - 1) / 2) * 5 - 1.2, -122, 2.4, 20, gilt)).join("");
  return {
    body: box(56, -178, 0, 5, 4), half: 56, top: -178, glass: "#fbfcfd", inner: box(44, -167, -28, 3), liquid: juice, fill: -150,
    behind: solid(box(17, -190, -174, 1), GOLD, 17),
    front: rect(-34, -127, 68, 1.5, gilt) + marks + rect(-34, -98, 68, 1.5, gilt) + print(-86, [25, 15], isDark(juice) ? PAPER : INK, 3.5, 5) + rect(-56, -14, 112, 2, "#c9d3de"),
    over: solid(box(29, -242, -186, 3, 2), GOLD, 29) + ribs(29, -238, -194, 9, GOLD.shade, 0.45) + rect(-29, -194, 58, 3, GOLD.lit),
    shine: "M-50 -160V-100",
  };
}

/** Les Heures Voyageuses: the same block, veiled in color and gold for the oud line. */
function voyageuse([veil, juice]: readonly [veil: string, juice: string]): Portrait {
  const tile = (x: number, y: number) => line(polygon([[x, y - 13, 0], [x + 11, y, 0], [x, y + 13, 0], [x - 11, y, 0]]), GOLD.base, 1.5, 0.8);
  const row = (y: number, shift: number) => [-55, -33, -11, 11, 33, 55].map((x) => tile(x + shift, y)).join("");
  return {
    body: box(56, -178, 0, 5, 4), half: 56, top: -178, glass: mix(veil, "#ffffff", 0.15), opacity: 0.96, inner: box(45, -167, -28, 3), liquid: juice, fill: -160,
    behind: solid(box(17, -190, -174, 1), GOLD, 17),
    front: rect(-56, -178, 112, 46, veil, 0.75) + row(-165, 0) + row(-152, 11) + row(-139, 0) + rect(-56, -128, 112, 3, GOLD.base)
      + shape(box(31, -96, -54, 2), "#fbf3e0") + print(-84, [21, 14], INK, 4, 6) + rect(-56, -14, 112, 2, GOLD.base),
    over: solid(box(29, -242, -186, 3, 2), GOLD, 29) + rect(-29, -232, 58, 2, GOLD.shade) + rect(-29, -198, 58, 2, GOLD.shade),
    shine: "M-50 -118V-70",
  };
}

/** Les Rivières: light pastel glass with a line of water running through it. */
const riviere = ([glass, juice]: readonly [glass: string, juice: string]): Portrait => ({
  body: mirrored([[22, -196, 4], [30, -186, 10], [50, -170, 26], [50, 0, 18]]), half: 50, top: -196, glass, inner: mirrored([[16, -186, 3], [24, -178, 8], [42, -163, 20], [42, -14, 13]]), liquid: juice, fill: -158,
  behind: solid(box(16, -206, -190, 1), STEEL, 16),
  front: line("M-50 -58C-30 -70 -18 -44 2 -56S34 -68 52 -52", "#ffffff", 5, 0.75) + line("M-50 -42C-28 -54 -14 -30 6 -42S36 -52 52 -38", "#ffffff", 3, 0.6) + print(-112, [27, 17], INK, 4.5, 6),
  over: solid(box(23, -250, -202, 8, 3), STEEL, 23) + rect(-23, -208, 46, 2, STEEL.shade), shine: "M-35 -146V-102",
});

// ---------------------------------------------------------------- Bvlgari Le Gemme: colored glass, twists of gold, a stone on top

interface Gem { glass: string; stone: string; gold?: Material; strong?: boolean }

function gemme({ glass, stone, gold = GOLD, strong }: Gem): Portrait {
  const jewel = paint(stone);
  return {
    body: "M-17 -196H17C18 -180 30 -174 43 -158C62 -134 60 -96 47 -62C39 -42 33 -28 35 0H-35C-33 -28 -39 -42 -47 -62C-60 -96 -62 -134 -43 -158C-30 -174 -18 -180 -17 -196Z",
    half: 57, top: -196, glass, opacity: 0.97,
    behind: solid(box(15, -208, -190, 1), gold, 15),
    front: rect(-60, -10, 120, 10, gold.base) + rect(-60, -10, 120, 2, gold.lit) + shape(oval(-8, -112, 20, 52), mix(glass, "#ffffff", 0.35), 0.35)
      + print(-116, [28], isDark(glass) ? "#f7e2ad" : INK, 5) + print(-102, [18, strong ? 24 : 12], isDark(glass) ? "#f7e2ad" : INK, 3.5, strong ? 7 : 4),
    // Gold runs down both sides and curls away from the glass, like the handles of an amphora.
    over: both(line("M14 -190C28 -188 50 -176 61 -148C70 -122 64 -90 50 -58C42 -38 38 -22 40 -3", gold.shade, 6) + line("M13 -191C27 -189 49 -177 60 -149C69 -123 63 -91 49 -59C41 -39 37 -23 39 -4", gold.base, 3.5))
      + solid(box(22, -214, -202, 3), gold, 22) + solid("M-21 -214C-24 -240 -12 -254 0 -254S24 -240 21 -214Z", jewel, 22) + rect(-22, -217, 44, 3, gold.lit),
    shine: "M-41 -138V-100",
  };
}

// ---------------------------------------------------------------- Van Cleef & Arpels Collection Extraordinaire: slender, heavy, black on top

function extraordinaire([juice, mark = GOLD.base, dark]: readonly [juice: string, mark?: string, dark?: boolean]): Portrait {
  return {
    body: mirrored([[37, -196, 9], [40, -120, 90], [37, 0, 5]]), half: 39, top: -196, glass: dark ? mix(juice, INK, 0.55) : "#ffffff", opacity: dark ? 0.95 : undefined,
    inner: mirrored([[29, -185, 6], [31, -120, 80], [29, -30, 5]]), liquid: juice, fill: -170,
    behind: solid(box(14, -206, -192, 1), GOLD, 14),
    front: print(-116, [20], isDark(juice) ? "#f7e2ad" : INK, 4.5) + print(-103, [14, 9], isDark(juice) ? "#f7e2ad" : INK, 3, 4) + shape(circle(0, -15, 6), mark) + shape(circle(0, -15, 3), mix(mark, "#ffffff", 0.5)),
    over: solid(box(26, -258, -202, 3, 2), BLACK, 26) + rect(-26, -206, 52, 3, GOLD.base) + rect(10, -206, 16, 3, GOLD.shade), shine: "M-25 -160V-108",
  };
}

// ---------------------------------------------------------------- Louis Vuitton

/** Les Extraits: the round-shouldered flacon under a crumpled flower of polished aluminium. */
const petals = shape("M-19 -205C-46 -204 -58 -222 -45 -236C-54 -250 -30 -262 -16 -254C-4 -268 20 -266 25 -253C46 -258 57 -240 43 -230C56 -214 36 -202 19 -205Z", STEEL.base)
  + shape("M4 -206C10 -224 8 -240 25 -253C46 -258 57 -240 43 -230C56 -214 36 -202 19 -205Z", STEEL.shade, 0.75)
  + shape("M-45 -236C-54 -250 -30 -262 -16 -254C-24 -242 -30 -238 -45 -236Z", "#ffffff", 0.95) + shape("M-14 -207C-26 -222 -14 -236 -2 -250C2 -232 -4 -220 -2 -206Z", STEEL.lit)
  + line("M-45 -236C-28 -234 -20 -222 -17 -206M43 -230C26 -230 16 -220 13 -206M-16 -254C-8 -246 2 -246 25 -253", STEEL.shade, 2);

function extrait(juice: string): Portrait {
  const drawn = vuitton({ glass: "#ffffff", liquid: juice }, isDark(juice) ? PAPER : INK);
  return { ...drawn, body: mirrored([[22, -190, 3], [27, -181, 8], [64, -170, 40], [64, 0, 28]]), half: 64, inner: mirrored([[16, -181, 3], [20, -172, 7], [54, -160, 32], [54, -20, 24]]),
    behind: solid(box(19, -208, -184, 1), STEEL, 19), over: petals, shine: "M-47 -136V-92" };
}

// ---------------------------------------------------------------- Celine: fluted sides and a faceted black cap

function celine(juice: string): Portrait {
  const flutes = [45, 51, 57].map((x) => rect(x, -170, 3, 170, "#8d97a8", 0.55) + rect(x + 3, -170, 2, 170, "#ffffff", 0.9)).join("");
  return {
    body: box(62, -170, 0, 3, 3), half: 62, top: -170, glass: "#fbfcfd", inner: box(43, -160, -22, 2), liquid: juice, fill: -144,
    behind: solid(box(18, -184, -166, 1), BLACK, 18),
    front: both(flutes) + print(-98, [29], INK, 6) + print(-82, [19, 12], INK, 3.5, 4),
    over: shape(polygon([[-32, -240, 1], [-24, -250, 1], [24, -250, 1], [32, -240, 1], [32, -178, 1], [-32, -178, 1]]), BLACK.base)
      + shape(polygon([[-32, -240, 0], [-24, -250, 0], [24, -250, 0], [32, -240, 0], [20, -234, 0], [-20, -234, 0]]), BLACK.lit) + shape(polygon([[20, -234, 0], [32, -240, 0], [32, -178, 0], [20, -178, 0]]), BLACK.shade)
      + rect(-32, -240, 6, 62, BLACK.lit, 0.5) + line(oval(0, -206, 10, 8), "#d9c48c", 2),
    shine: "M-39 -150V-112",
  };
}

// ---------------------------------------------------------------- Gucci The Alchemist's Garden: apothecary bottles with gilt pictures

const STAR = polygon([[0, -13, 0], [3, -4, 0], [12, 0, 0], [3, 4, 0], [0, 13, 0], [-3, 4, 0], [-12, 0, 0], [-3, -4, 0]]);
const PICTURES = {
  snake: line("M-16 10C-22 -2 -4 -6 2 0S20 4 15 -8S-2 -10 -5 -15", GOLD.base, 4) + shape(oval(-6, -16, 5, 3.5), GOLD.base),
  flower: Array.from({ length: 6 }, (_, i) => place(shape(oval(0, -9, 4.5, 7), GOLD.base), 0, 0, i * 60)).join("") + shape(circle(0, 0, 4), GOLD.shade),
  star: shape(STAR, GOLD.base) + [[-15, -9], [14, 10], [15, -11]].map(([x, y]) => shape(circle(x, y, 2), GOLD.base)).join(""),
  sun: Array.from({ length: 8 }, (_, i) => place(rect(-1.5, -16, 3, 7, GOLD.base), 0, 0, i * 45)).join("") + shape(circle(0, 0, 7), GOLD.base),
  moon: shape("M4 -14A14.5 14.5 0 1 0 4 14A17 17 0 0 1 4 -14Z", GOLD.base) + shape(circle(9, 0, 2.5), GOLD.base),
  leaf: line("M0 15V-14", GOLD.base, 2) + both([-8, 0, 8].map((y) => place(shape(oval(7, 0, 7, 3.2), GOLD.base), 0, y, -28)).join("")),
  cat: shape(polygon([[-13, -14, 1], [-6, -9, 1], [6, -9, 1], [13, -14, 1], [13, 3, 6], [0, 14, 5], [-13, 3, 6]]), GOLD.base) + both(shape(oval(5.5, -1, 2.5, 3.5), INK)) + shape(polygon([[-2.5, 5, 0], [2.5, 5, 0], [0, 8, 0]]), INK),
  drop: shape("M0 -16C4 -7 11 -1 11 6A11 10 0 0 1 -11 6C-11 -1 -4 -7 0 -16Z", GOLD.base),
};

/** `deep` gilding is darker, to show on yellow and orange glass. */
interface Jar { glass: string; picture: keyof typeof PICTURES; stopper?: string; clear?: boolean; deep?: boolean }

function apothecary({ glass, picture, stopper = glass, clear, deep }: Jar): Portrait {
  const gilt = deep ? GOLD.shade : GOLD.base;
  const lid = paint(stopper);
  return {
    body: mirrored([[23, -190, 2], [23, -176, 6], [54, -164, 20], [54, 0, 6]]), half: 54, top: -190, glass, opacity: clear ? 0.82 : 1,
    ...(clear ? { inner: mirrored([[17, -182, 2], [18, -170, 5], [46, -156, 15], [46, -14, 4]]), liquid: glass, fill: -150 } : {}),
    behind: solid(box(17, -204, -186, 1), GOLD, 17),
    front: line(box(42, -140, -20, 3), gilt, 2) + place(deep ? PICTURES[picture].replaceAll(GOLD.shade, GOLD.lit).replaceAll(GOLD.base, GOLD.shade) : PICTURES[picture], 0, -108) + print(-78, [30], clear ? INK : !deep && isDark(glass) ? "#f3d58a" : GOLD.shade, 5) + print(-65, [22, 15], clear ? INK : !deep && isDark(glass) ? "#f3d58a" : GOLD.shade, 3.5, 5) + rect(-20, -34, 40, 2, gilt),
    over: rect(-25, -192, 50, 5, GOLD.base) + rect(9, -192, 16, 5, GOLD.shade) + solid(mirrored([[13, -206, 1], [13, -198, 1]]), lid, 13) + solid(mirrored([[14, -250, 7], [27, -238, 7], [27, -218, 6], [15, -206, 4]]), lid, 27) + rect(-27, -229, 54, 2, GOLD.base),
    shine: "M-48 -138V-86",
  };
}

/** The scented waters are taller and slimmer. */
const water = (jar: Jar): Portrait => {
  const lid = paint(jar.stopper ?? jar.glass);
  return { ...apothecary(jar), body: mirrored([[18, -210, 2], [18, -196, 5], [44, -184, 18], [44, 0, 5]]), half: 44, top: -210, inner: undefined, opacity: 1,
    front: line(box(34, -160, -20, 3), GOLD.base, 2) + place(PICTURES[jar.picture], 0, -126) + print(-94, [25], GOLD.shade, 5) + print(-81, [18, 12], GOLD.shade, 3.5, 5) + rect(-16, -34, 32, 2, GOLD.base),
    behind: "", over: rect(-20, -213, 40, 5, GOLD.base) + rect(8, -213, 12, 5, GOLD.shade) + solid(mirrored([[12, -262, 6], [23, -250, 6], [23, -230, 5], [12, -213, 3]]), lid, 23), shine: "M-39 -158V-108" };
};

/** The perfumed oils have a dropper. */
const oil = (jar: Jar): Portrait => ({
  ...apothecary(jar), body: mirrored([[14, -132, 2], [14, -122, 5], [36, -112, 14], [36, 0, 5]]), half: 36, top: -132, inner: undefined, opacity: 1,
  front: line(box(27, -96, -14, 3), GOLD.base, 2) + place(PICTURES[jar.picture], 0, -72) + print(-46, [19], GOLD.shade, 4.5) + print(-34, [13], GOLD.shade, 3),
  behind: "", over: solid(mirrored([[6, -204, 6], [10, -180, 6], [8, -156, 2]]), BLACK, 10) + solid(box(17, -160, -130, 3), GOLD, 17) + ribs(17, -156, -133, 7, GOLD.shade), shine: "M-31 -88V-56",
});

// ---------------------------------------------------------------- Boucheron La Collection: clear glass, ridged gold

/** The ridges come from the house's rings. */
const boucheron = ([juice, stone]: readonly [juice: string, stone: string]): Portrait => ({
  body: mirrored([[44, -182, 14], [54, -160, 14], [54, 0, 8]]), half: 54, top: -182, glass: "#fbfcfd", inner: mirrored([[36, -172, 10], [44, -154, 10], [44, -22, 5]]), liquid: juice, fill: -148,
  behind: solid(box(18, -196, -178, 1), GOLD, 18),
  front: print(-100, [28], isDark(juice) ? PAPER : INK, 5) + print(-86, [19, 12], isDark(juice) ? PAPER : INK, 3.5, 4) + rect(-54, -12, 108, 2, GOLD.base),
  over: solid(box(31, -236, -190, 5, 3), GOLD, 31) + ribs(31, -234, -192, 11, GOLD.shade, 0.5) + rect(-31, -214, 62, 3, GOLD.lit) + solid("M-20 -236C-20 -252 -10 -256 0 -256S20 -252 20 -236Z", paint(stone), 20),
  shine: "M-49 -146V-100",
});

// ---------------------------------------------------------------- Chopard Haute Parfumerie: a cut-glass flacon with a jewelled cap

function chopard([juice, stone, gold = ROSE_GOLD]: readonly [juice: string, stone: string, gold?: Material]): Portrait {
  const cut = paint(stone);
  return {
    body: mirrored([[30, -186, 2], [58, -152, 3], [58, -26, 3], [44, 0, 3]]), half: 58, top: -186, glass: CRYSTAL.lit, inner: mirrored([[25, -175, 2], [48, -147, 3], [48, -31, 3], [38, -15, 3]]), liquid: juice, fill: -142,
    behind: solid(box(16, -200, -182, 1), gold, 16),
    front: both(line("M30 -186L38 -140V-34L44 0M38 -140L58 -152M38 -34L58 -26", "#ffffff", 2, 0.85)) + shape(circle(0, -92, 33), "#fffaf0") + line(circle(0, -92, 33), gold.base, 3) + print(-104, [23, 16], INK, 4.5, 6) + print(-80, [10], gold.shade, 3),
    over: solid(box(25, -210, -190, 3, 2), gold, 25) + shape(polygon([[-15, -252, 0], [15, -252, 0], [28, -234, 0], [21, -210, 0], [-21, -210, 0], [-28, -234, 0]]), cut.base)
      + shape(polygon([[-15, -252, 0], [0, -252, 0], [-9, -234, 0], [-28, -234, 0]]), cut.lit) + shape(polygon([[9, -234, 0], [28, -234, 0], [21, -210, 0], [6, -210, 0]]), cut.shade) + line("M-28 -234H28M-9 -234L-6 -210", cut.lit, 1.5),
    shine: "M-52 -138V-96",
  };
}

// ---------------------------------------------------------------- The scents

const LANTERN = "The lantern bottle and the stitched leather cap come from written descriptions; the colors of leather and juice are approximate.";
const HERMES_OIL = "A small bottle for the oil is assumed, with the leather cap of the line; the colors are a guess.";
const HOURS = "Drawn from memory: a heavy clear block with the number of the hour. The cap and the juice color are guesses.";
const VOYAGEUSE = "Drawn from memory as the Cartier block with gold ornament; the pattern and the colors are guesses.";
const RIVIERE = "Light pastel glass comes from a written description; the outline, the wave and the exact tints are guesses.";
const GEMME = "Colored glass, twists of gold and a stone on the cap come from written descriptions; the exact outline and shades are approximate.";
const EXTRAORDINAIRE = "The slender heavy glass and the black lacquered cap come from written descriptions; the juice color is approximate.";
const VUITTON = "The house bottle and black cap are known; the juice color is approximate.";
const EXTRAITS = "The rounded bottle and the twisted aluminium flower come from written descriptions; the folds and the juice color are approximate.";
const CELINE = "Fluted sides and a faceted black cap with an emblem come from written descriptions; the juice color and proportions are approximate.";
const GUCCI = "Apothecary bottles with gilt pictures come from written descriptions; this one's color, picture and stopper are a guess.";
const GUCCI_COLOR = "The apothecary bottle and its color come from written descriptions; the gilt picture and the stopper are a guess.";
const BOUCHERON = "No picture or description of this bottle was found; the shape, the ridged cap and the colors are guesses.";
const CHOPARD = "No picture or description of this bottle was found; the cut glass, the cap and the colors are guesses.";

export const privateC: Drawings = {
  ...family("hermes", LANTERN, hermessence, {
    "rose-ikebana-edt": { leather: "#d8647a", juice: "#f6cfc8" }, "vetiver-tonka-edt": { leather: "#6d5a34", juice: "#d8c27c" }, "poivre-samarcande-edt": { leather: "#3f3a38", juice: "#e2d6a8" },
    "osmanthe-yunnan-edt": { leather: "#e9a24a", juice: "#f6d89c" }, "paprika-brasil-edt": { leather: "#b23a26", juice: "#eeb489" }, "brin-de-reglisse-edt": { leather: "#4d3f63", juice: "#ddd3e4" },
    "vanille-galante-edt": { leather: "#ead79a", juice: "#f7edbd" }, "iris-ukiyoe-edt": { leather: "#5d74b4", juice: "#d3dcf0" }, "santal-massoia-edt": { leather: "#c49a6c", juice: "#f0dfc0" },
    "epice-marine-edt": { leather: "#2f6272", juice: "#cfe0dc" }, "cuir-dange-edt": { leather: "#d3b78f", juice: "#ecd9b8", lacquer: "#e2ccaa" }, "muguet-porcelaine-edt": { leather: "#a9cba0", juice: "#eaf3d8" },
    "agar-ebene-edt": { leather: "#2e221e", juice: "#c98f4e" }, "cedre-sambac-edt": { leather: "#8c5638", juice: "#f2e1a4" }, "myrrhe-eglantine-edt": { leather: "#a04a58", juice: "#efc0a0" },
    "violette-volynka-edt": { leather: "#6e3f7c", juice: "#d9c0dd" }, "oud-alezan-edp": { leather: "#93431f", juice: "#d98a4a" }, "ginseng-biloba-edp": { leather: "#c9a42e", juice: "#f1e19a" },
  }),
  ...family("hermes", HERMES_OIL, hermesOil, { "cardamusc-oil": { leather: "#5f7a4a", juice: "#e9d58a" }, "musc-pallida-oil": { leather: "#8f86b8", juice: "#efe6c8" } }),

  ...family("cartier", HOURS, hours, {
    "lheure-promise-edt": [1, "#eef0c6"], "lheure-convoitee-edp": [2, "#f0b9ae"], "lheure-vertueuse-edt": [3, "#d3e4b0"], "lheure-fougueuse-edt": [4, "#d9d79a"], "lheure-osee-edp": [5, "#f3c4c8"],
    "lheure-brillante-edt": [6, "#f8ec9c"], "lheure-defendue-edp": [7, "#b8733e"], "lheure-diaphane-edt": [8, "#f9dade"], "lheure-folle-edt": [10, "#ec9aa4"], "lheure-perdue-edp": [11, "#f4e6c4"],
    "lheure-mysterieuse-edp": [12, "#d6a65c"], "la-treizieme-heure-edp": [13, "#c08a48"],
  }),
  ...family("cartier", VOYAGEUSE, voyageuse, {
    "oud-and-oud-edp": ["#5a2f1c", "#a8622c"], "oud-and-rose-edp": ["#a02846", "#d98a86"], "oud-and-musc-edp": ["#d9cdb8", "#e9cf9c"], "oud-and-santal-edp": ["#b5794a", "#dcae72"], "oud-and-menthe-edp": ["#2f7d62", "#b9cf98"],
    "oud-and-ambre-edp": ["#d08a22", "#dc9a3c"], "oud-and-pink-edp": ["#e38aa4", "#f0bcb4"], "oud-radieux-edp": ["#e8bf3e", "#efcf74"], "oud-vanille-edp": ["#eadba8", "#e6bf78"], "oud-absolu-edp": ["#1f1a20", "#7a421f"],
  }),
  ...family("cartier", RIVIERE, riviere, {
    "rivieres-de-cartier-allegresse-edt": ["#fbe9b8", "#f9dc92"], "rivieres-de-cartier-luxuriance-edt": ["#cfe6cd", "#a9d3a6"], "rivieres-de-cartier-insouciance-edt": ["#e2d8f0", "#c9b8e4"],
  }),

  ...family("bvlgari", GEMME, gemme, Object.fromEntries(Object.entries({
    "amarena-edp": { glass: "#c22e5c", stone: "#e0467a" }, "ashlemah-edp": { glass: "#8a5cb4", stone: "#a877d4" }, "calaluna-edp": { glass: "#dfe4ee", stone: "#f1f3fa" }, "lilaia-edp": { glass: "#9cbf4a", stone: "#b7d864" },
    "maravilla-edp": { glass: "#eebb3c", stone: "#f7d25e" }, "noorah-edp": { glass: "#2fa7a8", stone: "#4cc6c4" }, "zahira-edp": { glass: "#d98a2a", stone: "#f0b24a" }, "selima-edp": { glass: "#b8452a", stone: "#d9603c" },
    "lazulia-edp": { glass: "#24439a", stone: "#3560c4" }, "splendia-edp": { glass: "#2f8a5c", stone: "#4aae78" }, "irina-edp": { glass: "#f0eee2", stone: "#ffffff" }, "desiria-edp": { glass: "#b9a0d0", stone: "#d0bce2" },
    "nylaia-edp": { glass: "#3d4f94", stone: "#6d86cc" }, "rubinia-edp": { glass: "#a3122e", stone: "#cf2446" }, "veridia-edp": { glass: "#0f6b48", stone: "#1f9a68" }, "opalon-edp": { glass: "#d8ece6", stone: "#f3dfe8" },
    "amunae-edp": { glass: "#cdd6e4", stone: "#e8eef8" }, "sahare-edp": { glass: "#e3a596", stone: "#efbdae" }, "garanat-edp": { glass: "#6b1424", stone: "#97203a" }, "ambero-edp": { glass: "#a85a18", stone: "#d98524" },
    "malakeos-edp": { glass: "#17503e", stone: "#22795a" }, "onekh-edp": { glass: "#1c1820", stone: "#2a2430" }, "gyan-edp": { glass: "#1c2f6c", stone: "#2a4aa8" }, "falkar-edp": { glass: "#22383a", stone: "#2d5a4c" },
    "azaran-edp": { glass: "#7a3a1e", stone: "#a85c30" }, "kobraa-edp": { glass: "#33402a", stone: "#5c7a3a" }, "orom-edp": { glass: "#4a5570", stone: "#7088ac" }, "yasep-edp": { glass: "#9a3a24", stone: "#c85a34" },
    "empyr-edp": { glass: "#5a2440", stone: "#8a3a62" }, "tygar-extrait": { glass: "#8a5214", stone: "#e2a72c", strong: true },
  } satisfies Record<string, Gem>).map(([scent, facts]) => [`le-gemme-${scent}`, facts]))),

  ...family<readonly [string, string?, boolean?]>("van-cleef-and-arpels", EXTRAORDINAIRE, extraordinaire, {
    "gardenia-petale-edp": ["#f7f3d2"], "orchidee-vanille-edp": ["#f2d49a"], "bois-diris-edp": ["#dcd6e4"], "muguet-blanc-edp": ["#eef4dc"], "lys-carmin-edp": ["#ee9a86"], "cologne-noire-edp": ["#cfcaa0"],
    "precious-oud-edp": ["#b86a34"], "rose-velours-edp": ["#e2909c"], "ambre-imperial-edp": ["#d98f34"], "ambre-imperial-parfum": ["#a85f1c", "#e8bb57", true], "moonlight-patchouli-edp": ["#b98a6a"],
    "moonlight-patchouli-parfum": ["#7d4a34", "#e8bb57", true], "bois-dore-edp": ["#e8b85a"], "neroli-amara-edp": ["#f8e6a0"], "neroli-amara-parfum": ["#e2b23c", "#e8bb57", true], "rose-rouge-edp": ["#d4565c"],
    "santal-blanc-edp": ["#f2e6cf"], "bois-damande-edp": ["#efd9b4"], "oud-blanc-edp": ["#ead6b8"], "patchouli-blanc-edp": ["#f0dcd6"], "22-vendome-edp": ["#f3dcc0"], "moonlight-rose-edp": ["#eab2ba"],
    "encens-precieux-edp": ["#c88a58"], "musc-de-soie-edp": ["#f6ece8"], "moonlight-cherry-edp": ["#b83a48"], "fleur-de-nuit-edp": ["#d9b8cc"],
  }),

  ...family("louis-vuitton", VUITTON, (juice: string) => vuitton({ glass: "#ffffff", liquid: juice }, INK), {
    "turbulences-edp": "#f6ddc4", "mille-feux-edp": "#ee9c96", "apogee-edp": "#eef0d0", "dans-la-peau-edp": "#f2c294", "orage-edp": "#b9c2c8", "sur-la-route-edp": "#e4e4a0", "au-hasard-edp": "#e2c89a",
    "les-sables-roses-edp": "#d98a7c", "fleur-du-desert-edp": "#efb86c", "pur-ambre-edp": "#e3a044", "pur-santal-edp": "#ecd0a4", "lv-lovers-edp": "#c9dc7c", "elves-edp": "#f3a6ac", "ambre-levant-edp": "#c87a2c",
  }),
  ...family("louis-vuitton", "The house bottle is known; the dark glass is assumed from the oud line.", ([glass, juice]: readonly [string, string]) => vuitton({ glass, liquid: juice, opacity: 0.97 }, GOLD.base), {
    "matiere-noire-edp": ["#3c2c4a", "#241830"], "nuit-de-feu-edp": ["#6a2418", "#3e130e"], "pur-oud-edp": ["#4a3020", "#2c1a10"],
  }),
  ...family("louis-vuitton", EXTRAITS, extrait, {
    "dancing-blossom-extrait": "#f4b0b8", "cosmic-cloud-extrait": "#d8c4e4", "rhapsody-extrait": "#e6dc8c", "symphony-extrait": "#f7cf6a", "stellar-times-extrait": "#dc9444", "myriad-extrait": "#9c4030", "fantasmagory-extrait": "#f3dcae",
  }),

  ...family("celine", CELINE, celine, {
    "parade-edp": "#efe6b0", "black-tie-edp": "#e2c894", "reptile-edp": "#c9b88a", "nightclubbing-edp": "#d6b070", "saint-germain-des-pres-edp": "#f4e8c0", "cologne-francaise-edp": "#e6ecc0", "dans-paris-edp": "#f6e0cc",
    "eau-de-californie-edp": "#efcf92", "la-peau-nue-edp": "#f7dcd6", "rimbaud-edp": "#e0d8ec", "bois-dormant-edp": "#d2cda4", "zouzou-edp": "#e6a45c", "un-ete-francais-edp": "#f9dd84",
  }),

  ...family("gucci", GUCCI_COLOR, apothecary, {
    "the-voice-of-the-snake-edp": { glass: "#1d1820", picture: "snake" }, "a-song-for-the-rose-edp": { glass: "#5b8fc0", picture: "flower" }, "a-midnight-stroll-edp": { glass: "#29232c", picture: "star" },
    "a-chant-for-the-nymph-edp": { glass: "#f0b3c0", picture: "flower" }, "a-gloaming-night-edp": { glass: "#c8402e", picture: "moon", clear: true }, "a-floral-verse-edp": { glass: "#5f9a5a", picture: "leaf" },
    "the-heart-of-leo-edp": { glass: "#241d1c", picture: "cat" }, "fiori-di-neroli-edp": { glass: "#e0b04a", picture: "flower", deep: true, stopper: "#f4e6c0" }, "rosa-sublime-edp": { glass: "#7fb4dc", picture: "drop", clear: true },
    "rosa-incandescente-edp": { glass: "#b8262e", picture: "sun" },
  }),
  ...family("gucci", GUCCI, apothecary, {
    "tears-of-iris-edp": { glass: "#a8c4de", picture: "drop" }, "the-virgin-violet-edp": { glass: "#f2eef4", picture: "flower", stopper: "#8a6cb0" }, "winters-spring-edp": { glass: "#f6eecb", picture: "leaf" },
    "the-last-day-of-summer-edp": { glass: "#2f6b50", picture: "sun" }, "the-eyes-of-the-tiger-edp": { glass: "#f5ead6", picture: "cat", stopper: "#d9902e" }, "hortus-sanitatis-edp": { glass: "#7d9a78", picture: "leaf" },
    "1921-edp": { glass: "#f4d65c", picture: "star", deep: true }, "love-at-your-darkest-edp": { glass: "#3a2430", picture: "moon" }, "tears-from-the-moon-edp": { glass: "#dfe4f0", picture: "moon" },
    "where-my-heart-beats-edp": { glass: "#f6e2e0", picture: "drop" }, "ambrosia-del-deserto-edp": { glass: "#d9703a", picture: "sun", deep: true }, "osmanthus-nectar-edp": { glass: "#f3a86a", picture: "flower", deep: true },
    "vanilla-firenze-edp": { glass: "#f3e3b6", picture: "star" }, "muschio-di-luce-edp": { glass: "#dcebf2", picture: "sun", clear: true }, "muschio-mineralis-edp": { glass: "#a8b494", picture: "drop", clear: true },
    "ylang-ambrato-edp": { glass: "#e8c23a", picture: "leaf", deep: true }, "lignum-idealis-edp": { glass: "#6b4a34", picture: "leaf" },
  }),
  ...family("gucci", "The tall scented-water bottle is from memory; its color and picture are a guess.", water, {
    "fading-autumn-edt": { glass: "#e3c49a", picture: "leaf" }, "a-winter-melody-edt": { glass: "#c4d8cc", picture: "star" }, "moonlight-serenade-edt": { glass: "#cfc6e2", picture: "moon" },
  }),
  ...family("gucci", "A small dropper bottle for the oil is from memory; its color and picture are a guess.", oil, {
    "ode-on-melancholy-oil": { glass: "#e8dcc8", picture: "star" }, "a-kiss-from-violet-oil": { glass: "#dccbe8", picture: "flower" },
  }),

  ...family("boucheron", BOUCHERON, boucheron, {
    "ambre-dalexandrie-edp": ["#dc943a", "#c8741e"], "tubereuse-de-madras-edp": ["#f8e4c8", "#f3f0ea"], "vanille-de-zanzibar-edp": ["#efcd8c", "#e2a848"], "oud-de-carthage-edp": ["#8f4a24", "#3a2420"],
    "iris-de-syracuse-edp": ["#d8cfe8", "#6a5aa8"], "neroli-dispahan-edp": ["#f6ecaa", "#2f6fb4"], "santal-de-kandy-edp": ["#e8c8a0", "#b06a3c"], "orange-de-bahia-edp": ["#f7ae5c", "#e8641e"],
    "patchouli-dangkor-edp": ["#c2ae74", "#4a7a4c"], "rose-disparta-edp": ["#eba0a4", "#b8243e"], "cuir-de-venise-edp": ["#a8683c", "#6a2c1c"], "feve-tonka-de-canaima-edp": ["#cf9a5a", "#2c8478"],
  }),

  ...family<readonly [string, string, Material?]>("chopard", CHOPARD, chopard, {
    "vanille-de-madagascar-edp": ["#eec684", "#d9963c"], "magnolia-au-vetiver-dhaiti-edp": ["#f6e4dc", "#eab6b8"], "vetiver-dhaiti-au-the-vert-edp": ["#d4dea4", "#5f9a56"], "neroli-a-la-cardamome-du-guatemala-edp": ["#f4eca8", "#88b45a"],
    "miel-darabie-edp": ["#e0a02c", "#c87a18", GOLD], "orange-mauresque-edp": ["#f6b45e", "#e87a28", GOLD], "rose-seljuke-edp": ["#e58a90", "#c02c48", GOLD], "jasmin-moghol-edp": ["#f7eec4", "#e9eef6", GOLD],
    "rose-de-caroline-edp": ["#f0b4b8", "#e4809a"], "nuit-des-rois-edp": ["#a0602c", "#24346e", GOLD], "or-de-calambac-edp": ["#cc8a30", "#e4b43c", GOLD], "agar-royal-edp": ["#8a4c26", "#5c2a6c", GOLD], "aigle-imperial-edp": ["#b8823e", "#1f6a50", GOLD],
    "bois-nomades-edp": ["#96562e", "#6a3c22"], "patchouli-de-sumatra-edp": ["#a89a5c", "#3f6a48"], "santal-odeyar-edp": ["#ecd6b0", "#c89a68"], "angelique-begum-edp": ["#eec89c", "#a8c07a", GOLD], "gardenia-tahia-edp": ["#faf2d8", "#ffffff", GOLD],
    "tubereuse-maharane-edp": ["#f4dcd0", "#d86ca0", GOLD],
  }),
};
