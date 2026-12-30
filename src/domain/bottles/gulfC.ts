import { royal } from "./alhambra";
import { amberOud, CHAMPAGNE, club, cut, fade, hawas, laventure, nine, ONYX, script, steps, supremacy, yuqawam } from "./gulfA";
import { gulfB, shaghaf } from "./gulfB";
import {
  BLACK, box, circle, clipped, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, place, polygon, type Portrait,
  print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { amouageMan, epicWoman } from "./nicheB";

/** Gulf houses, second round: mostly sister scents that share a bottle and differ in color. */

type Swaps = Record<string, string>;
const flat = cut;
const GUNMETAL: Material = { base: "#6b686c", lit: "#d9d6da", shade: "#322f36" };

/** The same bottle in other colors: every color named in `swaps` is replaced. */
const recolor = (portrait: Portrait, swaps: Swaps): Portrait =>
  JSON.parse(JSON.stringify(portrait).replace(/#[0-9a-f]{6}/g, (color) => swaps[color] ?? color)) as Portrait;

/** Shades of one color: above zero is lighter, below zero is darker. */
const shades = (color: string, amounts: Record<string, number>): Swaps =>
  Object.fromEntries(Object.entries(amounts).map(([from, amount]) => [from, amount < 0 ? mix(color, INK, -amount) : mix(color, "#ffffff", amount)]));

const known = (draw: Drawing["draw"], note?: string): Drawing => ({ sure: true, note, draw });
const seen = (draw: Drawing["draw"]): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: Drawing["draw"]): Drawing => ({ sure: false, note, draw });

/* Amouage */

/** The woman's bottle, under a golden mosque dome. */
const amouageWoman = (glass: string, printed = "#e6b650") =>
  recolor(epicWoman(), { ...shades(glass, { "#0f6b4a": 0, "#4fb08a": 0.4, "#07432d": -0.4 }), "#e6b650": printed });
const AMOUAGE = "The house's shared bottle and cap are known; this scent's exact glass color is from memory.";
const man = (glass: string, printed = "#ecc15f", jewel = "#f4e3b0") => guess(AMOUAGE, () => amouageMan(glass, GOLD, printed, jewel));
const woman = (glass: string, printed?: string) => guess(AMOUAGE, () => amouageWoman(glass, printed));
const clearMan = () => amouageMan("#f6eed8", GOLD, "#8f5a12", "#fff4d0", "#ecc878");

/** The Library bottle: matte, softly curved, with a dark lid and one set stone. */
const opus = (glass: string, jewel: string): Drawing => guess("A matte, slightly curved bottle with a dark brown jewelled lid is described; proportions and this number's color are from memory.", () => ({
  body: "M-60 -176Q-60 -184 -52 -184Q0 -190 52 -184Q60 -184 60 -176Q67 -92 60 -7Q60 0 52 0H-52Q-60 0 -60 -7Q-67 -92 -60 -176Z", half: 63, top: -187, glass,
  behind: solid(box(27, -198, -180, 1), GOLD, 27) + solid(mirrored([[40, -246, 6], [36, -196, 3]]), paint("#4a2c20"), 39) + rect(-37, -204, 74, 3, GOLD.base)
    + shape(oval(0, -226, 11, 9), GOLD.shade) + shape(oval(0, -227, 9, 7), jewel) + shape(circle(-3, -229, 2), "#ffffff"),
  front: line("M-50 -172Q-56 -92 -50 -12M50 -172Q56 -92 50 -12", mix(glass, INK, 0.25), 2) + shape(circle(0, -118, 19), GOLD.shade) + shape(circle(-1, -119, 17), GOLD.base)
    + shape(circle(-1, -119, 11), glass) + shape(polygon([[-1, -128, 0], [6, -119, 0], [-1, -110, 0], [-8, -119, 0]]), GOLD.base) + print(-82, [30, 19], GOLD.shade, 6, 6) + rect(-10, -52, 20, 3, GOLD.shade),
  shine: false,
}));

/* Lattafa */

/** A table radio: speaker cloth on the left, dial and two knobs on the right, a handle on top. */
const radio = (): Portrait => ({
  body: box(88, -146, 0, 16, 10), half: 88, top: -146, glass: "#9a5a30",
  behind: solid(box(20, -164, -142, 1), GOLD, 20) + solid(box(34, -222, -160, 8, 2), paint("#5a3222"), 34) + rect(-34, -172, 68, 6, GOLD.base) + ribs(34, -214, -176, 9, "#2c150d", 0.6),
  front: shape(box(78, -136, -14, 9), GOLD.shade) + shape(box(75, -133, -17, 7), "#f3e3c2") + shape(box(75, -133, -17, 7), "#ffffff", 0.15)
    + clipped("M-68 -126H6V-24H-68Z", rect(-68, -126, 74, 102, "#c89a5e") + steps(9).map((i) => rect(-68, -122 + i * 11.5, 74, 4, "#6b3b1c")).join(""))
    + shape(circle(42, -96, 27), GOLD.shade) + shape(circle(42, -97, 24), "#fffaf0") + steps(9).map((i) => place(rect(-1, -21, 2, 6, INK), 42, -97, -100 + i * 25)).join("")
    + line("M42 -97L56 -110", "#b3202c", 3) + shape(circle(42, -97, 4), INK) + [26, 58].map((x) => shape(circle(x, -44, 11), "#5a3222") + shape(circle(x - 1, -45, 8), GOLD.base) + rect(x - 2, -53, 3, 8, GOLD.shade)).join(""),
  shine: false,
});

/* Armaf */

/** Précieux: a slim tall slab, a silver block of a cap on a ribbed collar, and a bar hung on a chain. */
const precieux = (): Portrait => ({
  body: box(54, -192, 0, 2, 3), half: 54, top: -192, glass: "#211e24",
  behind: solid(box(23, -210, -188, 1), STEEL, 23) + ribs(23, -206, -194, 8, STEEL.shade, 0.8) + solid(box(23, -262, -210, 2, 1), STEEL, 23) + rect(-23, -213, 46, 3, STEEL.shade),
  front: rect(-54, -192, 7, 192, "#ffffff", 0.16) + rect(-54, -192, 108, 2.5, "#ffffff", 0.3) + print(-54, [30, 17], "#c3c8d6", 5, 5) + rect(-1.5, -27, 3, 10, "#c3c8d6"),
  over: steps(5).map((i) => line(oval(0, -188 + i * 9, i % 2 ? 1.2 : 2.6, 4.6), STEEL.base, 1.6)).join("") + rect(-5, -146, 11, 48, STEEL.shade) + rect(-6, -147, 10, 48, "#eceff4") + steps(5).map((i) => rect(-3, -141 + i * 8, 4, 5, "#5d6270")).join(""),
  shine: "M-41 -176V-136",
});

interface Mug { body: string; cap: Material; ink: string; decor?: string; /** A colored strap with the bottle showing through a slot in the sleeve. */ strap?: string; foot?: Material }

/** Odyssey: a steel travel mug, with a stepped screw cap and a square handle on the right. */
const mug = ({ body, cap, ink, decor = "", strap, foot }: Mug): Portrait => {
  const handle = "M34 -246H70Q78 -246 78 -238V-206Q78 -198 70 -198H50";
  return {
    body: box(62, -176, 0, 9, 13), half: 62, top: -176, glass: body,
    behind: line(handle, cap.shade, 11) + place(line(handle, cap.base, 7.5), -0.7, -0.7) + line("M44 -249H68", cap.lit, 2) + solid(box(53, -202, -170, 6, 2), cap, 53) + solid(box(44, -258, -200, 6, 3), cap, 44) + rect(-44, -212, 88, 3, cap.shade, 0.8) + rect(-53, -184, 106, 2.5, cap.shade, 0.7),
    front: decor + rect(-62, -176, 13, 176, "#ffffff", 0.22) + rect(36, -176, 26, 176, INK, 0.13)
      + (strap ? place(shape(box(12, -180, -56, 12), INK, 0.25), -21, 1) + place(shape(box(12, -180, -58, 12), cap.base) + rect(-7, -170, 4, 90, cap.lit), -23, 0) + rect(-62, -141, 124, 21, INK, 0.25) + rect(-62, -144, 124, 21, strap) + shape(circle(-52, -133.5, 4.5), ink) + rect(-34, -137, 38, 7, ink) + rect(12, -137, 36, 7, ink) : print(-112, [30, 24, 18], ink, 6, 7))
      + (foot ? rect(-62, -17, 124, 17, foot.base) + rect(-62, -17, 124, 3, foot.lit) + rect(24, -14, 38, 14, foot.shade) : ""),
    shine: "M-50 -164V-150",
  };
};

/** A stitched leather sleeve with a small loop at the top. */
const leather = (color: string) => rect(-62, -164, 124, 2, mix(color, INK, 0.35)) + steps(14).map((i) => rect(-60 + i * 9, -170, 5, 2, mix(color, INK, 0.45))).join("") + steps(14).map((i) => rect(-60 + i * 9, -10, 5, 2, mix(color, INK, 0.45))).join("")
  + rect(-62, -138, 124, 2, mix(color, INK, 0.3)) + rect(-62, -126, 124, 2, mix(color, INK, 0.3)) + shape(box(9, -148, -120, 2), mix(color, INK, 0.3)) + shape(box(8, -149, -122, 2), mix(color, "#ffffff", 0.2));
const leaves = (color: string) => steps(16).map((i) => place(shape("M0 -13Q9 0 0 13Q-9 0 0 -13Z", color) + line("M0 -11V11", "#e6f07a", 1.2), -52 + (i % 4) * 34 + (Math.floor(i / 4) % 2) * 10, -158 + Math.floor(i / 4) * 44, i % 2 ? 32 : -28)).join("");
const stripes = (color: string) => steps(5).map((i) => rect(-56 + i * 26, -176, 12, 176, color)).join("");
const camo = (color: string) => ["M-62 -150Q-30 -170 -20 -146T10 -140T-8 -120T-44 -124Z", "M20 -160Q50 -170 62 -150V-120Q46 -112 40 -130T20 -160Z", "M-62 -96Q-40 -110 -30 -90T4 -84T-10 -56T-62 -62Z", "M14 -110Q40 -106 62 -92V-60Q36 -52 30 -74T14 -110Z", "M-40 -40Q-10 -54 10 -36T46 -40T30 -18H-36Z"].map((path) => shape(path, color)).join("");
const runs = (color: string) => steps(11).map((i) => {
  const x = -59 + i * 12, top = (Math.abs(i - 5) < 4 ? -82 : -160) + ((i * 37) % 24);
  return line(`M${x} ${top}V${top + 20 + ((i * 23) % 18)}`, color, 6).replace("/>", ' stroke-linecap="round"/>') + shape(circle(x, -42 + ((i * 17) % 18), 3.5), color);
}).join("");
const CLUB = "Drawn on the Club de Nuit slab, which was checked; this edition's own colors were not seen.";
const SLEEVE = "The mug shape was checked on ten sister bottles; this one's own colors are from memory.";

/** The Lionheart medal and grained wood, on the Club de Nuit slab. */
const lionheart = (color: string, metal: Material) => club({
  glass: color, cap: metal, medal: metal, ink: metal.base, relief: lionMask(-92, 27, metal),
  capFront: steps(4).map((row) => steps(5).map((i) => shape(oval(-31 + i * 14 + (row % 2) * 4, -245 + row * 13, 6, 5.5), i > 3 ? metal.shade : metal.lit, 0.6)).join("")).join(""),
  decor: steps(12).map((i) => rect(-64 + i * 11.5, -178 + ((i * 31) % 60), 1.5, 80 + ((i * 47) % 70), i % 2 ? mix(color, "#ffffff", 0.28) : INK, 0.7)).join(""),
});

/** A lion's mask in relief, for the Lionheart medal and the front of Rayhaan's Lion. */
const lionMask = (y: number, r: number, metal: Material) => {
  const mane = polygon(steps(24).map((i) => {
    const reach = i % 2 ? r * 0.82 : r;
    return [n(Math.sin((i * Math.PI) / 12) * reach), n(y - Math.cos((i * Math.PI) / 12) * reach), 1] as const;
  }));
  const s = r / 34;
  const at = (...points: number[]) => flat(...points.map((value, i) => n(i % 2 ? y + value * s : value * s)));
  return shape(mane, metal.shade) + shape(circle(-1.5, y - 1.5, r * 0.78), metal.base) + shape(at(-17, -14, 17, -14, 20, 4, 9, 22, -9, 22, -20, 4), metal.lit)
    + shape(at(0, -14, 17, -14, 20, 4, 9, 22, 0, 22), metal.base) + shape(at(-15, -6, -5, -2, -6, 2, -14, -1), INK) + shape(at(15, -6, 5, -2, 6, 2, 14, -1), INK)
    + shape(at(-7, 7, 7, 7, 0, 14), INK) + line(`M0 ${n(y + 13 * s)}V${n(y + 18 * s)}M${n(-7 * s)} ${n(y + 19 * s)}H${n(7 * s)}`, INK, 2);
};
const lion = (color: string, metal: Material, cap: Material): Portrait => ({
  body: box(66, -168, 0, 7, 8), half: 66, top: -168, glass: color,
  behind: solid(box(24, -182, -164, 1), metal, 24) + solid(box(37, -242, -178, 4, 2), cap, 37) + rect(-37, -188, 74, 5, metal.base) + rect(-37, -188, 24, 5, metal.lit),
  front: shape(flat(-66, -168, -56, -158, -56, -10, -66, 0), "#ffffff", 0.2) + shape(flat(66, -168, 56, -158, 56, -10, 66, 0), INK, 0.4) + line("M-56 -158H56V-10H-56Z", metal.base, 2, 0.7)
    + lionMask(-98, 42, metal) + print(-40, [32, 20], metal.base, 6, 5),
  shine: "M-47 -148V-124",
});

/* Afnan */

const NINE = "The slab, ball cap and big numeral were checked on sister bottles; this edition's own colors are from memory.";
const CHROME = paint("#aeb2bd"), SMOKE: Material = { base: "#4a474e", lit: "#ffffff", shade: "#19161c" };
/** Narrow lines turning square corners, like a maze. */
const maze = (color: string) => steps(4).map((row) => steps(4).map((i) => line(`M${-46 + i * 26} ${-176 + row * 42}h18v30h-10v-18`, color, 2)).join("")).join("");
const grit = (color: string) => steps(70).map((i) => rect(-46 + ((i * 37.7) % 92), -180 + ((i * 61.3) % 166), 1.5 + (i % 3), 1.5, color)).join("");

/** Turathi: wide sloping shoulders cut in facets, narrowing to the foot, under a flared metal stopper. */
const turathi = (color: string, metal: Material, ink: string): Portrait => {
  const light = mix(color, "#ffffff", 0.28), dark = mix(color, INK, 0.35);
  return {
    body: mirrored([[27, -170, 3], [86, -148, 7], [78, -112, 8], [44, 0, 8]]), half: 82, top: -170, glass: color,
    behind: solid(box(27, -182, -164, 2), metal, 27) + solid(mirrored([[27, -262, 9], [35, -248, 6], [19, -212, 20], [27, -178, 2]]), metal, 32) + line("M-10 -250C-6 -226 -7 -202 -13 -182M10 -250C6 -226 7 -202 13 -182", metal.shade, 1.8) + shape(oval(0, -257, 24, 4.5), metal.lit),
    front: shape(flat(-27, -170, 27, -170, 48, -142, -48, -142), light) + shape(flat(-27, -170, -48, -142, -90, -146), mix(color, "#ffffff", 0.45)) + shape(flat(27, -170, 48, -142, 90, -146), dark)
      + shape(flat(-90, -146, -48, -142, -28, -16, -46, 0), light, 0.75) + shape(flat(90, -146, 48, -142, 28, -16, 46, 0), dark) + shape(flat(-28, -16, 28, -16, 46, 0, -46, 0), dark, 0.7)
      + script(-104, 23, ink, 4) + print(-84, [19], ink, 5) + print(-32, [13], ink, 3.5),
    shine: "M-68 -136L-58 -92",
  };
};

/* Rasasi and Al Haramain */

const BLOCK = "The block, groove and corner arc were checked on six sister bottles; this edition's own colors are from memory.";
const metalPlate = (color: string): Material => ({ base: color, lit: mix(color, "#ffffff", 0.5), shade: mix(color, INK, 0.38) });

/* Other Gulf houses */

const SHAGHAF = "The slab and faceted cap were checked on five sister bottles; this one's color is only described.";
const barakkat = (glass: string, juice: string, dark: string) => () => recolor(gulfB["fragrance-world-barakkat-rouge-540-extrait-extrait"].draw(), { "#c4161f": glass, "#e02a2c": juice, "#6d0713": dark, "#ff8a7a": "#ffffff" });
const BARAKKAT = "Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.";

/** Kalemat in smoked glass. */
const blackKalemat = () => recolor(gulfB["arabian-oud-kalemat-edp"].draw(), { "#f6e3b5": "#4a424c", "#d88a22": "#2c2429", "#8a4a12": "#17111b", "#e9b765": "#3a323c", "#fff0cd": "#85798f", "#a35f16": "#17111b" });

/** Island: glass pressed with a fine diamond weave, a gold plaque set high and a flared gold cap. */
const island = (top: string, bottom: string): Portrait => {
  const mesh = steps(17).map((i) => `M-60 ${-190 + i * 13}L60 ${-130 + i * 13}M-60 ${-190 + i * 13}L60 ${-250 + i * 13}`).join("");
  return {
    body: mirrored([[38, -186, 3], [57, -166, 5], [57, 0, 6]]), half: 57, top: -186, glass: top,
    behind: solid(box(24, -204, -182, 2), GOLD, 24) + solid(mirrored([[33, -262, 3], [24, -232, 12], [27, -198, 2]]), CHAMPAGNE, 31) + ribs(30, -258, -200, 9, CHAMPAGNE.shade, 0.55) + rect(-33, -262, 66, 4, CHAMPAGNE.lit),
    front: fade(57, -186, 0, top, bottom, 7) + line(mesh, "#ffffff", 1, 0.3) + shape(flat(38, -186, 57, -166, 57, 0, 40, 0), INK, 0.2) + rect(-57, -166, 114, 2, "#ffffff", 0.35)
      + rect(-29, -142, 60, 54, INK, 0.3) + rect(-30, -144, 60, 54, GOLD.shade) + rect(-28, -142, 56, 50, CHAMPAGNE.base) + shape(flat(-28, -142, 6, -142, -16, -92, -28, -92), CHAMPAGNE.lit, 0.7) + print(-128, [21], "#4a3418", 7) + print(-114, [15, 19], "#4a3418", 3, 6),
    shine: "M-46 -154V-120",
  };
};

/** Bharara King: a round-shouldered bottle with a stout neck, a ringed cap and a tall black label. */
const king = (glass: string, cap: Material, label = "#17131a", ink = "#d9b3a2"): Portrait => ({
  body: mirrored([[23, -206, 2], [23, -190, 8], [52, -166, 22], [52, 0, 9]]), half: 52, top: -206, glass,
  behind: solid(box(27, -258, -204, 6, 2), cap, 27) + rect(-27, -222, 54, 3, cap.shade) + rect(-27, -215, 54, 3, cap.shade) + rect(-27, -246, 54, 2.5, cap.lit),
  front: rect(-52, -206, 12, 206, "#ffffff", 0.28) + rect(34, -206, 18, 206, INK, 0.25) + rect(-37, -148, 74, 126, ink) + rect(-35.5, -146.5, 71, 123, label) + print(-132, [27], ink, 7) + rect(6, -92, 24, 6, ink) + rect(-29, -50, 34, 3, ink) + rect(-29, -36, 16, 3, ink) + rect(14, -36, 16, 3, ink),
  shine: "M-45 -150V-84",
});

/* Maison Alhambra */

/** The 80 ml bottles: a soft-shouldered block, clear over a painted foot, with a twisted oval glass stopper. */
const duo = (juice: string, foot: string, stopper: Material): Portrait => ({
  body: mirrored([[42, -178, 14], [55, -160, 12], [55, 0, 8]]), half: 55, top: -178, inner: mirrored([[36, -168, 10], [47, -154, 9], [47, 0, 0]]), glass: "#f4f6f6", liquid: juice, fill: -160,
  behind: solid(box(27, -214, -174, 3), stopper, 27) + rect(-27, -200, 54, 11, foot) + solid(box(38, -262, -212, 20, 16), stopper, 38) + clipped(box(38, -262, -212, 20, 16), steps(9).map((i) => line(`M${-46 + i * 11} -210L${-30 + i * 11} -264`, i % 2 ? stopper.lit : stopper.shade, 2.5)).join("")),
  front: rect(-55, -52, 110, 52, foot) + rect(-55, -52, 110, 2.5, mix(foot, "#ffffff", 0.35)) + print(-124, [20, 15], INK, 6, 6) + print(-96, [18], INK, 2.5) + print(-28, [13], "#ffffff", 4),
  shine: "M-49 -146V-80",
});

/** Salvo: a rounded block that fades to clear at the foot, with a tall dark cap. */
const salvo = (top: string, bottom: string): Portrait => ({
  body: mirrored([[50, -174, 16], [54, -156, 10], [54, 0, 8]]), half: 54, top: -174, glass: top,
  behind: solid(box(21, -194, -170, 1), GUNMETAL, 21) + solid(box(30, -262, -190, 4, 2), BLACK, 30) + rect(-30, -204, 60, 2.5, GUNMETAL.base),
  front: rect(-54, -174, 108, 80, top) + fade(54, -96, -12, top, bottom, 6) + rect(-54, -12, 108, 12, mix(bottom, "#ffffff", 0.5)) + print(-116, [29], "#ffffff", 8) + print(-100, [12], "#ffffff", 3) + print(-46, [12], "#ffffff", 4),
  shine: "M-42 -156V-124",
});

/** Glacier: glass with deep flutes at the neck and a slim plain cap. */
const glacier = (top: string, bottom: string, cap: Material): Portrait => ({
  body: mirrored([[36, -180, 8], [54, -160, 8], [50, -120, 14], [54, -90, 14], [50, 0, 8]]), half: 54, top: -180, glass: top,
  behind: solid(box(20, -196, -176, 1), cap, 20) + solid(box(23, -262, -192, 2), cap, 23),
  front: fade(54, -180, -14, top, bottom, 6) + rect(-54, -14, 108, 14, "#eef6fa", 0.8) + steps(6).map((i) => line(`M${-25 + i * 10} -180V-128`, i % 2 ? "#ffffff" : INK, 3, 0.35)).join("") + print(-112, [30], cap.lit, 7) + print(-52, [13], cap.lit, 4),
  shine: "M-44 -150V-104",
});

/** Kismet: an eight-sided flask with a small gold medal and a ribbed gold cap. */
const kismet = (juice: string, ink: string): Portrait => ({
  body: mirrored([[36, -178, 3], [58, -152, 4], [58, -26, 4], [44, 0, 4]]), half: 58, top: -178, inner: mirrored([[30, -168, 3], [49, -147, 3], [49, -30, 3], [38, -16, 3]]), glass: "#f6f7f4", liquid: juice, fill: -146,
  behind: solid(box(24, -196, -174, 1), GOLD, 24) + solid(box(33, -256, -192, 4, 2), GOLD, 33) + ribs(33, -238, -210, 12, GOLD.shade, 0.6),
  front: line("M-30 -178L-34 -150V-28L-28 0M30 -178L34 -150V-28L28 0", "#ffffff", 2.5, 0.7) + shape(circle(0, -128, 14), GOLD.shade) + shape(circle(-0.6, -129, 12.5), GOLD.lit) + shape(circle(0, -128, 7), GOLD.base) + script(-92, 24, ink, 3.5) + print(-74, [18], ink, 3.5) + print(-48, [11], ink, 4),
  shine: "M-50 -134V-90",
});

/** Al Rehab's 6 ml roll-on: a slim vial with a screw cap and a foil label. */
const rollOn = (juice: string, label: Material, ink = label.shade) => guess("The shared vial and gold cap are known; label art and colors are guesses.", () => ({
  body: box(36, -172, 0, 5, 9), half: 36, top: -172, inner: box(28, -166, -14, 3, 6), glass: "#f3f1ea", liquid: juice, fill: -150,
  behind: solid(box(29, -184, -168, 1), STEEL, 29) + solid(box(35, -254, -180, 6, 1), GOLD, 35) + ribs(35, -240, -188, 11, GOLD.shade, 0.6),
  front: rect(-36, -128, 72, 92, label.base) + rect(-36, -128, 15, 92, label.lit) + rect(20, -128, 16, 92, label.shade, 0.5) + rect(-36, -124, 72, 2.5, ink) + rect(-36, -42, 72, 2.5, ink)
    + shape(oval(0, -96, 19, 16), "#fffaf0") + line(oval(0, -96, 19, 16), ink, 2) + print(-101, [11, 7], label.shade, 4, 4) + print(-68, [21, 13], ink, 5, 5),
  shine: "M-24 -146V-134",
}));

const SHARED = "Same bottle as its sister scent; this edition's exact color is a guess.";
const ECHO = "Drawn on a sister bottle that was checked; this scent's own colors were not seen.";

export const gulfC: Drawings = {
  "amouage-epic-man-edp": guess("Heavy green glass and a gold cap are described; no picture was compared.", () => amouageMan("#0f6b4a", GOLD, "#ecc15f", "#c8f4dc")),
  "amouage-crimson-rocks-edp": guess("Shops describe the bottle as crimson; no picture was compared.", () => amouageWoman("#b01f31")),
  "amouage-boundless-edp": guess("Described as brownish purple; no picture was compared.", () => amouageMan("#5a3140", GOLD, "#ecc15f", "#f0b070")),
  "amouage-interlude-53-extrait": man("#132c6e", undefined, "#8fd0ff"),
  "amouage-interlude-black-iris-edp": man("#1f1b33", undefined, "#a99be8"),
  "amouage-interlude-woman-edp": woman("#1f48a5"),
  "amouage-journey-man-edp": man("#b3202c", undefined, "#ffb0a0"),
  "amouage-journey-woman-edp": woman("#b3202c"),
  "amouage-lyric-man-edp": man("#8e1626", undefined, "#ff9d9d"),
  "amouage-lyric-woman-edp": woman("#8e1626"),
  "amouage-memoir-man-edp": man("#231e28"),
  "amouage-memoir-woman-edp": woman("#231e28"),
  "amouage-fate-man-edp": man("#4b1a2b"),
  "amouage-fate-woman-edp": woman("#4b1a2b"),
  "amouage-honour-man-edp": man("#3a3a42"),
  "amouage-honour-woman-edp": woman("#f4eee4", "#a8741c"),
  "amouage-bracken-man-edp": man("#2f6b45", undefined, "#c8f4a0"),
  "amouage-myths-man-edp": man("#2c4a50"),
  "amouage-jubilation-xxv-man-edp": man("#1f3f7a", undefined, "#8fd0ff"),
  "amouage-jubilation-25-woman-edp": woman("#d9a441", "#6b410c"),
  "amouage-gold-man-edp": guess(AMOUAGE, clearMan),
  "amouage-dia-man-edp": guess(AMOUAGE, () => amouageMan("#eef4f8", GOLD, "#8f5a12", "#dff3ff", "#f3e6b8")),
  "amouage-gold-woman-edp": woman("#e2b95a", "#6b410c"),
  "amouage-dia-woman-edp": woman("#f3e6cf", "#a8741c"),
  "amouage-reflection-woman-edp": woman("#e4edf3", "#6d7690"),
  "amouage-sunshine-woman-edp": woman("#f2c21b", "#7a4a0c"),
  "amouage-blossom-love-edp": woman("#eda3b8", "#8f3f58"),
  "amouage-lilac-love-edp": woman("#b9a3d6", "#5b3f86"),
  "amouage-love-tuberose-edp": woman("#f6f0e6", "#a8741c"),
  "amouage-guidance-edp": woman("#eeb4a4", "#8f4a34"),
  "amouage-guidance-46-extrait": woman("#df8f80", "#6f2f22"),
  "amouage-material-edp": woman("#a8662a", "#ffe5a0"),
  "amouage-search-edp": man("#b9552f"),
  "amouage-purpose-edp": seen(() => amouageMan("#23493a", IVORY, "#e9e6da", "#c9973a")),
  "amouage-purpose-50-extrait": guess("Drawn as Purpose, which was checked, in a deeper green; its own colors were not seen.", () => amouageMan("#16302a", IVORY, "#ecc15f", "#c9973a")),
  "amouage-opus-v-edp": opus("#efe6dc", "#b79ad6"),
  "amouage-opus-vi-edp": opus("#e9d8bd", "#e08a2c"),
  "amouage-opus-vii-edp": opus("#dcdccb", "#3f8a5a"),

  "lattafa-vintage-radio-edp": guess("Shops confirm a bottle styled as a classic radio; the layout and colors are guesses.", radio),

  "armaf-club-de-nuit-intense-man-edp": guess("Drawn as the first Intense Man, which was checked; whether the EDP prints anything different was not seen.", () => club({ glass: "#232127", cap: BLACK, medal: paint("#4a464f"), ink: "#c9ccd6" })),
  "armaf-club-de-nuit-intense-man-parfum": known(() => club({ glass: "#6b6a6e", cap: paint("#5a595e"), medal: paint("#55535a"), ink: "#1d1a20", decor: rect(-70, -178, 140, 60, "#ffffff", 0.12) }), "Compared with the grey limited edition Parfum."),
  "armaf-club-de-nuit-intense-woman-edp": guess(CLUB, () => club({ glass: "#241f26", cap: GOLD, medal: GOLD, ink: "#e6c06a" })),
  "armaf-club-de-nuit-urban-man-edp": guess(CLUB, () => club({ glass: "#dfe3e6", liquid: "#8d97a3", cap: GUNMETAL, medal: GUNMETAL, ink: "#26222c" })),
  "armaf-club-de-nuit-oud-parfum": guess(CLUB, () => club({ glass: "#4a2a1c", cap: GOLD, medal: GOLD, ink: "#ffe5a0" })),
  "armaf-club-de-nuit-maleka-edp": seen(() => club({ glass: "#75408c", cap: CHAMPAGNE, medal: CHAMPAGNE, ink: "#d9b8ea", decor: line("M-61 -168H61V-12H-61Z", "#b98acc", 2, 0.7) })),
  "armaf-club-de-nuit-precieux-i-extrait": seen(precieux),
  "armaf-club-de-nuit-lionheart-man-edp": seen(() => lionheart("#211e20", { base: "#a8935c", lit: "#e3d3a0", shade: "#5c4c26" })),
  "armaf-club-de-nuit-lionheart-woman-edp": guess("Drawn as Lionheart Man, which was checked; the red and rose gold are guesses.", () => lionheart("#8f2338", ROSE_GOLD)),
  "armaf-odyssey-homme-edp": guess(SLEEVE, () => mug({ body: "#242127", cap: GUNMETAL, ink: "#d9d6da", foot: GUNMETAL })),
  "armaf-odyssey-homme-white-edition-edp": seen(() => mug({ body: "#f6f6f8", cap: { base: "#5d4a4a", lit: "#d9c6c4", shade: "#2c2024" }, ink: "#3a3034", foot: paint("#b9a8a6") })),
  "armaf-odyssey-mandarin-sky-edp": seen(() => mug({ body: "#5ab4d6", cap: paint("#f27a1f"), ink: "#3a86a8", decor: leather("#5ab4d6") })),
  "armaf-odyssey-mandarin-sky-elixir-edp": seen(() => mug({ body: "#f58a1e", cap: paint("#1f4fb4"), ink: "#ffd9a8", decor: leather("#f58a1e") })),
  "armaf-odyssey-mega-edp": guess(SLEEVE, () => mug({ body: "#2a5fae", cap: STEEL, ink: "#dfe6f2", foot: STEEL })),
  "armaf-odyssey-aqua-edp": seen(() => mug({ body: "#1f9a72", cap: CHAMPAGNE, ink: "#ffffff", decor: fade(62, -176, 0, "#118a5c", "#8fd6d0") + runs("#eafaf2") })),
  "armaf-odyssey-limoni-edp": seen(() => mug({ body: "#bcd62e", cap: paint("#f6c81f"), ink: "#2c3a1c", strap: "#cfe04a", decor: leaves("#5f8f2a") })),
  "armaf-odyssey-candee-edp": seen(() => mug({ body: "#fbf6f4", cap: paint("#f2a0a8"), ink: "#c98a6c", strap: "#f7efec", decor: stripes("#f6c3c8") })),
  "armaf-odyssey-tyrant-edp": seen(() => mug({ body: "#a8641c", cap: paint("#6f8a24"), ink: "#fff3c4", decor: camo("#f0c21f"), foot: paint("#6f8a24") })),
  "armaf-odyssey-dubai-chocolat-edp": seen(() => mug({ body: "#9cc06a", cap: paint("#5a3222"), ink: "#e6b84a", strap: "#4a281c", decor: camo("#86ab55") + [[44, -70], [-48, -30], [30, -30]].map(([x, y]) => shape(circle(x, y, 7), "#f2c62c")).join("") })),

  "afnan-9pm-rebel-edp": seen(() => nine({ panel: "#6f6864", mark: "#c4182c", ball: SMOKE, glass: "#7d1424" })),
  "afnan-9pm-elixir-extrait": seen(() => nine({ panel: "#5b2a1c", mark: "#ecc878", ball: SMOKE, glass: "#1d1719", decor: maze("#2c1512") })),
  "afnan-9pm-night-out-extrait": seen(() => nine({ panel: "#26252a", mark: "#f3f4f7", ball: paint("#2a282e"), glass: "#3a393f", decor: grit("#8d8c94") })),
  "afnan-9pm-pour-femme-edp": seen(() => nine({ panel: "#b98fd0", mark: "#1d1a20", ball: CHROME })),
  "afnan-9am-edp": seen(() => nine({ panel: "#f0dcae", mark: "#b9b3c4", ball: { base: "#d9a06c", lit: "#ffe9d0", shade: "#8a5230" }, glass: "#e3dfee" })),
  "afnan-9am-dive-edp": known(() => nine({ panel: "#174a7a", mark: "#9fd0ea", ball: CHROME, glass: "#2a7fa8" }), "Compared with the small picture of its gift set."),
  "afnan-9am-pour-femme-edp": guess(NINE, () => nine({ panel: "#f3b9c6", mark: "#8a4a5c", ball: CHROME })),
  "afnan-supremacy-silver-edp": seen(() => supremacy({ glass: "#c9cbcf", metal: STEEL, crest: paint("#b4b7bd"), ink: "#ffffff" })),
  "afnan-supremacy-collectors-edition-edp": seen(() => supremacy({ glass: "#d3d2d0", metal: BLACK, crest: paint("#2c2a30"), ink: "#a39f9a", decor: steps(60).map((i) => rect(n(-66 + ((i * 41.3) % 132)), n(-164 + ((i * 67.9) % 162)), 1.4 + (i % 3) * 0.7, 1.8, "#3a373d")).join("") })),
  "afnan-turathi-blue-edp": seen(() => turathi("#1c2650", STEEL, "#d9deea")),
  "afnan-turathi-brown-edp": seen(() => turathi("#8a3d1c", CHAMPAGNE, "#f0cf9a")),
  "afnan-turathi-electric-edp": known(() => turathi("#8fb4ea", ONYX, "#26345c"), "Compared with a picture of it in splashing water; the lower edge is hard to see."),

  "rasasi-hawas-kobra-edp": seen(() => hawas({ top: "#26242a", cap: BLACK, ink: "#a9a7ae" })),
  "rasasi-hawas-ice-edp": seen(() => hawas({ top: "#9a9ed0", bottom: "#33609a", cap: paint("#e9ebe4"), ink: "#ffffff", clear: true })),
  "rasasi-hawas-fire-edp": seen(() => hawas({ top: "#e0243c", bottom: "#3a0c14", cap: BLACK, ink: "#ffffff" })),
  "rasasi-hawas-black-edp": seen(() => hawas({ top: "#1c191e", cap: BLACK, ink: "#c9a86c", clear: true })),
  "rasasi-hawas-elixir-edp": seen(() => hawas({ top: "#dc9c6a", bottom: "#e6ae80", cap: { base: "#c98a5c", lit: "#ffe3cc", shade: "#7d4826" }, ink: "#4a2c1c" })),
  "rasasi-hawas-tropical-edp": seen(() => hawas({ top: "#4fc0a0", bottom: "#8adcc4", cap: paint("#dcdde8"), ink: "#ffffff", clear: true })),
  "rasasi-hawas-malibu-edp": seen(() => hawas({ top: "#12191c", bottom: "#a9d6d9", cap: BLACK, ink: "#e6c79c" })),
  "rasasi-hawas-atlantis-edp": seen(() => hawas({ top: "#1f8a62", bottom: "#24489a", cap: paint("#a3a5ab"), ink: "#c9e6f0" })),
  "rasasi-hawas-for-her-edp": seen(() => hawas({ top: "#f6e3a0", bottom: "#f4dc94", cap: CHAMPAGNE, ink: "#c9a86c", clear: true })),
  "rasasi-la-yuqawam-femme-edp": guess("Drawn on the Tobacco Blaze bottle, which was checked; the colors are guesses.", () => yuqawam("#d9a090", paint("#a3574f"), "#f3d8c0")),
  "rasasi-la-yuqawam-tobacco-blaze-edp": seen(() => yuqawam("#33241f", paint("#3f2824"), "#b0693c")),

  "al-haramain-amber-oud-edp": guess(BLOCK, () => amberOud({ plate: metalPlate("#cf9f5c"), side: "#2b2026", ink: "#2b2026" })),
  "al-haramain-amber-oud-bleu-edition-edp": seen(() => amberOud({ plate: metalPlate("#dba86a"), side: "#1f4fc4", ink: "#1f3a8a" })),
  "al-haramain-amber-oud-carbon-edition-edp": guess(BLOCK, () => amberOud({ plate: metalPlate("#4a4a50"), side: "#dfe3e6", ink: "#c3c8d6" })),
  "al-haramain-amber-oud-ruby-edition-edp": seen(() => amberOud({ plate: metalPlate("#d08a66"), side: "#6d1424", ink: "#8a1c2c" })),
  "al-haramain-amber-oud-tobacco-edition-edp": seen(() => amberOud({ plate: metalPlate("#c98d76"), side: "#efe3dc", ink: "#7d4a3a" })),
  "al-haramain-amber-oud-white-edition-edp": guess(BLOCK, () => amberOud({ plate: metalPlate("#f1ece4"), side: "#ffffff", ink: "#b98a3c", cap: metalPlate("#ece6dc") })),
  "al-haramain-amber-oud-aqua-dubai-extrait": seen(() => amberOud({ plate: metalPlate("#28a9cf"), side: "#c9eef6", ink: "#d9f4fa", cap: metalPlate("#1f78a8") })),
  "al-haramain-amber-oud-dubai-night-extrait": seen(() => amberOud({ plate: metalPlate("#343a86"), side: "#c9cfe6", ink: "#e0a98a", cap: metalPlate("#2f3478") })),
  "al-haramain-laventure-blanche-edp": guess("The cube, window and stepped cap were checked on four sister bottles; the white is taken from the name.", () => laventure(paint("#f0f0ee"), paint("#e6e6e4"), "#c3c8d6", "#dfe6ec")),

  "swiss-arabian-shaghaf-oud-abyad-edp": guess(SHAGHAF, () => shaghaf("#f4eee2", "#c9973a")),
  "swiss-arabian-shaghaf-oud-aswad-edp": guess(SHAGHAF, () => shaghaf("#2a2228")),
  "swiss-arabian-shaghaf-oud-ahmar-edp": seen(() => shaghaf("#a11326")),
  "swiss-arabian-shaghaf-oud-azraq-edp": seen(() => shaghaf("#17375f")),
  "arabian-oud-kalemat-black-edp": guess(SHARED, blackKalemat),
  "fragrance-world-barakkat-rouge-540-edp": guess(BARAKKAT, barakkat("#f8efe2", "#eab47a", "#8a3a1c")),
  "fragrance-world-barakkat-satin-oud-edp": guess(BARAKKAT, barakkat("#f3e6ea", "#c98a96", "#5a2438")),
  "fragrance-world-barakkat-ambre-eve-edp": guess(BARAKKAT, barakkat("#f8ead0", "#d98a35", "#6b3b1c")),
  "french-avenue-liquid-brun-edp": guess("A stately brown bottle in the style of the scent it echoes; the emblem is a plain shield and the metal is from memory.", () => royal("#7a4322", { metal: GOLD, cap: paint("#5a2f18") })),
  "khadlaj-island-extrait": guess("The woven glass, plaque and flared cap were checked on its sisters; this one's teal is only described.", () => island("#0f6f70", "#5cc4b4")),
  "khadlaj-island-dreams-extrait": seen(() => island("#23282f", "#6f9aa8")),
  "khadlaj-island-vanilla-dunes-extrait": seen(() => island("#33262c", "#c9713f")),
  "bharara-king-edp": known(() => king("#3a2327", paint("#5b2f2c")), "Drawn as the dark 100 ml bottle; the 200 ml size is grey with a rose gold cap."),
  "bharara-king-parfum": guess("The bottle was checked on the King EDP; the Parfum's own colors are from memory.", () => king("#221c28", GOLD, "#17131a", "#e6c06a")),
  "rayhaan-lion-edp": guess("A raised lion on the front is described, in pewter or antique copper; the bottle color is a guess.", () => lion("#2f2a30", paint("#b0764c"), paint("#3a3238"))),

  "al-rehab-choco-musk-oil": rollOn("#c98a4a", paint("#7a4526"), "#ffe5a0"),
  "al-rehab-french-coffee-oil": rollOn("#8a5228", paint("#4a2a1c"), "#ffe5a0"),
  "al-rehab-silver-oil": rollOn("#f0e6c0", STEEL),
  "al-rehab-golden-oil": rollOn("#e0b045", GOLD),
  "al-rehab-golden-sand-oil": rollOn("#e2b868", paint("#e3c68c")),
  "al-rehab-soft-oil": rollOn("#f0d9a0", paint("#f0b6c6")),
  "al-rehab-lord-oil": rollOn("#dfae55", paint("#2a3f78"), "#ffe5a0"),
  "al-rehab-dakar-oil": rollOn("#d9b45a", paint("#2f6b45"), "#ffe5a0"),
  "al-rehab-aroosah-oil": rollOn("#e6b860", paint("#b0243a"), "#ffe5a0"),

  "maison-alhambra-woody-oud-edp": guess("Drawn as Dark Aoud, which was compared and seems to be the same scent under a later name.", () => duo("#ece6c4", "#1f1b1e", GUNMETAL)),
  "maison-alhambra-toscano-leather-edp": guess(ECHO, () => duo("#d9a05c", "#3f2218", paint("#7a5a48"))),
  "maison-alhambra-salvo-intense-edp": known(() => salvo("#101a30", "#9fc0de"), "Compared with the 30 ml size."),
  "maison-alhambra-glacier-bold-edp": guess(ECHO, () => glacier("#18254a", "#5f86bc", GOLD)),
  "maison-alhambra-kismet-angel-edp": guess(ECHO, () => kismet("#d9923a", "#8f5a12")),
};
