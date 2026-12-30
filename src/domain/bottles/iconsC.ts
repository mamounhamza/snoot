import { curved, designerB, facet, pair, sides } from "./designerB";
import { designerC, replica, studs } from "./designerC";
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

const million = sample["rabanne-1-million-edt"], alien = designerB["mugler-alien-edp"], angel = designerB["mugler-angel-edp"];
const CLAWS = ["#dba53a", "#ffe5a0", "#8f5a12", "#f0c463", "#a86d1c", "#fff0c2"], SILVERS = ["#c3c8d6", "#ffffff", "#747b93"];

/** Luna Rossa: a square flask, metal above and glass below, with a strip running down from the pump. */
const lunaRossa = (upper: string, lower: string, strip: string, pump: Material): Portrait => ({
  body: mirrored([[26, -186, 4], [30, -178, 6], [72, -172, 14], [72, 0, 9]]), half: 72, top: -186, glass: upper,
  behind: solid(box(22, -226, -180, 4, 2), pump, 22) + rect(-22, -196, 44, 2.5, pump.shade),
  front: shape("M-72 -180H4L-72 -66Z", "#ffffff", 0.2) + rect(-72, -62, 144, 62, lower) + rect(-72, -64, 144, 3, mix(upper, INK, 0.5)) + rect(-72, -61, 144, 2, "#ffffff", 0.45) + rect(-72, -9, 144, 9, mix(lower, INK, 0.35), 0.6) + print(-36, [24, 15], light(lower) ? INK : "#e6e8ef", 4, 5),
  over: rect(-9, -196, 18, 104, strip) + rect(5, -196, 4, 104, mix(strip, INK, 0.35)) + [-176, -160, -144, -128, -112].map((y) => rect(-3.5, y, 7, 7, "#f4f5f8")).join("") + shape(circle(0, -212, 3.5), strip === "#d3222c" ? strip : STEEL.lit),
  shine: "M-60 -154V-104",
});

const light = (color: string) => parseInt(color.slice(3, 5), 16) > 140;

/** The upright ingot in another alloy. `stamp` is whatever sits in the middle of its face. */
const bar = (face: string, edge: string, dark: string, stamp = ""): Portrait => {
  const p = flanker(million, { "#e0a62f": edge, "#8f5a12": dark, "#c98a1d": mix(edge, dark, 0.35) }, { "#f3c455": face });
  return { ...p, front: p.front + (stamp && rect(-44, -192, 64, 96, face) + stamp) };
};

/** The trophy: a glass cup with two tall handles, a ribbed metal collar and a round glass foot. */
const invictus = (glass: string, low: string, juice: string | undefined, metal: Material, foot = glass, mark = ""): Portrait => ({
  body: `${mirrored([[62, -166, 2], [60, -112, 40], [36, -44, 26], [24, -34, 4], [24, -26, 2]])}${box(44, -32, 0, 7)}`, half: 62, top: -166, glass, opacity: juice ? 0.9 : 1,
  inner: juice ? mirrored([[54, -162, 2], [52, -112, 36], [30, -50, 18]]) : undefined, liquid: juice, fill: -142,
  behind: sides((s) => { const tone = s < 0 ? metal.base : metal.shade;
    return line(`M${s * 58} -224H${s * 86}Q${s * 90} -160 ${s * 76} -128L${s * 56} -104`, tone, 10) + line(`M${s * 60} -227H${s * 84}`, metal.lit, 3) + line(`M${s * 85} -216Q${s * 88} -160 ${s * 74} -130`, s < 0 ? metal.lit : metal.base, 2.5); }),
  front: shape("M-62 -90H62V-40H-62Z", low, 0.6) + shape("M-62 -66H62V-34H-62Z", low, 0.8) + facet([[-30, -166], [-12, -166], [-8, -46], [-20, -52]], "#ffffff", 0.22) + rect(-60, -32, 120, 32, foot) + rect(-60, -32, 120, 4, "#ffffff", 0.6) + rect(-60, -9, 120, 9, INK, 0.2) + mark,
  over: solid(mirrored([[30, -240, 6], [46, -222, 8], [46, -210, 2]]), metal, 46) + shape(oval(0, -238, 26, 4), metal.lit) + solid(box(65, -214, -164, 5, 3), metal, 65) + [-204, -198, -192, -186, -180].map((y) => rect(-65, y, 130, 1.8, metal.shade, 0.7)).join("") + shape(box(5, -204, -176, 5), INK) + shape(circle(0, -182, 2.5), metal.lit),
  shine: false,
});
/** The gold mark on the front of Victory, kept to plain bars. */
const goldMark = print(-140, [17, 11, 6], "#d9b56a", 6, 5);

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

const collar = (half: number, top: number, bottom: number, metal: Material) => solid(box(half, top, bottom, 2), metal, half);

const known = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: () => Portrait): Drawing => ({ sure: false, note, draw });
/** A flanker is no more certain than the bottle it borrows. */
const like = ({ sure, note }: Drawing, draw: () => Portrait): Drawing => ({ sure, note, draw });

// ---- Marc Jacobs ----

/** A flower of five broad petals with a metal heart, as on the Daisy caps. */
const bloom = (x: number, y: number, size: number, turn: number, petal: string, heart: Material = GOLD) => place(
  Array.from({ length: 5 }, (_, i) => `<g transform="rotate(${i * 72})">${shape(oval(0, -size * 0.6, size * 0.33, size * 0.41), i % 2 ? petal : mix(petal, INK, 0.07)) + (size > 50 ? line(oval(0, -size * 0.6, size * 0.33, size * 0.41), mix(petal, INK, 0.28), 1.6) : "")}</g>`).join("")
  + shape(circle(0, 0, size * 0.24), heart.shade) + shape(circle(-0.8, -0.8, size * 0.2), heart.base) + shape(circle(-size * 0.07, -size * 0.07, size * 0.07), heart.lit), x, y, turn);

/** A frosted ball of pale blue with white daisies over its shoulders, under a big milky dome. */
const daisyDream = (): Portrait => ({
  body: "M-46 0C-84 -28 -84 -100 -38 -128H38C84 -100 84 -28 46 0Z", half: 74, top: -128, glass: "#c3d0f0", opacity: 0.96,
  behind: solid(box(28, -146, -122, 2), ROSE_GOLD, 28) + solid("M-36 -144C-56 -164 -54 -252 0 -254C54 -252 56 -164 36 -144Z", { base: "#f1f2f7", lit: "#ffffff", shade: "#c9cede" }, 48),
  front: rect(-90, -52, 180, 60, "#b9c8ec", 0.8) + rect(-90, -18, 180, 18, "#f1f4fb", 0.8) + [[-52, -96, 23, 8], [-14, -106, 23, 30], [26, -104, 23, 0], [58, -88, 22, 16], [-34, -68, 22, 20], [6, -70, 23, 50], [42, -62, 21, 12]].map(([x, y, size, turn]) => bloom(x, y, size, turn, "#ffffff", paint("#cdd6ee"))).join(""),
  shine: false,
});

