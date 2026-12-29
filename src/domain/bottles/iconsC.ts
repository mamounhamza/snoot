import { curved, designerB, facet, pair, sides } from "./designerB";
import { daisy, designerC, replica, studs } from "./designerC";
import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, line, type Material, mirrored, mix, n, oval, PAPER, paint, place, polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { sample } from "./sample";

// ---- Reusing a bottle that is already drawn ----

type Swap = Record<string, string>;
const recolored = (drawing: string, swap: Swap) => drawing.replace(/#[0-9a-f]{6}/g, (color) => swap[color] ?? color);

/** A flanker: the same bottle with some colors exchanged. `front` only counts for what is drawn on the body. */
function flanker(original: Drawing, swap: Swap, front: Swap = {}): Portrait {
  const p = original.draw();
  const change = (part?: string) => part && recolored(part, swap);
  return { ...p, glass: recolored(p.glass, swap), liquid: change(p.liquid), behind: change(p.behind), over: change(p.over), front: p.front && recolored(p.front, { ...swap, ...front }) };
}

/** A flanker of a cut-glass bottle: every color except `keep` moves to the same brightness between dark, middle and light. */
function toned(original: Drawing, [dark, middle, light]: readonly [string, string, string], keep: readonly string[] = []): Portrait {
  const p = original.draw();
  const colors = [p.glass, p.behind, p.front, p.over].join("").match(/#[0-9a-f]{6}/g) ?? [];
  const swap = Object.fromEntries(colors.filter((color) => !keep.includes(color)).map((color) => {
    const bright = [1, 3, 5].reduce((sum, at, i) => sum + parseInt(color.slice(at, at + 2), 16) * [0.3, 0.59, 0.11][i], 0) / 255;
    return [color, bright < 0.5 ? mix(dark, middle, bright * 2) : mix(middle, light, bright * 2 - 1)];
  }));
  return flanker(original, swap);
}

const explorer = designerC["montblanc-explorer-edp"], luna = designerC["prada-luna-rossa-carbon-edt"], lhomme = designerC["prada-lhomme-edt"];
const million = sample["rabanne-1-million-edt"], alien = designerB["mugler-alien-edp"], angel = designerB["mugler-angel-edp"];
const CLAWS = ["#dba53a", "#ffe5a0", "#8f5a12", "#f0c463", "#a86d1c", "#fff0c2"], SILVERS = ["#c3c8d6", "#ffffff", "#747b93"];

const lunaRossa = (face: string, sheen: string, glass: string, foot: string, ink = "#e6e8ef") =>
  flanker(luna, { "#aeb4c0": glass }, { "#2a2730": face, "#4b4854": sheen, "#17141b": foot, "#e6e8ef": ink, "#c3c8d6": ink });

/** The gold bar in another alloy. */
const bar = (face: string, edge: string, dark: string, metal: Material = GOLD, extra = ""): Portrait => {
  const p = flanker(million, { "#e0a62f": edge, "#8f5a12": dark, "#c98a1d": mix(edge, dark, 0.4) }, { "#f3c455": face });
  return { ...p, behind: collar(20, -168, -146, metal) + solid(box(24, -186, -160, 3), metal, 24), front: p.front + extra };
};

const invictus = (glass: string, juice: string, lit: string, shade: string, swap: Swap = {}) =>
  flanker(designerB["rabanne-invictus-edt"], { "#e4eff5": glass, "#b5dcea": juice, "#9db9c8": shade, "#b9ced9": shade, ...swap }, { "#ffffff": lit });

/** The For Her slab: a colored cell inside thick clear glass. */
const forHer = (cell: string, cap: string, ink: string) => {
  const metal = paint(cap);
  return flanker(designerC["narciso-rodriguez-for-her-edt"], { "#17111c": cell, "#3d3445": mix(cell, "#ffffff", 0.3), "#f3b9c6": ink, "#211a26": metal.base, "#5d5566": metal.lit, "#0f0a13": metal.shade });
};

// ---- Small parts ----

const slabAt = (x: number, half: number, top: number, bottom: number, radius: number) =>
  polygon([[x + half, top, radius], [x + half, bottom, radius], [x - half, bottom, radius], [x - half, top, radius]]);

const burst = (x: number, y: number, far: number, near: number, round = 1) => polygon(Array.from({ length: 10 }, (_, i) => {
  const [turn, reach] = [(i * Math.PI) / 5, i % 2 ? near : far];
  return [n(x + Math.sin(turn) * reach), n(y - Math.cos(turn) * reach), round] as const;
}));

/** A ring of broad petals. */
const petals = (x: number, y: number, size: number, count: number, color: string, turn = 0) => place(
  Array.from({ length: count }, (_, i) => `<g transform="rotate(${n((i * 360) / count)})">${shape(oval(0, -size * 0.56, size * 0.36, size * 0.44), i % 2 ? color : mix(color, INK, 0.12))}</g>`).join(""), x, y, turn);

const tintedDaisy = (x: number, y: number, size: number, turn: number, petal: string, heart = "#f0bd48") =>
  recolored(daisy(x, y, size, turn), { "#ffffff": petal, "#eee7ec": mix(petal, INK, 0.1), "#f0bd48": heart });

const collar = (half: number, top: number, bottom: number, metal: Material) => solid(box(half, top, bottom, 2), metal, half);

const known = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: () => Portrait): Drawing => ({ sure: false, note, draw });
/** A flanker is no more certain than the bottle it borrows. */
const like = ({ sure, note }: Drawing, draw: () => Portrait): Drawing => ({ sure, note, draw });

// ---- Marc Jacobs ----

/** A ball of tinted glass with lace daisies laid over it. */
const daisyDream = (): Portrait => ({
  body: `M-34 0A78 78 0 1 1 34 0Z`, half: 78, top: -148, glass: "#cfe4f4", opacity: 0.94,
  inner: `M-30 -12A67 67 0 1 1 30 -12Z`, liquid: "#a9d0ec", fill: -118,
  behind: collar(22, -166, -142, STEEL),
  front: [[-46, -58, 27, 8], [4, -34, 25, 30], [50, -66, 27, 0], [2, -92, 26, 16], [-44, -112, 19, 40], [44, -118, 19, 20]].map(([x, y, size, turn]) => tintedDaisy(x, y, size, turn, "#ffffff", "#dfeaf4")).join(""),
  over: daisy(-27, -186, 25, 12) + daisy(27, -184, 25, 32) + daisy(0, -212, 30, 0),
  shine: false,
});

/** The taller Eau So Fresh bottle with a loose bunch of colored flowers. */
const eauSoFresh = (glass: string, juice: string, flowers: readonly string[]): Portrait => ({
  body: box(54, -164, 0, 20, 16), half: 54, top: -164, inner: box(43, -152, -18, 14), glass, opacity: 0.88, liquid: juice, fill: -130,
  behind: collar(22, -182, -158, GOLD) + solid(box(33, -212, -176, 8, 3), GOLD, 33),
  front: print(-92, [28], "#8f5a12", 7) + print(-77, [36], "#8f5a12", 3),
  over: tintedDaisy(-32, -210, 25, 10, flowers[0]) + tintedDaisy(33, -208, 25, 30, flowers[1]) + tintedDaisy(-12, -236, 24, 22, flowers[2]) + tintedDaisy(17, -234, 24, 0, flowers[3]) + tintedDaisy(1, -207, 23, 15, flowers[4]),
});

/** One oversized daisy on a chunky round-shouldered bottle. */
const bigDaisy = (glass: string, juice: string): Portrait => ({
  body: box(74, -138, 0, 40, 30), half: 74, top: -138, inner: box(61, -126, -18, 32, 22), glass, opacity: 0.88, liquid: juice, fill: -104,
  behind: collar(28, -160, -132, GOLD) + rect(-28, -150, 56, 3, GOLD.shade),
  front: print(-72, [30], "#8f5a12", 7) + print(-57, [38], "#8f5a12", 3), over: daisy(0, -202, 56, 0), shine: "M-58 -98V-56",
});

/** The round spotted bottle with butterfly wings around its cap. */
const spotted = (glass: string, lit: string, dot: string, cap: Material): Portrait => ({
  body: `M-40 0A76 70 0 1 1 40 0Z`, half: 76, top: -129, glass,
  behind: sides((s) => shape(`M${s * 8} -146C${s * 26} -206 ${s * 74} -224 ${s * 88} -200C${s * 98} -178 ${s * 60} -150 ${s * 8} -146Z`, s < 0 ? lit : glass)
    + shape(`M${s * 8} -146C${s * 50} -158 ${s * 84} -150 ${s * 78} -130C${s * 70} -112 ${s * 30} -122 ${s * 8} -146Z`, mix(glass, INK, 0.2)) + shape(circle(s * 66, -192, 9), dot) + shape(circle(s * 42, -174, 6), dot) + shape(circle(s * 58, -136, 6), dot)) + collar(17, -150, -122, cap),
  front: shape("M-90 -140H-10Q-62 -90 -50 0H-90Z", lit, 0.4) + [[-44, -84, 13], [-4, -104, 11], [36, -88, 14], [-20, -46, 15], [22, -40, 12], [60, -52, 10], [-62, -44, 9]].map(([x, y, r]) => shape(circle(x, y, r), dot)).join(""),
  over: solid(circle(0, -174, 25), cap, 25) + shape(circle(-9, -184, 5), "#ffffff", 0.8), shine: "M-62 -82V-62",
});

const perfect = (juice: string, metal: Material, charms: readonly [string, string, string]): Portrait => ({
  body: box(68, -146, 0, 12), half: 68, top: -146, inner: box(56, -134, -20, 7), glass: "#fdf4f2", liquid: juice, fill: -118,
  behind: collar(22, -166, -140, metal) + solid(box(40, -178, -160, 6), metal, 40),
  front: print(-82, [38], INK, 9) + print(-66, [22], INK, 4) + rect(-68, -10, 136, 3, "#ffffff"),
  over: place(solid(slabAt(0, 17, -34, 0, 4), paint(charms[0]), 17) + [[-8, -26], [8, -8], [0, -17]].map(([x, y]) => shape(circle(x, y, 3.2), INK)).join(""), -28, -176, -12)
    + solid(circle(27, -196, 21), paint(charms[1]), 21, 27) + [[20, -204], [34, -200], [24, -188], [38, -186]].map(([x, y]) => shape(circle(x, y, 3), PAPER)).join("")
    + tintedDaisy(1, -226, 25, 0, charms[2], metal.base) + line(circle(-37, -222, 10), metal.shade, 6) + line(circle(-37, -222, 10), metal.lit, 3),
});

// ---- Moschino ----

/** The glass teddy bear. Its head is the cap. */
function bear(glass: string, lit: string, dark: string, eyes = dark): Portrait {
  const limb = (path: string) => shape(path, glass) + line(path, dark, 2.5, 0.55);
  return {
    body: oval(0, -72, 52, 60) + sides((s) => oval(s * 40, -25, 30, 25) + oval(s * 56, -92, 18, 36) + circle(s * 41, -228, 21)) + oval(0, -183, 60, 52), half: 72, top: -249, glass,
    front: shape(oval(-6, -70, 32, 42), lit, 0.45) + sides((s) => limb(oval(s * 56, -92, 18, 36)) + limb(oval(s * 40, -25, 30, 25)) + shape(oval(s * 42, -23, 16, 14), lit, 0.6) + shape(circle(s * 41, -228, 11), lit, 0.6))
      + limb(oval(0, -183, 60, 52)) + shape("M-50 -190Q-44 -226 -8 -228Q-36 -210 -38 -180Z", lit, 0.8)
      + shape(oval(0, -166, 25, 19), lit, 0.75) + shape(oval(0, -175, 9, 6.5), eyes) + line("M0 -169V-160M-10 -158Q0 -150 10 -158", eyes, 3) + sides((s) => shape(circle(s * 24, -193, 6), eyes) + shape(circle(s * 24 - 2, -195, 2), "#ffffff")),
    over: solid(box(27, -137, -126, 4), STEEL, 27), shine: false,
  };
}

/** The comic-strip lady: a slim dress for a bottle and a head with a bun for a cap. */
const lady = (dress: string, blouse: string): Portrait => ({
  body: mirrored([[17, -172, 6], [34, -164, 12], [27, -112, 16], [52, 0, 12]]), half: 52, top: -172, glass: dress,
  behind: rect(-6, -188, 12, 24, "#e2ae90"),
  front: rect(-60, -180, 120, 66, blouse) + rect(-60, -116, 120, 7, PAPER) + [-152, -134].map((y) => shape(circle(0, y, 3.5), PAPER)).join("") + rect(-60, -14, 120, 5, blouse) + shape("M-24 -109H-6L-22 -14H-46Z", "#ffffff", 0.22),
  over: shape(circle(0, -248, 13), BLACK.base) + shape(oval(0, -212, 28, 30), BLACK.base) + shape(oval(0, -205, 20, 23), "#f6cdb2") + shape("M-21 -208Q-16 -230 0 -231Q16 -230 21 -208Q10 -222 0 -222Q-10 -222 -21 -208Z", BLACK.base)
    + sides((s) => shape(circle(s * 8, -206, 2.6), INK)) + shape(oval(0, -192, 6, 3), "#d02a34") + shape("M-4 -170L-20 -180V-160ZM4 -170L20 -180V-160Z", "#d02a34") + shape(circle(0, -170, 4.5), "#8f1722"),
  shine: false,
});

/** The window-cleaner bottle with its trigger. */
const cleaner = (): Portrait => ({
  body: mirrored([[17, -178, 3], [19, -160, 10], [56, -128, 26], [50, -84, 30], [58, -46, 20], [58, 0, 12]]), half: 58, top: -178,
  inner: mirrored([[11, -170, 3], [13, -154, 10], [46, -122, 22], [41, -84, 26], [48, -44, 16], [48, -12, 7]]), glass: "#dff1f8", liquid: "#6cc3ea", fill: -146,
  behind: rect(-3, -180, 6, 170, "#ffffff"),
  front: shape(box(41, -108, -30, 6), PAPER) + rect(-41, -98, 82, 24, "#e5397f") + print(-91, [30], PAPER, 9) + print(-64, [28, 20, 25], INK, 4, 5),
  over: solid(box(23, -196, -172, 3), paint("#f2f4f6"), 23) + ribs(23, -194, -174, 8, "#8f9bb0", 0.7) + shape("M-26 -214L-44 -212C-42 -190 -50 -178 -60 -166L-51 -160C-36 -172 -28 -190 -20 -206Z", "#2f86c4")
    + solid(polygon([[-58, -246, 4], [24, -252, 14], [44, -222, 8], [40, -206, 4], [18, -194, 3], [-18, -194, 3], [-22, -216, 6], [-58, -222, 3]]), paint("#f2f4f6"), 48) + solid(slabAt(-64, 8, -248, -220, 2), paint("#2f86c4"), 8, -64) + line("M-46 -236H18", "#8f9bb0", 2),
});

// ---- Mugler ----

/** The rubber-clad flask with a steel star set into it. */
const aMen = (rubber: string, window: string): Portrait => ({
  body: mirrored([[28, -222, 8], [50, -204, 18], [57, -120, 60], [50, 0, 12]]), half: 57, top: -222, glass: rubber,
  behind: solid(box(23, -254, -216, 6, 2), STEEL, 23) + rect(-23, -228, 46, 3, STEEL.shade),
  front: line(mirrored([[23, -214, 8], [43, -198, 14], [49, -120, 50], [43, -10, 8]]), mix(rubber, "#ffffff", 0.35), 2) + shape(burst(3, -122, 47, 20, 3), mix(rubber, INK, 0.6)) + solid(burst(0, -125, 47, 20, 3), STEEL, 44) + shape(burst(0, -125, 32, 13, 2), window) + facet([[0, -157], [0, -125], [-30, -135], [-8, -136]], "#ffffff", 0.45)
    + rect(-60, -16, 120, 16, STEEL.base) + rect(-60, -16, 120, 3, "#ffffff"),
  shine: "M-42 -186V-156",
});

/** A round pebble of glass with a star frozen inside a steel ring. */
const pebble = (): Portrait => ({
  body: "M-36 0A92 92 0 1 1 36 0Z", half: 92, top: -177, glass: "#c3c8d6",
  behind: solid(box(17, -214, -170, 4, 2), STEEL, 17) + collar(24, -186, -170, STEEL),
  front: shape(circle(0, -85, 78), STEEL.shade) + shape(circle(0, -85, 74), "#f3cbbd") + shape("M-74 -85A74 74 0 0 1 10 -158L-46 -24A74 74 0 0 1 -74 -85Z", "#fdeae2", 0.8)
    + shape(burst(3, -82, 60, 26, 3), "#c88470") + shape(burst(0, -85, 60, 26, 3), "#e6a591") + Array.from({ length: 5 }, (_, i) => place(facet([[0, 0], [0, -58], [-15.3, -21]], "#fff1ea", 0.85), 0, -85, i * 72)).join(""),
  shine: false,
});

/** An emerald heart held by golden fingers. */
const aura = (): Portrait => ({
  body: "M-30 0C-60 -26 -92 -82 -92 -128C-92 -176 -58 -196 -34 -194Q-12 -192 0 -172Q12 -192 34 -194C58 -196 92 -176 92 -128C92 -82 60 -26 30 0Z", half: 92, top: -194, glass: "#178a5c",
  behind: solid(box(16, -222, -168, 5, 2), GOLD, 16),
  front: pair([[0, -172], [34, -196], [70, -140], [36, -128], [0, -146]], "#5fd3a0", "#1f9c6b") + pair([[34, -196], [96, -190], [96, -100], [70, -140]], "#35b482", "#0f6e49") + pair([[70, -140], [96, -100], [40, 0], [30, -50], [36, -128]], "#2ba577", "#0b5a3b")
    + facet([[0, -146], [-36, -128], [-30, -50], [0, -22]], "#4cc592") + facet([[0, -146], [36, -128], [30, -50], [0, -22]], "#14805a") + pair([[0, -22], [30, -50], [40, 4], [0, 4]], "#1d9366", "#0d5f40"),
  over: sides((s) => line(`M${s * 3} -190C${s * 14} -150 ${s * 42} -138 ${s * 50} -92`, s < 0 ? GOLD.base : GOLD.shade, 9) + line(`M${s * 2} -188C${s * 12} -148 ${s * 40} -136 ${s * 48} -92`, s < 0 ? GOLD.lit : GOLD.base, 3) + shape(circle(s * 50, -90, 6), s < 0 ? GOLD.lit : GOLD.base))
    + line("M0 -190V-74", GOLD.base, 9) + line("M-2 -190V-74", GOLD.lit, 3) + shape(circle(0, -72, 6), GOLD.base) + collar(22, -196, -180, GOLD),
  shine: false,
});

/** Pink glass under a silver totem of faces, tied with a chain. */
const womanity = (): Portrait => ({
  body: box(62, -154, 0, 16, 12), half: 62, top: -154, inner: box(51, -142, -18, 10), glass: "#fbdcd8", opacity: 0.9, liquid: "#f29a98", fill: -126,
  behind: collar(24, -176, -148, STEEL) + solid(mirrored([[14, -256, 10], [32, -240, 8], [28, -216, 4], [42, -204, 8], [42, -172, 5]]), STEEL, 42)
    + [[0, -232, 11], [-20, -192, 10], [20, -192, 10]].map(([x, y, r]) => shape(oval(x, y, r, r * 1.2), STEEL.shade) + shape(oval(x - 1, y - 1, r - 2.5, r), "#eef1f6") + rect(x - 5, y - 3, 3, 2.5, INK) + rect(x + 1.5, y - 3, 3, 2.5, INK) + rect(x - 3, y + 4, 5, 2, INK)).join("")
    + rect(-26, -213, 52, 3, STEEL.shade),
  front: rect(-62, -12, 124, 3, "#ffffff"),
  over: Array.from({ length: 11 }, (_, i) => { const x = -50 + i * 10; return line(oval(x, -154 + 34 * (1 - (x / 50) ** 2), 6, 4), i % 2 ? STEEL.base : STEEL.shade, 2.5); }).join("") + line(circle(0, -102, 13), STEEL.shade, 6) + line(circle(-0.5, -102.5, 13), STEEL.lit, 3),
});

// ---- Narciso, Miu Miu, Montblanc ----

/** The Narciso cube: a lacquered block inside thick clear glass. */
const cube = (color: string, ink = INK): Portrait => ({
  body: box(80, -160, 0, 5), half: 80, top: -160, glass: "#f1f3f6", opacity: 0.94,
  behind: collar(22, -176, -156, STEEL) + solid(box(38, -222, -172, 3, 1), paint(color), 38),
  front: shape(box(65, -146, -22, 3), mix(color, INK, 0.16)) + shape(box(63, -144, -24, 2), color) + facet([[-63, -144], [16, -144], [-63, -56]], "#ffffff", 0.28) + rect(-80, -14, 160, 14, "#c3cad6") + rect(-80, -15, 160, 3, "#ffffff") + line("M-80 0L-65 -22M80 0L65 -22", "#a4aabd", 2) + print(-96, [40], ink, 5) + print(-82, [22], ink, 4),
  shine: false,
});

/** Gathered leather in glass, with a see-through disc on top. */
const matelasse = (glass: string, disc: string): Portrait => ({
  body: box(78, -146, 0, 26, 22), half: 78, top: -146, glass,
  behind: solid(circle(0, -204, 44), paint(disc), 44) + shape(circle(-2, -206, 31), mix(disc, "#ffffff", 0.2)) + print(-212, [20, 13], PAPER, 6, 5) + collar(24, -164, -140, BLACK),
  front: studs(78, -146, 0, 4, 6, mix(glass, "#ffffff", 0.6), mix(glass, INK, 0.3)) + shape(box(34, -86, -56, 4), BLACK.base) + print(-77, [24], GOLD.lit, 5) + print(-67, [14], GOLD.lit, 3),
  shine: false,
});

/** The Legend flask: glossy curves and a steel neck. */
const legend = (color: string, ink = "#eef1f6"): Portrait => {
  const inside = curved([[24, -178], [48, -160], [58, -118], [56, -60], [44, -12]]);
  return {
    body: curved([[30, -188], [56, -168], [68, -120], [66, -56], [52, 0]]), half: 68, top: -188, glass: color,
    behind: collar(28, -206, -182, STEEL) + rect(-28, -197, 56, 3, STEEL.shade) + solid(box(31, -250, -200, 6, 2), paint(color), 31) + rect(-31, -212, 62, 5, STEEL.base) + rect(-31, -212, 62, 1.5, "#ffffff"),
    front: line(inside, mix(color, "#ffffff", 0.45), 2, 0.7) + clipped(inside, shape("M-70 -190H6Q-46 -110 -30 0H-70Z", "#ffffff", 0.16)) + print(-104, [36], ink, 8) + print(-88, [20], ink, 4) + rect(-80, -9, 160, 3, STEEL.base), shine: "M-50 -138V-92",
  };
};

// ---- Nina Ricci, Oscar ----

const apple = (glass: string, metal: Material): Portrait => ({
  body: "M0 -150C14 -174 92 -178 92 -98C92 -38 56 0 32 0C20 0 12 -5 0 -5C-12 -5 -20 0 -32 0C-56 0 -92 -38 -92 -98C-92 -178 -14 -174 0 -150Z", half: 92, top: -165, glass,
  behind: solid(box(14, -200, -146, 3), metal, 14),
  front: shape("M-92 -98C-92 -178 -14 -174 0 -150C-40 -146 -62 -96 -40 0H-92Z", mix(glass, "#ffffff", 0.45), 0.6) + shape("M92 -98C92 -38 56 0 32 0H20C62 -40 70 -100 46 -170H92Z", mix(glass, INK, 0.4), 0.45) + print(-84, [32], PAPER, 7) + print(-70, [16], PAPER, 4),
  over: solid(mirrored([[13, -246, 8], [17, -196, 3]]), metal, 17) + sides((s) => shape(`M${s * 8} -182C${s * 20} -222 ${s * 58} -228 ${s * 80} -214C${s * 68} -184 ${s * 38} -168 ${s * 8} -182Z`, s < 0 ? metal.base : metal.shade) + shape(`M${s * 8} -182C${s * 20} -222 ${s * 58} -228 ${s * 80} -214C${s * 54} -210 ${s * 30} -200 ${s * 8} -182Z`, s < 0 ? metal.lit : metal.base)
    + line(`M${s * 32} -198L${s * 40} -184M${s * 50} -207L${s * 58} -194`, metal.shade, 2)) + collar(24, -182, -168, metal),
  shine: "M-72 -120V-78",
});

/** Swirled crystal with two frosted doves for a stopper. */
const doves = (): Portrait => {
  const body = curved([[17, -138], [44, -128], [68, -92], [72, -56], [58, -18], [40, 0]]);
  const frost = ["#f7fafd", "#c6d3e2"];
  return {
    body, half: 72, top: -138, glass: "#f7dc93", opacity: 0.96, behind: collar(15, -158, -132, GOLD),
    front: [-72, -44, -16, 12, 40, 68].map((x) => shape(`M${x} 0C${x + 34} -40 ${x - 34} -84 ${x * 0.4} -140H${n(x * 0.4 + 5)}C${x - 22} -84 ${x + 46} -40 ${x + 13} 0Z`, "#fff6da", 0.85) + line(`M${x + 14} 0C${x + 47} -40 ${x - 21} -84 ${n(x * 0.4 + 6)} -140`, "#c8943a", 2, 0.8)).join(""),
    over: sides((s) => { const tone = s < 0 ? frost[0] : frost[1]; return shape(`M${s * 6} -160C${s * 22} -196 ${s * 34} -252 ${s * 92} -258C${s * 90} -246 ${s * 94} -240 ${s * 84} -232C${s * 88} -224 ${s * 82} -216 ${s * 72} -212C${s * 74} -200 ${s * 62} -190 ${s * 46} -188C${s * 38} -170 ${s * 22} -160 ${s * 6} -160Z`, tone)
      + line(`M${s * 84} -232Q${s * 58} -226 ${s * 42} -200M${s * 72} -212Q${s * 54} -208 ${s * 38} -190`, "#8fa3bb", 2) + shape(`M0 -156C${s * 4} -178 ${s * 4} -196 ${s * 8} -210A9 9 0 0 1 ${s * 24} -210L${s * 32} -205L${s * 23} -202C${s * 26} -180 ${s * 20} -160 0 -156Z`, mix(tone, "#8fa3bb", 0.22)) + shape(circle(s * 17, -210, 1.8), INK); }) + collar(20, -162, -150, GOLD),
    shine: false,
  };
};

const oscar = (): Portrait => ({
  body: curved([[18, -158], [30, -146], [58, -104], [68, -58], [58, -16], [42, 0]]), half: 68, top: -158, inner: curved([[12, -150], [24, -138], [49, -100], [57, -58], [48, -22], [34, -14]]), glass: "#faf1dd", opacity: 0.92, liquid: "#e9b45c", fill: -128,
  behind: collar(17, -176, -152, GOLD),
  front: sides((s) => line(`M${s * 8} -158C${s * 34} -104 ${s * 38} -50 ${s * 22} 0M${s * 12} -158C${s * 56} -104 ${s * 58} -50 ${s * 38} 0`, "#fff8e6", 3, 0.75)) + line("M0 -158V0", "#fff8e6", 3, 0.75),
  over: petals(0, -212, 48, 6, "#dfe9f2") + petals(0, -212, 32, 6, "#f7fbfe", 30) + shape(circle(0, -212, 9), "#a9bccd") + shape(circle(-2, -214, 5), "#ffffff"), shine: false,
});

// ---- Prada ----

/** The rounded triangle with the small black triangle on its face. */
const paradoxe = (glass: string, juice: string): Portrait => ({
  body: mirrored([[27, -190, 8], [98, 0, 26]]), half: 94, top: -190, inner: mirrored([[20, -178, 5], [80, -15, 18]]), glass, opacity: 0.9, liquid: juice, fill: -154,
  behind: collar(22, -206, -184, GOLD) + solid(box(29, -248, -200, 5, 2), BLACK, 29) + rect(-29, -206, 58, 3, GOLD.base),
  front: facet([[27, -190], [96, 0], [70, 0], [10, -190]], mix(juice, INK, 0.3), 0.3) + rect(-104, -10, 208, 3, "#ffffff", 0.8) + shape(polygon([[-37, -96, 4], [37, -96, 4], [0, -34, 4]]), STEEL.base) + shape(polygon([[-32, -93, 3], [32, -93, 3], [0, -39, 3]]), BLACK.base) + print(-86, [17, 10], "#eef1f6", 4, 4),
  shine: "M-31 -142L-54 -78",
});

// ---- Rabanne ----

/** The cut diamond, with juice glowing through the facets. */
const gem = (dark: string, middle: string, light: string, metal: Material): Portrait => {
  const [low, high] = [mix(dark, middle, 0.5), mix(middle, light, 0.5)];
  return {
    body: mirrored([[56, -186, 2], [96, -138, 3], [92, -118, 2], [40, 0, 4]]), half: 96, top: -186, glass: middle,
    behind: collar(20, -204, -182, metal) + solid(box(30, -240, -198, 4, 2), metal, 30) + ribs(30, -236, -206, 8, metal.shade, 0.5),
    front: facet([[-32, -186], [32, -186], [48, -130], [-48, -130]], light) + facet([[4, -186], [32, -186], [48, -130], [22, -130]], high) + pair([[32, -186], [58, -188], [98, -138], [48, -130]], high, low) + pair([[98, -138], [92, -118], [48, -130]], light, dark)
      + facet([[-48, -130], [48, -130], [0, -62]], middle) + facet([[-48, -130], [0, -130], [0, -62]], high) + pair([[48, -130], [92, -118], [50, -54], [0, -62]], middle, low) + pair([[92, -118], [40, 4], [50, -54]], high, dark) + pair([[0, -62], [50, -54], [40, 4], [0, 4]], low, dark) + facet([[0, -62], [22, 0], [-22, 0]], middle),
    shine: "M-66 -152L-50 -170",
  };
};

/** The stubby robot with a visor for a face. */
const robot = (metal: Material, glow: string): Portrait => ({
  body: slabAt(0, 48, -152, -44, 16) + sides((s) => slabAt(s * 24, 19, -58, 0, 8) + slabAt(s * 64, 13, -142, -70, 12)) + slabAt(0, 52, -250, -162, 38), half: 70, top: -250, glass: metal.base,
  behind: solid(box(24, -168, -146, 2), paint(metal.shade), 24) + ribs(24, -166, -148, 6, metal.lit, 0.6),
  front: shape("M-54 -252H-14Q-36 -210 -34 -160H-54Z", metal.lit, 0.65) + shape(box(41, -228, -186, 18), INK) + sides((s) => shape(oval(s * 18, -207, 8, 9), glow) + shape(circle(s * 18 - 2, -210, 2.5), "#ffffff")) + rect(-14, -178, 28, 4, metal.shade)
    + shape(box(33, -138, -76, 8), metal.shade) + shape(box(30, -135, -79, 6), mix(metal.base, metal.lit, 0.6)) + shape(circle(0, -112, 13), metal.shade) + shape(circle(-1, -113, 9), glow) + print(-90, [18], metal.shade, 4)
    + line("M-48 -62H48", metal.shade, 3) + sides((s) => line(`M${s * 50} -140V-72`, metal.shade, 3) + rect(s * 64 - 14, -96, 28, 3, metal.shade) + shape(circle(s * 64, -78, 5), metal.shade) + rect(s * 24 - 20, -16, 40, 3, metal.shade)) + rect(-1.5, -60, 3, 60, metal.shade),
  over: sides((s) => solid(slabAt(s * 56, 6, -222, -192, 3), metal, 6, s * 56)), shine: false,
});

/** The robot lady in a chain-mail dress of metal discs. */
const chainDress = (): Portrait => {
  const dress = curved([[27, -168], [32, -150], [22, -122], [44, -82], [60, -26], [58, 0]]);
  const mail = Array.from({ length: 8 }, (_, row) => Array.from({ length: 11 }, (_, i) => {
    const [x, y] = [-70 + i * 14 + (row % 2) * 7, -112 + row * 15];
    return shape(circle(x, y, 7.2), row % 2 ? "#e8ebf2" : "#c3c8d6") + shape(circle(x + 1, y + 1, 3), "#f0b7a2");
  }).join("")).join("");
  return {
    body: dress, half: 60, top: -168, glass: "#8f96aa", behind: solid(box(8, -186, -162, 1), STEEL, 8),
    front: rect(-60, -170, 120, 50, STEEL.base) + sides((s) => shape(circle(s * 13, -146, 10), "#e8ebf2") + line(`M${s * 23} -168L${s * 6} -124`, STEEL.shade, 2)) + mail + rect(-60, -124, 120, 6, GOLD.base),
    over: sides((s) => line(`M${s * 29} -160Q${s * 56} -140 ${s * 48} -112L${s * 34} -98`, s < 0 ? "#e8ebf2" : STEEL.shade, 9) + shape(circle(s * 29, -160, 8), s < 0 ? "#ffffff" : STEEL.base) + shape(circle(s * 48, -112, 6), STEEL.base))
      + solid(mirrored([[20, -250, 18], [27, -222, 14], [16, -182, 12]]), STEEL, 27) + shape(box(30, -226, -208, 8), INK) + shape("M-25 -223H-8L-14 -211H-25Z", "#8f96aa") + rect(-6, -196, 12, 3.5, "#c9566a") + sides((s) => shape(circle(s * 29, -200, 4), GOLD.base)),
    shine: false,
  };
};

/** A disc of glass crowned with metal laurel. */
const laurel = (glass: string, juice: string, metal: Material): Portrait => ({
  body: "M-44 0A84 84 0 1 1 44 0Z", half: 84, top: -155, inner: "M-38 -14A70 70 0 1 1 38 -14Z", glass, opacity: 0.92, liquid: juice, fill: -108,
  behind: collar(24, -176, -148, metal) + solid(box(30, -214, -168, 5, 2), metal, 30) + rect(-30, -178, 60, 3, metal.shade),
  front: print(-74, [36], metal.shade, 7) + print(-59, [18], metal.shade, 4),
  over: sides((s) => line(`M${s * 12} -163Q${s * 62} -156 ${s * 84} -98`, metal.shade, 4) + [[24, -164, 62], [44, -156, 74], [62, -140, 96], [76, -120, 116], [85, -97, 134]].map(([x, y, turn], i) =>
    place(shape("M0 14C-12 4 -10 -12 0 -22C10 -12 12 4 0 14Z", s < 0 ? metal.base : metal.shade) + shape("M0 14C-12 4 -10 -12 0 -22Z", s < 0 ? metal.lit : metal.base), s * x, y, s * (turn - (i % 2) * 24))).join("")) + collar(26, -170, -156, metal),
  shine: "M-62 -86V-58",
});

/** A square flacon with a golden snake wound around its neck. */
const snake = (glass: string, juice: string, ink: string): Portrait => {
  const coil = "M58 -92C74 -118 66 -148 30 -152C-8 -156 -52 -150 -50 -170C-48 -188 34 -170 38 -190C40 -204 -10 -200 -24 -190";
  return {
    body: box(68, -160, 0, 9), half: 68, top: -160, inner: box(57, -148, -18, 5), glass, opacity: 0.94, liquid: juice, fill: -128,
    behind: collar(24, -206, -154, GOLD) + solid(box(33, -248, -202, 4, 2), GOLD, 33) + rect(-33, -211, 66, 3, GOLD.shade), front: print(-84, [38], ink, 9) + print(-68, [22], ink, 4) + rect(-68, -10, 136, 3, "#ffffff", 0.6),
    over: line(coil, GOLD.shade, 13) + line(coil, GOLD.base, 9.5) + line(coil, GOLD.lit, 2.5) + place(shape("M0 -13C13 -10 13 8 0 20C-13 8 -13 -10 0 -13Z", GOLD.shade) + shape("M-1 -11C9 -8 9 7 -1 17C-11 7 -11 -8 -1 -11Z", GOLD.lit) + sides((s) => shape(circle(s * 4.5, 2, 2), INK)), 58, -86, 20),
  };
};

// ---- Ralph Lauren ----

/** The hip flask with the rounded shoulders. */
const polo = (glass: string, lit: string, metal: Material, ink: string): Portrait => ({
  body: mirrored([[22, -178, 3], [23, -162, 8], [80, -152, 52], [80, 0, 34]]), half: 80, top: -178, glass,
  over: solid(box(27, -246, -168, 12, 3), metal, 27) + rect(-27, -180, 54, 3, metal.shade),
  front: line(mirrored([[70, -142, 46], [70, -10, 26]]), lit, 2, 0.8) + shape("M-70 -20V-96Q-68 -140 -26 -142H4L-44 -10Z", lit, 0.28) + shape(oval(0, -100, 14, 10), ink) + print(-72, [40], ink, 8) + print(-57, [24], ink, 4), shine: "M-60 -112V-66",
});

export const iconsC: Drawings = {
  ...Object.fromEntries(Object.entries({
    "afternoon-delight": "#ecd0a0", "at-the-barbers": "#eef0dc", "autumn-vibes": "#e6b878", "beach-walk": "#f8e4c4", "bubble-bath": "#f6e2e4", "coffee-break": "#e0c09a", "from-the-garden": "#d5e2a8", "lazy-sunday-morning": "#f4f1ea",
    "matcha-meditation": "#dbe6b4", "on-a-date": "#e6a9ac", "sailing-day": "#cfe4ee", "springtime-in-a-park": "#f6d6dc", "under-the-lemon-trees": "#eff0b8", "under-the-stars": "#d3ab7c", "when-the-rain-stops": "#d6e6de", "whispers-in-the-library": "#dfb677",
  }).map(([name, juice]) => [`maison-margiela-replica-${name}-edt`, guess("The jar, label and rope neck are the house bottle; the juice tint is from memory.", () => replica(juice))])),

  "marc-jacobs-daisy-dream-edt": known(daisyDream),
  "marc-jacobs-daisy-eau-so-fresh-edt": known(() => eauSoFresh("#fdeeee", "#f9cfcf", ["#f27aa6", "#ffffff", "#ffffff", "#f7a8c4", "#e8506e"])),
  "marc-jacobs-daisy-ever-so-fresh-edp": guess("Shares the Eau So Fresh bottle; the exact flower colors are from memory.", () => eauSoFresh("#fdeee0", "#f8c596", ["#f7a04e", "#ffffff", "#ffd45e", "#f7b98a", "#f27d5a"])),
  "marc-jacobs-daisy-love-edt": known(() => bigDaisy("#fdeee6", "#f8cdb8")),
  "marc-jacobs-daisy-wild-edp": guess("Light green glass, pink and green daisies and the stems inside are confirmed; the outline is from memory.", () => ({
    ...eauSoFresh("#e6f2d6", "#cfe5b0", ["#f59ac0", "#a8d57e", "#8cc466", "#f7b4d0", "#ffffff"]),
    front: line("M-24 -18Q-10 -70 -20 -152M2 -18Q-6 -80 4 -152M26 -18Q12 -70 20 -152", "#5c9a4a", 3) + [[-14, -62, 40], [0, -96, -40], [18, -56, -40], [-18, -112, 40]].map(([x, y, turn]) => place(shape(oval(0, -9, 4.5, 10), "#7dbb60"), x, y, turn)).join("") + print(-44, [26], INK, 6),
  })),
  "marc-jacobs-decadence-edp": known(() => ({
    body: mirrored([[66, -128, 14], [84, 0, 22]]), half: 84, top: -128, glass: "#175438",
    behind: Array.from({ length: 21 }, (_, i) => { const turn = Math.PI * (i / 20); return line(oval(-Math.cos(turn) * 52, -166 - Math.sin(turn) * 84, i % 2 ? 6 : 4, i % 2 ? 4 : 6), i > 12 ? GOLD.shade : GOLD.base, 3); }).join(""),
    front: line(mirrored([[57, -120, 10], [73, -10, 16]]), "#6fb58f", 2) + facet([[-60, -128], [-6, -128], [-40, 0], [-82, 0]], "#3f8c65", 0.55) + rect(-84, -8, 168, 3, "#6fb58f") + shape(box(24, -66, -48, 3), GOLD.base) + print(-60, [16], GOLD.shade, 5),
    over: solid(mirrored([[60, -172, 12], [73, -112, 14]]), BLACK, 73) + clipped(mirrored([[60, -172, 12], [73, -112, 14]]), Array.from({ length: 4 }, (_, row) => Array.from({ length: 9 }, (_, i) => line(oval(-76 + i * 18 + (row % 2) * 9, -164 + row * 14, 8, 6), "#6a6272", 1.5)).join("")).join("")) + solid(box(15, -122, -98, 4), GOLD, 15)
      + line("M56 -160Q74 -140 74 -112", GOLD.base, 3) + shape(circle(74, -110, 6), GOLD.base) + ribs(10, -106, -62, 6, BLACK.lit, 1, 74) + shape(slabAt(74, 9, -106, -64, 3), BLACK.base) + ribs(9, -98, -64, 4, BLACK.lit, 0.8, 74),
  })),
  "marc-jacobs-dot-edp": guess("The red spotted bottle with butterfly wings is right; how the wings sit is from memory.", () => spotted("#d5202f", "#f2636b", BLACK.base, BLACK)),
  "marc-jacobs-honey-edp": guess("The yellow sister of Dot; how the wings sit is from memory.", () => spotted("#f5c32c", "#ffe58a", "#fff6d4", GOLD)),
  "marc-jacobs-lola-edp": known(() => ({
    body: box(66, -142, 0, 30, 20), half: 66, top: -142, inner: box(54, -130, -18, 22, 12), glass: "#c9a3cf", opacity: 0.94, liquid: "#9a4f97", fill: -112, behind: collar(24, -162, -136, GOLD),
    front: print(-76, [32], GOLD.lit, 8) + print(-61, [18], GOLD.lit, 4),
    over: sides((s) => place(shape("M0 0C-20 -14 -18 -44 0 -60C18 -44 20 -14 0 0Z", s < 0 ? "#5fae5a" : "#3d7f45"), s * 22, -166, s * 74)) + petals(0, -204, 60, 7, "#7d3b96") + petals(0, -204, 45, 6, "#d8326f", 20) + petals(0, -204, 30, 5, "#f2707f", 8) + shape(circle(0, -204, 9), GOLD.base),
  })),
  "marc-jacobs-perfect-edp": guess("The bunch of mismatched charms is right; which charms and colors are from memory.", () => perfect("#f9cfcb", STEEL, ["#f6d64a", "#e4486c", "#bfe3d2"])),
  "marc-jacobs-perfect-intense-edp": guess("The bunch of mismatched charms is right; which charms and colors are from memory.", () => perfect("#eeb063", GOLD, ["#e9b93f", "#2b1c37", "#f7e3b4"])),
  // A steel block that took a punch.
  "marc-jacobs-bang-edt": known(() => ({
    body: polygon([[-82, -166, 7], [76, -170, 7], [84, -90, 20], [80, 0, 7], [-80, 0, 7], [-84, -70, 20]]), half: 84, top: -170, glass: "#c3c8d6", behind: collar(20, -184, -162, STEEL) + solid(box(31, -224, -180, 3), STEEL, 31),
    front: [[[-84, -168], [80, -172], [14, -92]], [[80, -172], [90, -60], [14, -92]], [[90, -60], [82, 4], [14, -92]], [[82, 4], [-20, 4], [14, -92]], [[-20, 4], [-84, 4], [14, -92]], [[-84, 4], [-90, -80], [14, -92]], [[-90, -80], [-84, -168], [14, -92]]].map((points, i) => facet(points as [number, number][], ["#eef1f6", "#8d94a8", "#aab0c0", "#dfe3ec", "#b4bac9", "#cfd4df", "#f8f9fc"][i])).join("")
      + shape(circle(14, -92, 34), "#5f667c") + shape(circle(17, -88, 28), "#8d94a8") + shape("M-8 -76A28 28 0 0 0 44 -80Q18 -62 -8 -76Z", "#eef1f6"), shine: false,
  })),

  "miu-miu-miu-miu-edp": known(() => matelasse("#a4cfe8", "#d8283a")),
  "miu-miu-leau-bleue-edp": guess("The quilted house bottle is right; the disc color is from memory.", () => matelasse("#cfe5f3", "#f3cf5c")),
  "miu-miu-twist-edp": guess("The quilted house bottle is right; the disc color is from memory.", () => matelasse("#f4b7c6", "#4f97d2")),

  "montblanc-explorer-platinum-edp": known(() => flanker(explorer, { "#201a22": "#a3a8b4", "#51485a": "#dfe3ec", "#6d6475": "#ffffff", "#0f0a13": "#5b6072", "#e6e8ef": "#23212b", "#c98a4a": "#dccb95" })),
  "montblanc-explorer-ultra-blue-edp": known(() => flanker(explorer, { "#201a22": "#1c4587", "#51485a": "#4b80cc", "#6d6475": "#86b1ec", "#0f0a13": "#0d2550", "#c98a4a": "#9cc6e4" })),
  "montblanc-legend-edt": known(() => legend("#1d1a22")),
  "montblanc-legend-edp": guess("Shares the black Legend flask; its darker trim is from memory.", () => legend("#1f2536", "#c9b27a")),
  "montblanc-legend-night-edp": guess("Shares the Legend flask; the exact night shade is from memory.", () => legend("#39404f")),
  "montblanc-legend-red-edp": known(() => legend("#a81c2a")),
  "montblanc-legend-spirit-edt": known(() => legend("#f4f5f8", "#5b6072")),

  "moschino-toy-boy-edp": known(() => bear("#2b2631", "#7d7588", "#08050b", "#f2f4f6")),
  "moschino-toy-2-edp": known(() => bear("#e3ebf1", "#ffffff", "#66758a")),
  "moschino-toy-2-bubble-gum-edt": known(() => bear("#f0579c", "#ffc0dc", "#8f1f57")),
  "moschino-fresh-couture-edt": known(cleaner),
  "moschino-cheap-and-chic-edt": guess("The comic-strip lady with her bun is right; the split of her clothes is from memory.", () => lady("#1d1a22", "#d02a34")),
  "moschino-i-love-love-edt": guess("The same lady in orange; the exact clothes are from memory.", () => lady("#f28a2e", "#e2442f")),

  "mugler-a-men-edt": known(() => aMen("#1c2740", "#3f78c4")),
  "mugler-a-men-pure-malt-edt": known(() => aMen("#8a4a24", "#e8a04a")),
  "mugler-a-men-pure-havane-edt": known(() => aMen("#4e2517", "#c9803a")),
  "mugler-alien-goddess-edp": guess("The golden talisman is right; its outline is borrowed from Alien.", () => toned(alien, ["#8a4a08", "#eda92e", "#fff0bd"], CLAWS)),
  "mugler-alien-hypersense-edp": guess("Shares the Alien talisman; the color-shifting violet, red and orange is simplified.", () => toned(alien, ["#4a1496", "#e23a4e", "#ffc08a"], CLAWS)),
  "mugler-angel-edt": guess("Drawn as the Angel star in paler glass; some editions use a taller comet.", () => toned(angel, ["#4f86c4", "#a5cdef", "#f4faff"], SILVERS)),
  "mugler-angel-nova-edp": like(angel, () => toned(angel, ["#a30f4c", "#ee4b8b", "#ffd0e0"], SILVERS)),
  "mugler-angel-muse-edp": guess("The pebble with a star inside is right; the ring and sprayer are from memory.", pebble),
  "mugler-aura-edp": guess("The emerald heart is right; the golden fingers are simplified from memory.", aura),
  "mugler-womanity-edp": guess("Pink glass, silver totem and chain are right; the faces are simplified.", womanity),

  "narciso-rodriguez-for-her-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#f2b5ae", "#f2b5ae", INK)),
  "narciso-rodriguez-for-her-fleur-musc-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#e2396f", "#e2396f", PAPER)),
  "narciso-rodriguez-for-her-musc-noir-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#d98d96", "#211a26", INK)),
  "narciso-rodriguez-for-her-musc-noir-rose-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#f0a9ba", "#211a26", INK)),
  "narciso-rodriguez-for-her-pure-musc-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#d9dade", "#e4e5e8", INK)),
  "narciso-rodriguez-for-him-edt": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#7f838b", "#211a26", PAPER)),
  "narciso-rodriguez-for-him-bleu-noir-edt": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#1a2c52", "#211a26", PAPER)),
  "narciso-rodriguez-narciso-edp": known(() => cube("#fbfaf8")),
  "narciso-rodriguez-narciso-poudree-edp": known(() => cube("#efc9ba")),
  "narciso-rodriguez-narciso-rouge-edp": known(() => cube("#a01c28", PAPER)),

  "nina-ricci-nina-edt": known(() => apple("#e8315a", STEEL)),
  "nina-ricci-luna-edt": guess("The apple is right; the exact blue and leaf metal are from memory.", () => apple("#2c5fb0", STEEL)),
  "nina-ricci-lair-du-temps-edt": known(doves),
  "oscar-de-la-renta-oscar-edt": guess("The frosted flower stopper is right; the ribbing is from memory.", oscar),

  "prada-paradoxe-edp": guess("Pink triangle, gold pump and black cap are confirmed; the real one leans more than this.", () => paradoxe("#fce6dc", "#f6c2ae")),
  "prada-paradoxe-intense-edp": guess("Pink triangle, gold pump and black cap are confirmed; the real one leans more than this.", () => paradoxe("#f8cdbb", "#e98a6c")),
  "prada-paradoxe-virtual-flower-edp": guess("Pink triangle, gold pump and black cap are confirmed; the real one leans more than this.", () => paradoxe("#fbeaf2", "#f3c0d8")),
  "prada-candy-kiss-edp": guess("Drawn in the Candy bottle; the pale strap colors are from memory.", () => flanker(designerC["prada-candy-edp"], { "#ffd9a0": "#fdeaec", "#f39a3c": "#f9d3d8", "#a80f4c": "#c9708e", "#f0287a": "#f3a3bd", "#ff7bac": "#fbcbd9" })),
  "prada-lhomme-intense-edp": like(lhomme, () => flanker(lhomme, {}, { "#c3c8d6": "#4a4753", "#8b91a6": "#23212b", "#eef2f4": "#8d6a45", "#dfd3b4": "#7a4a24", "#fffaf0": "#c98f56", "#494452": "#f3dcb8" })),
  "prada-lhomme-leau-edt": like(lhomme, () => flanker(lhomme, {}, { "#dfd3b4": "#dcebef", "#8b91a6": "#a4b4c4" })),
  "prada-la-femme-edp": guess("Shares the metal-framed L'Homme bottle; the gold frame is from memory.", () => flanker(lhomme, { "#c3c8d6": GOLD.base }, { "#8b91a6": GOLD.shade, "#5b5f72": GOLD.shade, "#dfd3b4": "#f4cdb4" })),
  "prada-luna-rossa-edt": like(luna, () => lunaRossa("#c3c8d6", "#eef1f6", "#dfe4ec", "#8d94a8", "#3a3d4a")),
  "prada-luna-rossa-sport-edt": like(luna, () => lunaRossa("#eef0f3", "#ffffff", "#c3c8d6", "#5b6072", "#3a3d4a")),
  "prada-luna-rossa-black-edp": like(luna, () => lunaRossa("#141118", "#38343f", "#4c4854", "#08060a")),
  "prada-luna-rossa-ocean-edt": like(luna, () => lunaRossa("#1f558c", "#5c97c9", "#a9c8de", "#123358")),

  "rabanne-1-million-parfum": known(() => bar("#dba545", "#b9751f", "#5e3006")),
  "rabanne-1-million-lucky-edt": guess("The bar is right; the paler gold is from memory.", () => bar("#efe0b0", "#cdb47a", "#6d5626")),
  "rabanne-1-million-prive-edp": guess("The bar is right; the brown is from memory.", () => bar("#5f3820", "#3f2212", "#e0a850")),
  "rabanne-1-million-elixir-parfum": guess("Gold bar with a black triangle is confirmed; where the triangle sits is from memory.", () => bar("#cf9a3c", "#97601c", "#3f1a08", GOLD, facet([[30, -12], [76, -12], [76, -58]], BLACK.base) + facet([[62, -26], [76, -12], [76, -58]], BLACK.lit))),
  "rabanne-1-million-royal-parfum": guess("Gold bar with red accents is confirmed; where the red sits is from memory.", () => bar("#f0c04e", "#b8801f", "#6b3f0c", GOLD, rect(-76, -32, 152, 20, "#b81c2c") + rect(-76, -32, 152, 3, "#ffe5a0"))),
  "rabanne-lady-million-edp": known(() => gem("#a8660f", "#efb63c", "#fff0b8", GOLD)),
  "rabanne-lady-million-prive-edp": known(() => gem("#5a2612", "#b4683a", "#f3c39a", GOLD)),
  "rabanne-invictus-aqua-edt": known(() => invictus("#8fd0e8", "#2f9fcb", "#c9eefb", "#237fae")),
  "rabanne-invictus-legend-edp": known(() => invictus("#eec27c", "#c9822e", "#ffe6b4", "#965a18")),
  "rabanne-invictus-platinum-edp": known(() => invictus("#cfe3da", "#94bfae", "#f0fbf6", "#6d9a89")),
  "rabanne-invictus-victory-edp": known(() => invictus("#3a3742", "#1f1b25", "#6d6879", "#141018", { "#d6dae4": "#4d4957", "#969db1": "#2b2733" })),
  "rabanne-phantom-edt": known(() => robot(STEEL, "#7fd4f2")),
  "rabanne-phantom-parfum": known(() => robot({ base: "#3a3640", lit: "#8d8798", shade: "#17131b" }, "#dfe3ec")),
  "rabanne-fame-edp": known(chainDress),
  "rabanne-olympea-edp": guess("Round glass with a metal laurel crown; the leaves are simplified from memory.", () => laurel("#fde8de", "#f6bfa6", ROSE_GOLD)),
  "rabanne-olympea-legend-edp": guess("Round glass with a metal laurel crown; the leaves are simplified from memory.", () => laurel("#fadcc0", "#e8954e", GOLD)),
  "rabanne-pure-xs-edt": known(() => snake("#3b62b8", "#1f3f94", PAPER)),
  "rabanne-pure-xs-for-her-edp": known(() => snake("#fbdcd6", "#f2a89c", "#8f3f3a")),

  "ralph-lauren-polo-edt": known(() => polo("#17573a", "#5fae82", GOLD, GOLD.base)),
  "ralph-lauren-polo-sport-edt": known(() => polo("#2f6fb8", "#8cc0ee", STEEL, PAPER)),
  "ralph-lauren-safari-for-men-edt": guess("Cut glass and a silver stopper are right; the pattern is from memory.", () => ({
    body: mirrored([[50, -174, 6], [72, -152, 8], [72, 0, 8]]), half: 72, top: -174, glass: "#e9c57f",
    behind: collar(26, -194, -168, STEEL) + solid(mirrored([[22, -250, 14], [36, -236, 10], [36, -210, 8], [24, -188, 3]]), STEEL, 36) + rect(-36, -224, 72, 3, STEEL.shade),
    front: studs(72, -152, -104, 5, 2, CRYSTAL.lit, "#a87626") + studs(72, -56, 0, 5, 2, CRYSTAL.lit, "#a87626") + rect(-72, -106, 144, 3, "#fff3d2") + rect(-72, -58, 144, 3, "#fff3d2") + shape(box(40, -96, -66, 3), STEEL.base) + print(-89, [30, 18], INK, 6, 5), shine: false,
  })),
};