/** The taller Eau So Fresh bottle with a loose bunch of colored flowers. */
const eauSoFresh = (glass: string, juice: string, flowers: readonly string[]): Portrait => ({
  body: box(50, -158, 0, 12, 8), half: 50, top: -158, inner: box(41, -148, -16, 8), glass, opacity: 0.88, liquid: juice, fill: -130,
  behind: collar(24, -176, -152, GOLD) + solid(box(32, -206, -172, 6, 3), GOLD, 32),
  front: print(-98, [22], INK, 6) + print(-84, [30], INK, 3) + print(-44, [20], INK, 3),
  over: bloom(-34, -206, 30, 10, flowers[0]) + bloom(36, -204, 30, 30, flowers[1]) + bloom(-14, -236, 29, 22, flowers[2]) + bloom(22, -234, 28, 0, flowers[3]) + bloom(2, -200, 29, 15, flowers[4]),
});

/** One oversized daisy, wider than the squat bottle it sits on. */
const bigDaisy = (glass: string, juice: string): Portrait => ({
  body: box(66, -106, 0, 22, 18), half: 66, top: -106, inner: box(56, -97, -14, 15, 12), glass, opacity: 0.88, liquid: juice, fill: -84,
  behind: collar(30, -124, -100, ROSE_GOLD),
  front: print(-62, [36], "#8f5a42", 7) + print(-47, [30], "#8f5a42", 3), over: bloom(0, -182, 82, 0, "#ffffff", ROSE_GOLD), shine: "M-54 -78V-46",
});

/** A clear round flask under a spotted ladybird ball with two little balls on wires. */
const spotted = (glass: string, juice: string, ball: string, dot: string): Portrait => ({
  body: "M-34 0A72 72 0 1 1 34 0Z", half: 72, top: -135, inner: "M-28 -12A60 60 0 1 1 28 -12Z", glass, opacity: 0.88, liquid: juice, fill: -110,
  behind: collar(17, -160, -130, GOLD) + rect(-17, -152, 34, 2, GOLD.shade) + rect(-17, -145, 34, 2, GOLD.shade),
  front: print(-78, [17], INK, 6) + print(-65, [26], INK, 3),
  over: solid(circle(0, -186, 31), paint(ball), 31) + [[-15, -198, 6], [4, -178, 7], [12, -204, 5.5], [-14, -172, 4.5], [22, -184, 4]].map(([x, y, r]) => shape(circle(x, y, r), dot)).join("")
    + [[-32, -228, 18], [-58, -206, 14]].map(([x, y, r]) => solid(oval(x, y, r, r * 0.86), paint(ball), r, x) + shape(circle(x - 4, y - 3, r * 0.24), dot) + shape(circle(x + 6, y + 3, r * 0.2), dot)).join(""),
  shine: "M-56 -86V-56",
});

/** A shouldered flask of tinted glass, with a jumble of charms piled on a gold cap. */
const perfect = (glass: string, juice: string, charms: readonly [string, string, string]): Portrait => ({
  body: mirrored([[30, -154, 12], [62, -140, 40], [68, 0, 10]]), half: 68, top: -154, inner: mirrored([[24, -144, 9], [52, -132, 32], [57, -14, 6]]), glass, opacity: 0.92, liquid: juice, fill: -124,
  behind: collar(20, -172, -148, GOLD) + solid(box(25, -206, -168, 5, 2), GOLD, 25),
  front: print(-92, [28], INK, 7) + print(-79, [40], INK, 6) + print(-60, [16], INK, 3),
  over: pair([[2, -214], [52, -250], [64, -214], [30, -196]], charms[0], mix(charms[0], INK, 0.35)) + facet([[-2, -214], [-52, -250], [-30, -210]], "#ffffff", 0.45)
    + place(solid(slabAt(0, 15, -15, 15, 4), paint(charms[1]), 15) + [[-7, -7], [7, 7], [0, 0]].map(([x, y]) => shape(circle(x, y, 2.8), PAPER)).join(""), 20, -222, 16)
    + solid(burst(-22, -214, 24, 11, 2), STEEL, 24, -22) + shape(circle(-6, -240, 9), charms[2]) + shape(circle(-9, -243, 3), "#ffffff") + line(circle(2, -198, 9), GOLD.shade, 6) + line(circle(1.5, -198.5, 9), GOLD.lit, 2.5),
});

// ---- Moschino ----

/** The glass teddy bear. Its head is the cap. */
function bear(glass: string, lit: string, dark: string, eyes = dark, ring: Material = STEEL): Portrait {
  const limb = (path: string) => shape(path, glass) + line(path, dark, 2.5, 0.55);
  return {
    body: oval(0, -72, 52, 60) + sides((s) => oval(s * 40, -25, 30, 25) + oval(s * 56, -92, 18, 36) + circle(s * 41, -228, 21)) + oval(0, -183, 60, 52), half: 72, top: -249, glass,
    front: shape(oval(-6, -70, 32, 42), lit, 0.45) + sides((s) => limb(oval(s * 56, -92, 18, 36)) + limb(oval(s * 40, -25, 30, 25)) + shape(oval(s * 42, -23, 16, 14), lit, 0.6) + shape(circle(s * 41, -228, 11), lit, 0.6))
      + limb(oval(0, -183, 60, 52)) + shape("M-50 -190Q-44 -226 -8 -228Q-36 -210 -38 -180Z", lit, 0.8)
      + shape(oval(0, -166, 25, 19), lit, 0.75) + shape(oval(0, -175, 9, 6.5), eyes) + line("M0 -169V-160M-10 -158Q0 -150 10 -158", eyes, 3) + sides((s) => shape(circle(s * 24, -193, 6), eyes) + shape(circle(s * 24 - 2, -195, 2), "#ffffff")),
    over: solid(box(27, -137, -126, 4), ring, 27), shine: false,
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

/** The same curvy figure in plain color: glass skirt, white bodice, and a round hat with a bobble. */
const figure = (glass: string, bodice: string, hat: string): Portrait => ({
  body: curved([[17, -168], [30, -152], [33, -122], [24, -92], [36, -40], [46, -6], [44, 0]]), half: 46, top: -168, glass,
  behind: solid(box(13, -190, -162, 2), paint(bodice), 13),
  front: rect(-60, -170, 120, 70, bodice) + [[-14, -146, -12], [10, -132, 10], [-6, -116, -6]].map(([x, y, turn]) => place(rect(-13, -4, 26, 8, hat), x, y, turn)).join("") + rect(-60, -101, 120, 2.5, "#ffffff") + shape("M-26 -98H-12L-18 0H-46Z", "#ffffff", 0.35) + print(-58, [18, 11], INK, 4, 5) + rect(-60, -10, 120, 10, "#ffffff", 0.45),
  over: solid(oval(0, -208, 32, 28), paint(hat), 32) + shape(oval(0, -186, 30, 7), "#ffffff") + solid(circle(-32, -236, 16), paint(hat), 16, -32),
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
  body: mirrored([[50, -244, 14], [56, -120, 60], [51, 0, 11]]), half: 56, top: -244, glass: rubber,
  front: rect(-60, -206, 120, 2.5, mix(rubber, INK, 0.7)) + rect(-60, -203, 120, 1.5, mix(rubber, "#ffffff", 0.4)) + shape(box(6, -236, -214, 5), mix(rubber, INK, 0.7)) + shape(circle(0, -220, 2.5), STEEL.base)
    + shape("M-60 -200H-22Q-34 -100 -26 0H-60Z", "#ffffff", 0.08) + place(shape(burst(3, 4, 56, 21, 1), mix(rubber, INK, 0.75)) + shape(burst(0, 0, 56, 21, 1), STEEL.shade) + shape(burst(0, 0, 50, 18, 1), window)
      + Array.from({ length: 5 }, (_, i) => place(facet([[0, 0], [0, -50], [-10.6, -14.6]], mix(window, "#ffffff", 0.65)) + facet([[0, 0], [0, -50], [10.6, -14.6]], mix(window, INK, 0.3)), 0, 0, i * 72)).join(""), 2, -92, 8),
  shine: "M-40 -190V-150",
});

/** A round pebble of glass with a star frozen inside a steel ring. */
const pebble = (): Portrait => ({
  body: "M-36 0A92 92 0 1 1 36 0Z", half: 92, top: -177, glass: "#c3c8d6",
  behind: solid(box(17, -214, -170, 4, 2), STEEL, 17) + collar(24, -186, -170, STEEL),
  front: shape(circle(0, -85, 78), STEEL.shade) + shape(circle(0, -85, 74), "#f3cbbd") + shape("M-74 -85A74 74 0 0 1 10 -158L-46 -24A74 74 0 0 1 -74 -85Z", "#fdeae2", 0.8)
    + shape(burst(3, -82, 60, 26, 3), "#c88470") + shape(burst(0, -85, 60, 26, 3), "#e6a591") + Array.from({ length: 5 }, (_, i) => place(facet([[0, 0], [0, -58], [-15.3, -21]], "#fff1ea", 0.85), 0, -85, i * 72)).join(""),
  shine: false,
});

/** An emerald heart sunk in smoky glass, with a cut green stone for a stopper. */
const aura = (): Portrait => ({
  body: "M-8 0C-40 -20 -94 -72 -94 -128C-94 -166 -70 -186 -44 -186C-28 -186 -18 -178 -14 -170H14C18 -178 28 -186 44 -186C70 -186 94 -166 94 -128C94 -72 40 -20 8 0Z", half: 94, top: -186, glass: "#46524e",
  behind: facet([[0, -250], [30, -204], [22, -160], [-22, -160], [-30, -204]], "#17774d") + facet([[0, -250], [-30, -204], [-6, -198]], "#5fd3a0") + facet([[0, -250], [30, -204], [-6, -198]], "#2ba577") + facet([[-30, -204], [-6, -198], [-8, -160], [-22, -160]], "#1f9c6b"),
  front: shape("M-94 -128C-94 -166 -70 -186 -44 -186C-60 -170 -74 -120 -44 -50C-70 -72 -94 -100 -94 -128Z", "#cfd8d4", 0.7) + shape("M94 -128C94 -100 84 -76 60 -48C76 -100 70 -160 50 -186C74 -184 94 -166 94 -128Z", "#1b2422", 0.8)
    + shape("M0 -34C-30 -52 -66 -84 -66 -116C-66 -142 -44 -152 -28 -150C-12 -148 -4 -140 0 -130C4 -140 12 -148 28 -150C44 -152 66 -142 66 -116C66 -84 30 -52 0 -34Z", "#1f9c43")
    + facet([[-28, -150], [0, -130], [-20, -108], [-60, -128]], "#8be07e") + facet([[0, -130], [28, -150], [60, -128], [20, -108]], "#45c258") + facet([[-60, -128], [-20, -108], [0, -36], [-52, -84]], "#35ad4d") + facet([[60, -128], [20, -108], [0, -36], [52, -84]], "#127034") + facet([[0, -130], [20, -108], [0, -36], [-20, -108]], "#5ccf62"),
  shine: "M-80 -138V-108",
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

/** The Legend flask: broad steel shoulders over a lacquered body, and a short notched cap. */
const legend = (color: string, ink = "#eef1f6", shoulders: Material = STEEL): Portrait => ({
  body: curved([[28, -170], [52, -160], [72, -132], [80, -90], [80, -40], [74, -4], [66, 0]]), half: 80, top: -170, glass: color,
  behind: solid(box(30, -186, -164, 3), shoulders, 30) + solid(box(34, -226, -182, 7, 3), shoulders, 34) + ribs(34, -198, -184, 9, shoulders.shade, 0.6) + rect(-34, -200, 68, 2, shoulders.shade) + print(-214, [21], INK, 5),
  front: clipped("M-90 -180H90V-104Q0 -134 -90 -104Z", solid("M-90 -180H90V-90H-90Z", shoulders, 80)) + line("M-90 -103Q0 -133 90 -103", "#ffffff", 2, 0.7) + shape(circle(0, -146, 6), INK) + shape(circle(0, -146, 3), PAPER) + shape("M-80 -96Q-50 -112 -20 -114Q-54 -60 -44 0H-80Z", "#ffffff", 0.15) + print(-46, [34], ink, 7) + print(-32, [18], ink, 3.5),
  shine: false,
});

/** Explorer: a round-shouldered glass column in a leather sleeve, with a clear foot and a tall cap. */
const explorerIn = (leather: string, juice: string, cap: Material): Portrait => ({
  body: box(56, -194, 0, 20, 10), half: 56, top: -194, inner: box(48, -184, -14, 14, 6), glass: "#e9eef2", opacity: 0.94, liquid: juice, fill: -170,
  behind: solid(box(27, -208, -188, 2), cap, 27) + solid(box(37, -258, -204, 6, 2), cap, 37) + ribs(37, -252, -216, 9, cap.shade, 0.35) + rect(-37, -211, 74, 2.5, cap.shade),
  front: rect(-56, -166, 112, 110, leather) + rect(-56, -166, 112, 3, mix(leather, "#ffffff", 0.4)) + rect(-56, -59, 112, 3, mix(leather, INK, 0.5)) + rect(-44, -160, 8, 98, "#ffffff", 0.18) + Array.from({ length: 12 }, (_, i) => rect(-50 + (i * 37) % 98, -154 + (i * 29) % 90, 5, 2, mix(leather, "#ffffff", 0.25), 0.6)).join("")
    + shape(circle(0, -78, 7), INK) + shape(circle(0, -78, 4), PAPER),
  shine: false,
});

// ---- Nina Ricci, Oscar ----

const apple = (glass: string, metal: Material): Portrait => ({
  body: "M0 -150C14 -174 92 -178 92 -98C92 -38 56 0 32 0C20 0 12 -5 0 -5C-12 -5 -20 0 -32 0C-56 0 -92 -38 -92 -98C-92 -178 -14 -174 0 -150Z", half: 92, top: -165, glass,
  behind: solid(box(16, -196, -146, 3), metal, 16),
  front: rect(-92, -170, 184, 56, mix(glass, "#ffffff", 0.72), 0.75) + rect(-92, -114, 184, 30, mix(glass, "#ffffff", 0.5), 0.5) + shape("M-92 -98C-92 -178 -14 -174 0 -150C-40 -146 -62 -96 -40 0H-92Z", mix(glass, "#ffffff", 0.45), 0.5) + shape("M92 -98C92 -38 56 0 32 0H20C62 -40 70 -100 46 -170H92Z", mix(glass, INK, 0.4), 0.4),
  over: solid(circle(0, -214, 25), metal, 25) + shape(circle(-9, -223, 5), "#ffffff") + sides((s) => shape(`M${s * 4} -172C${s * 14} -200 ${s * 48} -204 ${s * 70} -186C${s * 56} -162 ${s * 28} -156 ${s * 4} -172Z`, s < 0 ? metal.base : metal.shade) + shape(`M${s * 4} -172C${s * 14} -200 ${s * 48} -204 ${s * 70} -186C${s * 46} -186 ${s * 24} -182 ${s * 4} -172Z`, s < 0 ? metal.lit : metal.base)) + collar(20, -186, -172, metal),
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

/** An upside-down triangle of thick glass balanced on its point, with a black block for a cap. */
const paradoxe = (glass: string, juice: string): Portrait => ({
  body: polygon([[-90, -172, 10], [90, -172, 10], [100, -156, 9], [94, -140, 10], [16, 0, 14], [-16, 0, 14], [-94, -140, 10], [-100, -156, 9]]), half: 98, top: -172, inner: polygon([[-80, -161, 8], [80, -161, 8], [84, -146, 8], [10, -14, 9], [-10, -14, 9], [-84, -146, 8]]), glass, opacity: 0.92, liquid: juice, fill: -150,
  behind: collar(20, -186, -166, GOLD) + solid(box(38, -232, -182, 5, 3), BLACK, 38),
  front: facet([[100, -160], [90, -172], [60, -172], [16, -40], [0, 0], [16, 0]], INK, 0.12) + print(-124, [44], INK, 11) + print(-104, [16], INK, 4) + shape(oval(0, -83, 7, 9), INK) + print(-66, [9], INK, 3) + line("M-74 -140L-14 -34", "#ffffff", 3, 0.6),
  shine: false,
});

/** Prada's tall flask of thick glass panels, with a round steel cap on a narrow neck. */
const panels = (glass: string, core: string, metal: Material, ink: string): Portrait => ({
  body: mirrored([[17, -204, 3], [20, -192, 8], [54, -182, 22], [54, 0, 12]]), half: 54, top: -204, glass,
  behind: solid(box(20, -214, -198, 2), metal, 20) + solid(box(25, -254, -210, 7, 3), metal, 25) + rect(-25, -218, 50, 2.5, metal.shade),
  front: shape(mirrored([[14, -176, 6], [32, -164, 12], [32, -18, 8]]), core) + rect(-50, -172, 9, 160, "#ffffff", 0.75) + rect(-36, -166, 4, 146, mix(glass, INK, 0.45), 0.7) + rect(32, -166, 4, 146, mix(glass, INK, 0.45), 0.7) + rect(41, -172, 8, 160, "#ffffff", 0.35) + rect(-22, -158, 9, 134, "#ffffff", 0.35) + print(-142, [17, 11], ink, 5, 5) + shape(oval(0, -112, 5, 6), ink) + rect(-54, -12, 108, 3, "#ffffff", 0.6),
  shine: false,
});

// ---- Rabanne ----

/** A squat nugget of cut metal with no cap: a plate on the front and a small button to press. */
const gem = (dark: string, middle: string, light: string): Portrait => {
  const [low, high] = [mix(dark, middle, 0.5), mix(middle, light, 0.5)];
  return {
    body: mirrored([[52, -190, 5], [92, -146, 6], [100, -76, 5], [66, 0, 8]]), half: 100, top: -190, glass: middle,
    front: facet([[-52, -190], [52, -190], [40, -172], [-40, -172]], light) + pair([[52, -190], [92, -146], [66, -132], [40, -172]], high, low) + pair([[92, -146], [100, -76], [62, -74], [66, -132]], light, dark) + pair([[100, -76], [66, 0], [36, -34], [62, -74]], middle, mix(dark, INK, 0.25)) + facet([[-66, 0], [66, 0], [36, -34], [-36, -34]], low)
      + facet([[-40, -172], [40, -172], [66, -132], [48, -96], [-48, -96], [-66, -132]], high) + facet([[-48, -96], [48, -96], [62, -74], [36, -34], [-36, -34], [-62, -74]], middle) + facet([[-48, -96], [0, -96], [-20, -34], [-36, -34], [-62, -74]], light, 0.45)
      + line("M-40 -172H40L66 -132L48 -96H-48L-66 -132Z", dark, 2, 0.7) + print(-152, [30], dark, 7) + print(-138, [40], dark, 6) + line("M-30 -118Q-14 -106 0 -118Q14 -106 30 -118", dark, 3) + shape(oval(0, -68, 6, 7.5), INK) + shape(oval(-1, -66, 2.5, 3), light),
    shine: "M-84 -126L-88 -96",
  };
};

/** The boxy metal robot: a flat head with a visor, a spring neck and a black panel in its chest. */
const robot = (metal: Material, panel = "#17131b", bright = metal.lit): Portrait => ({
  body: slabAt(0, 54, -186, -78, 5) + sides((s) => slabAt(s * 23, 20, -80, 0, 4)) + slabAt(0, 48, -254, -210, 13), half: 54, top: -254, glass: metal.base,
  behind: solid(box(20, -214, -182, 2), paint(metal.shade), 20) + [-208, -201, -194].map((y) => rect(-22, y, 44, 3, metal.lit)).join("")
    + sides((s) => solid(slabAt(s * 64, 9, -170, -92, 5), metal, 9, s * 64) + solid(slabAt(s * 66, 10, -152, -118, 4), metal, 10, s * 66) + solid(slabAt(s * 52, 9, -248, -216, 5), metal, 9, s * 52)),
  front: shape("M-54 -254H-30V-78H-54Z", metal.lit, 0.5) + shape(box(38, -244, -219, 11), panel) + shape(box(4, -239, -224, 4), metal.shade) + shape(polygon([[-39, -170, 5], [39, -170, 5], [39, -108, 5], [28, -94, 5], [-39, -94, 5]]), panel) + line("M-46 -178H46V-88H-46Z", metal.shade, 1.5)
    + print(-150, [24], bright, 11) + print(-130, [16], bright, 8) + rect(-60, -80, 120, 3, metal.shade) + [-56, -38, -20].map((y) => rect(-60, y, 120, 3, metal.shade)).join("") + rect(-3, -78, 6, 78, metal.shade) + rect(-60, -53, 120, 2, metal.lit, 0.8),
  shine: false,
});

/** The golden robot in a dress of silver scales, with a black mask for eyes. */
const chainDress = (): Portrait => {
  const dress = mirrored([[34, -190, 8], [46, -176, 6], [50, -80, 8]]);
  const scales = Array.from({ length: 6 }, (_, row) => {
    const each = (draw: (x: number, y: number) => string) => Array.from({ length: 7 }, (_, i) => draw(-54 + i * 18 + (row % 2) * 9, -96 - row * 17)).join("");
    return `<path d="${each((x, y) => circle(x, y, 9.8))}" fill="${row % 2 ? "#e8ebf2" : STEEL.base}" stroke="${STEEL.shade}" stroke-width="1.4"/>` + shape(each((x, y) => circle(x, y - 6, 4.5)), GOLD.base);
  }).join("");
  return {
    body: `${dress}${box(37, -84, 0, 7)}`, half: 50, top: -190, glass: GOLD.base, behind: solid(box(21, -214, -184, 2), GOLD, 21) + sides((s) => line(`M${s * 44} -178L${s * 58} -166V-126L${s * 52} -96`, s < 0 ? GOLD.base : GOLD.shade, 6)),
    front: rect(-60, -190, 120, 108, STEEL.base) + scales + rect(-37, -84, 74, 84, GOLD.base) + rect(-37, -84, 9, 84, GOLD.lit) + rect(17, -84, 20, 84, GOLD.shade) + rect(-37, -72, 74, 2.5, GOLD.shade) + shape("M-20 -72V-22L-10 0H10L20 -22V-72H4V-12H-4V-72Z", "#f0c463") + line("M-4 -72V-10M4 -72V-10M-20 -72V-22M20 -72V-22", GOLD.shade, 2),
    over: solid(box(47, -258, -212, 11), GOLD, 47) + sides((s) => solid(slabAt(s * 50, 7, -250, -220, 4), GOLD, 7, s * 50)) + shape("M-40 -250Q0 -256 40 -250C42 -232 26 -222 10 -230Q0 -236 -10 -230C-26 -222 -42 -232 -40 -250Z", INK) + shape("M-34 -246Q-20 -249 -8 -249L-18 -236Q-32 -236 -34 -246Z", "#5d5566"),
    shine: false,
  };
};

/** A round flask on a foot, hugged by two metal laurel wings, with a cut crystal on its neck. */
const laurel = (glass: string, juice: string, metal: Material): Portrait => ({
  body: `${circle(0, -96, 72)}${box(38, -30, 0, 5)}`, half: 72, top: -168, inner: circle(0, -96, 60), glass, opacity: 0.92, liquid: juice, fill: -128,
  behind: collar(24, -184, -158, metal) + solid(mirrored([[36, -218, 5], [24, -178, 6]]), metal, 32) + solid(mirrored([[20, -250, 6], [36, -232, 5], [32, -216, 3]]), CRYSTAL, 36) + facet([[-8, -250], [10, -250], [14, -218], [-12, -218]], "#ffffff", 0.7),
  front: print(-138, [28], metal.shade, 5) + rect(-60, -28, 120, 4, "#ffffff", 0.8),
  over: sides((s) => shape(`M${s * 20} -170C${s * 66} -164 ${s * 92} -122 ${s * 84} -76C${s * 80} -52 ${s * 62} -32 ${s * 44} -24C${s * 66} -50 ${s * 78} -86 ${s * 66} -120C${s * 58} -144 ${s * 40} -160 ${s * 20} -170Z`, s < 0 ? metal.base : metal.shade)
    + [[52, -154, 58], [72, -132, 34], [84, -106, 12], [87, -80, -8], [80, -54, -28]].map(([x, y, turn]) => place(shape("M-6 10C-8 -4 -3 -14 5 -18C8 -8 8 2 4 12Z", s < 0 ? metal.lit : metal.base), s * x, y, s * turn)).join("")),
  shine: "M-48 -118V-82",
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

/** The old green flask with soft shoulders and a gold ball on its neck. */
const polo = (glass: string, lit: string, metal: Material): Portrait => ({
  body: mirrored([[22, -188, 3], [24, -172, 8], [70, -162, 34], [72, 0, 24]]), half: 72, top: -188, glass,
  over: solid(box(27, -204, -180, 3), metal, 27) + rect(-27, -194, 54, 2.5, metal.shade) + solid(oval(0, -230, 35, 28), metal, 35) + rect(-22, -207, 44, 4, metal.shade),
  front: line(mirrored([[60, -150, 28], [62, -12, 18]]), lit, 2, 0.6) + shape("M-62 -20V-110Q-60 -152 -26 -152H0L-40 -10Z", lit, 0.28) + badge(-92, metal.base), shine: "M-52 -122V-72",
});

/** A plain oval and a bar where the figure sits on the front. */
const badge = (y: number, color: string) => shape(oval(0, y, 13, 17), color) + print(y + 25, [22], color, 5);

/** A plain bottle: a slab, a neck and a cap, for designs that are known by color and proportion. */
const slab = (half: number, tall: number, radius: number, glass: string, juice: string, neck: Material, cap: Material, capHalf: number, capTall: number, front: string, level = 0.84): Portrait => ({
  body: box(half, -tall, 0, radius, Math.min(radius, 8)), half, top: -tall, inner: box(half - 9, -tall + 9, -15, Math.max(2, radius - 6), 4), glass, opacity: 0.9, liquid: juice, fill: -tall * level,
  behind: collar(Math.min(20, capHalf - 4), -tall - 13, -tall + 5, neck) + solid(box(capHalf, -tall - 10 - capTall, -tall - 10, 4, 2), cap, capHalf), front,
});
const GUNMETAL = paint("#4a4d57");

export const iconsC: Drawings = {
  ...Object.fromEntries(Object.entries({
    "afternoon-delight": "#ecd0a0", "at-the-barbers": "#eef0dc", "autumn-vibes": "#e6b878", "beach-walk": "#f8e4c4", "bubble-bath": "#f6e2e4", "coffee-break": "#e0c09a", "from-the-garden": "#d5e2a8", "lazy-sunday-morning": "#f4f1ea",
    "matcha-meditation": "#dbe6b4", "on-a-date": "#e6a9ac", "sailing-day": "#cfe4ee", "springtime-in-a-park": "#f6d6dc", "under-the-lemon-trees": "#eff0b8", "under-the-stars": "#d3ab7c", "when-the-rain-stops": "#d6e6de", "whispers-in-the-library": "#dfb677",
  }).map(([name, juice]) => [`maison-margiela-replica-${name}-edt`, guess("The jar, label and rope neck are the house bottle; the juice tint is from memory.", () => replica(juice))])),

  "marc-jacobs-daisy-dream-edt": known(daisyDream),
  "marc-jacobs-daisy-eau-so-fresh-edt": known(() => eauSoFresh("#f8f6f2", "#f6efe6", ["#f6d5c6", "#f6d5c6", "#ffffff", "#ffffff", "#f7dc1e"])),
  "marc-jacobs-daisy-ever-so-fresh-edp": known(() => eauSoFresh("#fdeee0", "#f8c596", ["#fff4e6", "#f7a04e", "#ffffff", "#f7b04e", "#ffd23e"])),
  "marc-jacobs-daisy-love-edt": known(() => bigDaisy("#fdeee6", "#f8c7a0")),
  "marc-jacobs-daisy-wild-edp": guess("Light green glass, white and green daisies and the stems inside are confirmed; the outline is from memory.", () => ({
    ...eauSoFresh("#e6f2d6", "#cfe5b0", ["#ffffff", "#2f9a4e", "#ffffff", "#2f9a4e", "#8cc466"]),
    front: line("M-24 -18Q-10 -70 -20 -152M2 -18Q-6 -80 4 -152M26 -18Q12 -70 20 -152", "#5c9a4a", 3) + [[-14, -62, 40], [0, -96, -40], [18, -56, -40], [-18, -112, 40]].map(([x, y, turn]) => place(shape(oval(0, -9, 4.5, 10), "#7dbb60"), x, y, turn)).join("") + print(-44, [26], INK, 6),
  })),
  "marc-jacobs-decadence-edp": known(() => ({
    body: mirrored([[66, -128, 14], [84, 0, 22]]), half: 84, top: -128, glass: "#175438",
    behind: Array.from({ length: 21 }, (_, i) => { const turn = Math.PI * (i / 20); return line(oval(-Math.cos(turn) * 52, -166 - Math.sin(turn) * 84, i % 2 ? 6 : 4, i % 2 ? 4 : 6), i > 12 ? GOLD.shade : GOLD.base, 3); }).join(""),
    front: line(mirrored([[57, -120, 10], [73, -10, 16]]), "#6fb58f", 2) + facet([[-60, -128], [-6, -128], [-40, 0], [-82, 0]], "#3f8c65", 0.55) + rect(-84, -8, 168, 3, "#6fb58f") + shape(box(24, -66, -48, 3), GOLD.base) + print(-60, [16], GOLD.shade, 5),
    over: solid(mirrored([[60, -172, 12], [73, -112, 14]]), BLACK, 73) + clipped(mirrored([[60, -172, 12], [73, -112, 14]]), Array.from({ length: 4 }, (_, row) => Array.from({ length: 9 }, (_, i) => line(oval(-76 + i * 18 + (row % 2) * 9, -164 + row * 14, 8, 6), "#6a6272", 1.5)).join("")).join("")) + solid(box(15, -122, -98, 4), GOLD, 15)
      + line("M56 -160Q74 -140 74 -112", GOLD.base, 3) + shape(circle(74, -110, 6), GOLD.base) + ribs(10, -106, -62, 6, BLACK.lit, 1, 74) + shape(slabAt(74, 9, -106, -64, 3), BLACK.base) + ribs(9, -98, -64, 4, BLACK.lit, 0.8, 74),
  })),
  "marc-jacobs-dot-edp": known(() => spotted("#fdeaef", "#f8c3d0", "#d5202f", "#211a26")),
  "marc-jacobs-honey-edp": guess("Drawn as the yellow sister of Dot; its cap was not seen up close.", () => spotted("#fff6d4", "#f5cf52", "#f0b429", "#211a26")),
  "marc-jacobs-lola-edp": known(() => ({
    body: box(66, -142, 0, 30, 20), half: 66, top: -142, inner: box(54, -130, -18, 22, 12), glass: "#c9a3cf", opacity: 0.94, liquid: "#9a4f97", fill: -112, behind: collar(24, -162, -136, GOLD),
    front: print(-76, [32], GOLD.lit, 8) + print(-61, [18], GOLD.lit, 4),
    over: sides((s) => place(shape("M0 0C-20 -14 -18 -44 0 -60C18 -44 20 -14 0 0Z", s < 0 ? "#5fae5a" : "#3d7f45"), s * 22, -166, s * 74)) + petals(0, -204, 60, 7, "#7d3b96") + petals(0, -204, 45, 6, "#d8326f", 20) + petals(0, -204, 30, 5, "#f2707f", 8) + shape(circle(0, -204, 9), GOLD.base),
  })),
  "marc-jacobs-perfect-edp": known(() => perfect("#fdf0ef", "#f7cdca", ["#7fc3d6", "#211a26", "#f6d64a"])),
  "marc-jacobs-perfect-intense-edp": guess("Bottle and piled charms are right; the colors of this edition are from memory.", () => perfect("#f8e3bd", "#eeb063", ["#2b2630", "#211a26", "#f0c463"])),
  // A steel block that took a punch.
  "marc-jacobs-bang-edt": known(() => ({
    body: polygon([[-82, -166, 7], [76, -170, 7], [84, -90, 20], [80, 0, 7], [-80, 0, 7], [-84, -70, 20]]), half: 84, top: -170, glass: "#c3c8d6", behind: collar(20, -184, -162, STEEL) + solid(box(31, -224, -180, 3), STEEL, 31),
    front: [[[-84, -168], [80, -172], [14, -92]], [[80, -172], [90, -60], [14, -92]], [[90, -60], [82, 4], [14, -92]], [[82, 4], [-20, 4], [14, -92]], [[-20, 4], [-84, 4], [14, -92]], [[-84, 4], [-90, -80], [14, -92]], [[-90, -80], [-84, -168], [14, -92]]].map((points, i) => facet(points as [number, number][], ["#eef1f6", "#8d94a8", "#aab0c0", "#dfe3ec", "#b4bac9", "#cfd4df", "#f8f9fc"][i])).join("")
      + shape(circle(14, -92, 34), "#5f667c") + shape(circle(17, -88, 28), "#8d94a8") + shape("M-8 -76A28 28 0 0 0 44 -80Q18 -62 -8 -76Z", "#eef1f6"), shine: false,
  })),

  "miu-miu-miu-miu-edp": known(() => matelasse("#a4cfe8", "#d8283a")),
  "miu-miu-leau-bleue-edp": guess("The quilted house bottle is right; the disc color is from memory.", () => matelasse("#cfe5f3", "#f3cf5c")),
  "miu-miu-twist-edp": guess("The quilted house bottle is right; the disc color is from memory.", () => matelasse("#f4b7c6", "#4f97d2")),

  "montblanc-explorer-platinum-edp": known(() => explorerIn("#a3a8a8", "#e6e6c4", STEEL)),
  "montblanc-explorer-ultra-blue-edp": known(() => explorerIn("#1f3190", "#d3e4f2", STEEL)),
  "montblanc-legend-edt": known(() => legend("#1d1a22")),
  "montblanc-legend-edp": known(() => legend("#2a2530", "#c9a98a", paint("#3a3440"))),
  "montblanc-legend-night-edp": guess("Shares the Legend flask; the exact night shade is from memory.", () => legend("#2b3040", "#eef1f6", GUNMETAL)),
  "montblanc-legend-red-edp": known(() => legend("#d42a20")),
  "montblanc-legend-spirit-edt": known(() => legend("#f4f5f8", "#5b6072")),

  "moschino-toy-boy-edp": known(() => bear("#2b2631", "#7d7588", "#08050b", "#f2f4f6")),
  "moschino-toy-2-edp": known(() => bear("#f4efdc", "#ffffff", "#8d8468", "#8d8468", GOLD)),
  "moschino-toy-2-bubble-gum-edt": known(() => bear("#f0579c", "#ffc0dc", "#8f1f57")),
  "moschino-fresh-couture-edt": known(cleaner),
  "moschino-cheap-and-chic-edt": guess("The comic-strip lady with her bun is right; the split of her clothes is from memory.", () => lady("#1d1a22", "#d02a34")),
  "moschino-i-love-love-edt": known(() => figure("#9fd8e4", "#fbfaf8", "#e2442f")),

  "mugler-a-men-edt": known(() => aMen("#23252f", "#5f8fc4")),
  "mugler-a-men-pure-malt-edt": known(() => aMen("#8a4a24", "#e8a04a")),
  "mugler-a-men-pure-havane-edt": known(() => aMen("#4e2517", "#c9803a")),
  "mugler-alien-goddess-edp": guess("The golden talisman is right; its outline is borrowed from Alien.", () => toned(alien, ["#8a4a08", "#eda92e", "#fff0bd"], CLAWS)),
  "mugler-alien-hypersense-edp": guess("Shares the Alien talisman; the color-shifting violet, red and orange is simplified.", () => toned(alien, ["#4a1496", "#e23a4e", "#ffc08a"], CLAWS)),
  "mugler-angel-edt": guess("Drawn as the Angel star in paler glass; some editions use a taller comet.", () => toned(angel, ["#4f86c4", "#a5cdef", "#f4faff"], SILVERS)),
  "mugler-angel-nova-edp": like(angel, () => toned(angel, ["#a30f4c", "#ee4b8b", "#ffd0e0"], SILVERS)),
  "mugler-angel-muse-edp": guess("The pebble with a star inside is right; the ring and sprayer are from memory.", pebble),
  "mugler-aura-edp": known(() => aura()),
  "mugler-womanity-edp": guess("Pink glass, silver totem and chain are right; the faces are simplified.", womanity),

  "narciso-rodriguez-for-her-edp": known(() => forHer("#f4d5cd", "#f4d5cd", INK)),
  "narciso-rodriguez-for-her-fleur-musc-edp": known(() => forHer("#b01e50", "#c2406c", PAPER)),
  "narciso-rodriguez-for-her-musc-noir-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#d98d96", "#211a26", INK)),
  "narciso-rodriguez-for-her-musc-noir-rose-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#f0a9ba", "#211a26", INK)),
  "narciso-rodriguez-for-her-pure-musc-edp": like(designerC["narciso-rodriguez-for-her-edt"], () => forHer("#d9dade", "#e4e5e8", INK)),
  "narciso-rodriguez-for-him-edt": known(() => forHer("#5c6677", "#5c6677", PAPER)),
  "narciso-rodriguez-for-him-bleu-noir-edt": known(() => forHer("#141b33", "#211a26", "#7d9be0")),
  "narciso-rodriguez-narciso-edp": known(() => cube("#fbfaf8")),
  "narciso-rodriguez-narciso-poudree-edp": known(() => cube("#e8c3a9")),
  "narciso-rodriguez-narciso-rouge-edp": known(() => cube("#a01c28", PAPER)),

  "nina-ricci-nina-edt": known(() => apple("#e23a34", STEEL)),
  "nina-ricci-luna-edt": guess("The apple is right; the exact blue and leaf metal are from memory.", () => apple("#2c5fb0", STEEL)),
  "nina-ricci-lair-du-temps-edt": known(doves),
  "oscar-de-la-renta-oscar-edt": guess("The frosted flower stopper is right; the ribbing is from memory.", oscar),

  "prada-paradoxe-edp": known(() => paradoxe("#f7dfd4", "#e6a78c")),
  "prada-paradoxe-intense-edp": known(() => paradoxe("#fbd0c6", "#ee5f4c")),
  "prada-paradoxe-virtual-flower-edp": known(() => paradoxe("#f6f2ea", "#f0e4d2")),
  "prada-candy-kiss-edp": guess("Drawn in the Candy bottle; the pale strap colors are from memory.", () => flanker(designerC["prada-candy-edp"], { "#ffd9a0": "#fdeaec", "#f39a3c": "#f9d3d8", "#a80f4c": "#c9708e", "#f0287a": "#f3a3bd", "#ff7bac": "#fbcbd9", "#e2701a": "#f3b7c4" })),
  "prada-lhomme-intense-edp": guess("The paneled flask and steel cap are right; the tint of this edition is from memory.", () => panels("#4a4650", "#211d26", STEEL, "#e6e8ef")),
  "prada-lhomme-leau-edt": guess("The paneled flask and steel cap are right; the tint of this edition is from memory.", () => panels("#eef2f6", "#d5e2ea", STEEL, INK)),
  "prada-la-femme-edp": guess("Shares the paneled flask of the line with a gold cap; the peach tint is from memory.", () => panels("#fbe2d2", "#f0bd9c", GOLD, "#8f5a12")),
  "prada-luna-rossa-edt": known(() => lunaRossa("#c3c8cf", "#e4e6f0", "#d3222c", STEEL)),
  "prada-luna-rossa-sport-edt": guess("The flask and red glass are right; the color of the strip is from memory.", () => lunaRossa("#b3161f", "#8f1018", "#2a2730", GUNMETAL)),
  "prada-luna-rossa-black-edp": known(() => lunaRossa("#1d1a20", "#2f2b30", "#141015", BLACK)),
  "prada-luna-rossa-ocean-edt": known(() => lunaRossa("#1c4f80", "#101c30", "#d3222c", paint("#15263e"))),

  "rabanne-1-million-parfum": known(() => bar("#dba85a", "#b9812f", "#6b4210", Array.from({ length: 12 }, (_, i) => place(shape("M-3 -12L0 -30L3 -12Z", "#7a4a10"), -12, -144, i * 30)).join("") + shape(circle(-12, -144, 11), "#7a4a10") + rect(-14, -152, 4, 16, "#f3c877"))),
  "rabanne-1-million-lucky-edt": known(() => bar("#d3d6dc", "#a9aeba", "#5b6072", rect(-20, -186, 16, 6, "#c98a1d") + rect(-15, -186, 6, 30, "#c98a1d") + rect(-24, -160, 24, 5, "#c98a1d") + print(-146, [28], "#c98a1d", 7, 5, -12) + rect(-36, -124, 48, 12, "#dba53a"))),
  "rabanne-1-million-prive-edp": guess("The ingot is right; the brown is from memory.", () => bar("#6b4128", "#4a2a18", "#e0a850")),
  "rabanne-1-million-elixir-parfum": known(() => bar("#e2b45a", "#b98226", "#5e3a0c", shape(polygon([[-12, -190, 2], [18, -132, 2], [-42, -132, 2]]), "#211a14") + shape(polygon([[-12, -178, 1], [8, -138, 1], [-32, -138, 1]]), "#e2b45a") + rect(-15, -168, 6, 28, "#5e3a0c") + print(-122, [28, 18], "#5e3a0c", 6, 5, -12))),
  "rabanne-1-million-royal-parfum": known(() => bar("#ddae5c", "#b07c2c", "#5e3a0c", (() => { const cut = (r: number) => polygon([[-12 - r * 0.6, -146 - r * 1.25, 1], [-12 + r * 0.6, -146 - r * 1.25, 1], [-12 + r, -146 - r * 0.7, 1], [-12 + r, -146 + r * 0.7, 1], [-12 + r * 0.6, -146 + r * 1.25, 1], [-12 - r * 0.6, -146 + r * 1.25, 1], [-12 - r, -146 + r * 0.7, 1], [-12 - r, -146 - r * 0.7, 1]]); return shape(cut(28), "#6b3f0c") + shape(cut(25), "#d2202c") + shape(cut(17), "#8f1220") + rect(-22, -152, 20, 4, "#ffe5a0") + rect(-18, -143, 12, 3, "#ffe5a0") + facet([[-36, -162], [-26, -177], [-4, -177], [-30, -148]], "#ffffff", 0.3); })())),
  "rabanne-lady-million-edp": known(() => gem("#a8760f", "#e2b73c", "#fff0b0")),
  "rabanne-lady-million-prive-edp": guess("The cut nugget is right; the brown is from memory.", () => gem("#5a2612", "#b4683a", "#f3c39a")),
  "rabanne-invictus-aqua-edt": known(() => invictus("#cfeaf6", "#2f8fd0", undefined, STEEL, "#a9d3ea")),
  "rabanne-invictus-legend-edp": guess("The trophy is right; the colors of this edition are from memory.", () => invictus("#f3d6a0", "#c9822e", undefined, paint("#b98a52"), "#e6bd7c")),
  "rabanne-invictus-platinum-edp": guess("The trophy is right; the colors of this edition are from memory.", () => invictus("#e3ece8", "#a9b8b4", undefined, STEEL, "#cfdad6")),
  "rabanne-invictus-victory-edp": guess("The black trophy was checked on its Extreme sister; the steel foot may differ here.", () => invictus("#2a2730", "#141018", undefined, paint("#38343f"), "#d5dae2", goldMark)),
  "rabanne-phantom-edt": known(() => robot(STEEL)),
  "rabanne-phantom-parfum": known(() => robot({ base: "#2b2830", lit: "#6d6879", shade: "#121015" }, "#17131b", "#4d4957")),
  "rabanne-fame-edp": known(() => chainDress()),
  "rabanne-olympea-edp": known(() => laurel("#fdf3ec", "#f8dcc8", ROSE_GOLD)),
  "rabanne-olympea-legend-edp": guess("The winged round flask is right; the warmer juice is from memory.", () => laurel("#fbe6cf", "#eda765", GOLD)),
  "rabanne-pure-xs-edt": known(() => snake("#3b62b8", "#1f3f94", PAPER)),
  "rabanne-pure-xs-for-her-edp": known(() => snake("#fbdcd6", "#f2a89c", "#8f3f3a")),

  "ralph-lauren-polo-edt": known(() => polo("#1f4a24", "#6fae62", GOLD)),
  "ralph-lauren-polo-sport-edt": known(() => ({
    ...slab(36, 186, 12, "#3f7fc0", "#1f5fae", STEEL, STEEL, 24, 44, rect(-36, -150, 72, 26, "#e2553a") + rect(-36, -150, 24, 26, "#16305e") + rect(-36, -137, 72, 4, PAPER) + rect(-5, -110, 10, 84, PAPER) + rect(9, -100, 4, 64, PAPER), 0.9),
    shine: "M-27 -112V-40",
  })),
  "ralph-lauren-safari-for-men-edt": guess("Cut glass and a silver stopper are right; the pattern is from memory.", () => ({
    body: mirrored([[50, -174, 6], [72, -152, 8], [72, 0, 8]]), half: 72, top: -174, glass: "#e9c57f",
    behind: collar(26, -194, -168, STEEL) + solid(mirrored([[22, -250, 14], [36, -236, 10], [36, -210, 8], [24, -188, 3]]), STEEL, 36) + rect(-36, -224, 72, 3, STEEL.shade),
    front: studs(72, -152, -104, 5, 2, CRYSTAL.lit, "#a87626") + studs(72, -56, 0, 5, 2, CRYSTAL.lit, "#a87626") + rect(-72, -106, 144, 3, "#fff3d2") + rect(-72, -58, 144, 3, "#fff3d2") + shape(box(40, -96, -66, 3), STEEL.base) + print(-89, [30, 18], INK, 6, 5), shine: false,
  })),

  "moschino-uomo-edt": known(() => ({
    ...slab(66, 178, 26, "#f6f0dc", "#ecdcae", STEEL, paint("#eef0f2"), 22, 50, print(-134, [30], INK, 22, 8) + rect(-34, -102, 14, 24, INK) + rect(-14, -102, 30, 24, INK) + rect(21, -102, 12, 24, INK) + print(-62, [36], INK, 8), 0.86),
  })),
  // A purple pebble under a gold lid.
  "rabanne-ultraviolet-edp": known(() => ({
    body: "M-34 0C-78 -10 -100 -44 -98 -78H98C100 -44 78 -10 34 0Z", half: 98, top: -78, glass: "#8d6cc4",
    behind: solid("M-94 -84C-88 -130 -46 -152 0 -152C46 -152 88 -130 94 -84V-76H-94Z", paint("#d9c88e"), 94) + shape(oval(-14, -122, 44, 17), "#fff8dc", 0.55),
    front: rect(-100, -78, 200, 9, "#e3d8f5") + shape("M-100 -64H-30Q-50 -24 -20 0H-60Z", "#c9b3ec", 0.6), shine: false,
  })),
};
