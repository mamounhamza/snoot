import { alhambra, privateSlab, royal } from "./alhambra";
import { amberOud, club, gulfA, supremacy, tones } from "./gulfA";
import { gulfB } from "./gulfB";
import {
  BLACK, box, circle, clipped, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, place, polygon, type Portrait,
  print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { fakharRound, lattafa } from "./lattafa";
import { amouageMan, epicWoman } from "./nicheB";

/** Gulf houses, second round: mostly sister scents that share a bottle and differ in color. */

type Swaps = Record<string, string>;
const steps = (count: number) => Array.from({ length: count }, (_, i) => i);
const flat = (...points: number[]) => points.reduce((path, value, i) => path + (i % 2 ? ` ${value}` : `${i ? "L" : "M"}${value}`), "") + "Z";
const BRONZE = paint("#9a6236");

/** The same bottle in other colors: every color named in `swaps` is replaced. */
const recolor = (portrait: Portrait, swaps: Swaps): Portrait =>
  JSON.parse(JSON.stringify(portrait).replace(/#[0-9a-f]{6}/g, (color) => swaps[color] ?? color)) as Portrait;

/** Swaps one material for another, light and shadow included. */
const trade = (from: Material, to: Material): Swaps => ({ [from.base]: to.base, [from.lit]: to.lit, [from.shade]: to.shade });

/** Shades of one color: above zero is lighter, below zero is darker. */
const shades = (color: string, amounts: Record<string, number>): Swaps =>
  Object.fromEntries(Object.entries(amounts).map(([from, amount]) => [from, amount < 0 ? mix(color, INK, -amount) : mix(color, "#ffffff", amount)]));

/** A sister of a bottle that is already drawn. */
const sister = (family: Drawings, slug: string, swaps: Swaps) => () => recolor(family[slug].draw(), swaps);
const known = (draw: Drawing["draw"], note?: string): Drawing => ({ sure: true, note, draw });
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

const khamrah = (glass: string, juice: string, stone: string) => sister(lattafa, "lattafa-khamrah-edp", {
  ...trade(paint("#cf7a30"), paint(stone)), ...trade(paint("#d08a45"), paint(mix(stone, "#ffffff", 0.12))), ...trade(paint("#a85a24"), paint(mix(stone, INK, 0.25))),
  ...shades(stone, { "#b5652a": -0.1, "#ffdcae": 0.6, "#74391b": -0.5, "#f0bd80": 0.35, "#f6cf9d": 0.5, "#ffe9c9": 0.75 }), "#f1e6d8": glass, "#b8601f": juice,
});
const yara = (glass: string, cap = glass) => sister(lattafa, "lattafa-yara-edp", { "#f5b3c8": glass, "#f9c9d8": mix(glass, "#ffffff", 0.4), ...trade(paint("#f2a3bd"), paint(cap)) });
const asad = (color: string) => sister(lattafa, "lattafa-asad-edp", { ...shades(color, { "#29222b": 0, "#5b515f": 0.28, "#120d15": -0.45 }), ...trade(BLACK, paint(mix(color, INK, 0.15))) });
const badee = (color: string) => sister(lattafa, "lattafa-badee-al-oud-oud-for-glory-edp", { "#251a20": color, ...trade(BLACK, paint(color)) });

/** A snake winding up a post, front turns only. */
const snake = (half: number, top: number, turns: number, step: number, metal: Material) => steps(turns).map((i) => {
  const y = top + i * step, coil = `M${-half} ${y + step * 0.75}Q0 ${y + step * 0.95} ${half} ${y}`;
  return line(coil, metal.shade, 10) + line(coil, metal.base, 7) + line(`M${-half} ${y + step * 0.75 - 2}Q0 ${y + step * 0.95 - 2} ${half * 0.3} ${n(y + step * 0.45)}`, metal.lit, 2);
}).join("") + line(`M${half - 2} ${top + 1}Q${half + 7} ${top - 13} ${half - 12} ${top - 13}`, metal.shade, 10) + line(`M${half - 2} ${top + 1}Q${half + 7} ${top - 13} ${half - 12} ${top - 13}`, metal.base, 7)
  + shape(polygon([[half - 8, top - 8, 4], [half - 2, top - 16, 5], [half - 24, top - 20, 5], [half - 30, top - 13, 4], [half - 24, top - 7, 4]]), metal.base) + shape(circle(half - 20, top - 14, 1.8), INK);

const teriaq = (): Portrait => ({
  body: mirrored([[58, -156, 16], [66, -136, 14], [66, 0, 9]]), half: 66, top: -156, inner: mirrored([[50, -146, 12], [56, -132, 10], [56, -20, 6]]), glass: "#f6dcae", opacity: 0.9, liquid: "#dc8f35", fill: -130,
  behind: solid(box(24, -170, -152, 1), GOLD, 24) + solid(box(36, -244, -168, 5, 2), BLACK, 36) + rect(-36, -175, 72, 7, GOLD.base) + rect(-36, -175, 22, 7, GOLD.lit),
  front: rect(-66, -12, 132, 3, "#ffffff", 0.7) + shape(box(35, -106, -50, 3), BLACK.base) + line("M-31 -102H31V-54H-31Z", GOLD.base, 2) + print(-91, [22, 14, 18], GOLD.base, 6, 5),
  over: snake(37, -222, 2, 20, GOLD),
});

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

/** Pale glass with icing running down from the shoulders. */
const eclaire = (): Portrait => {
  const icing = "M-70 -170H70V-104Q63 -92 56 -104V-122Q49 -132 42 -122V-84Q33 -70 24 -84V-116Q16 -126 8 -116V-100Q0 -88 -8 -100V-124Q-15 -132 -22 -124V-76Q-31 -62 -40 -76V-112Q-47 -122 -54 -112V-96Q-62 -86 -70 -96Z";
  return {
    body: box(64, -164, 0, 16, 10), half: 64, top: -164, glass: "#f3cdbf",
    behind: solid(box(22, -180, -160, 1), GOLD, 22) + solid(box(36, -240, -176, 9, 3), paint("#e9b3a4"), 36) + rect(-36, -186, 72, 5, GOLD.base) + rect(-36, -186, 22, 5, GOLD.lit),
    front: shape(icing, "#a9614c", 0.45) + place(shape(icing, "#fbe9df"), 0, -4) + line("M-56 -152H20", "#ffffff", 5, 0.9) + print(-48, [32, 20], "#9a5b3f", 6, 6),
    shine: false,
  };
};

/* Armaf */

/** A Club de Nuit with everything worked out from two colors. */
const night = (color: string, metal: Material, ink = metal.lit) => () =>
  club({ glass: color, shards: tones(color), seam: mix(color, "#ffffff", 0.5), cap: paint(color), stud: metal, metal, face: mix(color, INK, 0.2), ink });

/** Odyssey: a rounded metallic bottle in a stitched leather sleeve, with a tall drum cap. */
const odyssey = (body: string, sleeve: string, metal: Material = STEEL): Drawing => guess("A rounded metallic bottle with a leather-look sleeve is described for the line; the cap and this one's exact colors are guesses.", () => {
  const leather = paint(sleeve);
  return {
    body: box(60, -176, 0, 22, 14), half: 60, top: -176, glass: body,
    behind: solid(box(24, -190, -170, 1), metal, 24) + solid(box(33, -248, -186, 6, 2), paint(body), 33) + rect(-33, -196, 66, 7, metal.base) + rect(-33, -196, 20, 7, metal.lit) + rect(-33, -238, 66, 2.5, metal.base),
    front: rect(-60, -176, 16, 176, "#ffffff", 0.22) + rect(-60, -134, 120, 102, leather.shade) + rect(-60, -131, 120, 96, sleeve) + rect(-60, -131, 24, 96, leather.lit, 0.35) + rect(40, -131, 20, 96, leather.shade, 0.6)
      + [-126, -40].map((y) => steps(12).map((i) => rect(-58 + i * 10, y, 6, 2, leather.lit)).join("")).join("")
      + shape(circle(1, -88, 25), INK, 0.35) + shape(circle(0, -90, 25), metal.shade) + shape(circle(-1, -91, 23), metal.base) + line(circle(-1, -91, 17), metal.lit, 2) + print(-98, [11, 7, 9], metal.shade, 4, 4, -1),
    shine: "M-46 -160V-142",
  };
});

/** Lionheart: a dark block with a lion's mask in relief. The same mask marks Rayhaan's Lion. */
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

const nine = (color: string, cap = color) => sister(gulfA, "afnan-9pm-edp", {
  ...shades(color, { "#1e1925": 0, "#6c6278": 0.35, "#4d4458": 0.22, "#0c0911": -0.5, "#3a3245": -0.25, "#302938": 0.1, "#8c8398": 0.55, "#120d18": -0.2 }),
  ...shades(cap, { "#150f1a": -0.4, "#352e3e": 0, "#0b0810": -0.6, "#85798f": 0.45 }),
});
const NINE = "The 9PM slab and ball cap are shared by the line; this edition's exact color is from memory.";

/** Turathi: lacquer behind an ornamental metal screen. */
const turathi = (color: string, metal: Material): Drawing => guess("An ornate metal and lacquer block in the named color; the pattern and cap are from memory.", () => ({
  body: box(64, -164, 0, 6), half: 64, top: -164, glass: color,
  behind: solid(box(22, -180, -160, 1), metal, 22) + solid(mirrored([[26, -236, 8], [38, -222, 4], [38, -176, 2]]), metal, 38) + rect(-38, -212, 76, 24, color) + steps(4).map((i) => shape(flat(-28.5 + i * 19, -210, -21.5 + i * 19, -200, -28.5 + i * 19, -190, -35.5 + i * 19, -200), metal.base)).join("") + solid(box(10, -246, -234, 5), metal, 10),
  front: steps(5).map((row) => steps(5).map((i) => line(circle(-56 + i * 28, -152 + row * 35, 17), metal.base, 3)).join("")).join("") + line("M-62 -162H62V-2H-62Z", metal.shade, 6) + line("M-61 -3V-161H61", metal.lit, 2)
    + shape(box(36, -112, -52, 3), metal.shade) + shape(box(34, -110, -54, 2), metal.base) + rect(-34, -110, 68, 3, metal.lit) + print(-95, [24, 15, 19], metal.shade, 6, 5),
  shine: false,
}));

/* Rasasi and Al Haramain */

const hawas = (glass: string, juice: string, ink = mix(juice, INK, 0.6)) => sister(gulfA, "rasasi-hawas-for-him-edp", { "#c3c4e6": glass, "#a3b9e8": juice, "#6f83c6": mix(juice, INK, 0.3), "#4c4f7d": ink });
const HAWAS = "The line shares one bottle; this edition's color is from memory or its name.";
const kobra = (): Portrait => {
  const bottle = hawas("#2a2630", "#34303c", "#1d1226")();
  return { ...bottle, opacity: 1, over: snake(62, -112, 3, 32, paint("#5f9a57")) };
};
const amber = (metal: Material, panel?: string) => () => amberOud(metal, metal.shade, panel);
const AMBER = "Same block as the Gold and Rouge editions; the split between metal and color is a guess.";
const yuqawam = (leaf: string) => sister(gulfA, "rasasi-la-yuqawam-edp", shades(leaf, { "#b07a2c": -0.15, "#d9aa4a": 0.1, "#c79338": 0, "#e9c670": 0.3, "#bc872f": -0.1, "#7a4c14": -0.5 }));

/* Other Gulf houses */

const shaghaf = (color: string) => sister(gulfB, "swiss-arabian-shaghaf-oud-edp", { "#d9a030": color, "#a96f18": mix(color, GOLD.shade, 0.6) });
const barakkat = (glass: string, juice: string, dark: string) => sister(gulfB, "fragrance-world-barakkat-rouge-540-extrait-extrait", { "#c4161f": glass, "#e02a2c": juice, "#6d0713": dark, "#ff8a7a": "#ffffff" });
const BARAKKAT = "Drawn as the Extrait bottle in this scent's colors; its own bottle could not be confirmed.";

/** Island: rippled glass, a gold plaque and a patterned gold cap. */
const island = (color: string, sure: boolean): Drawing => ({
  sure, note: sure ? "Textured body, patterned gold cap and gold plaque are described; the ripple layout is approximate." : "Drawn as the Island bottle in this flanker's colors; only a gold engraved cap is described.",
  draw: () => ({
    body: box(62, -168, 0, 7), half: 62, top: -168, glass: color,
    behind: solid(box(24, -182, -164, 1), GOLD, 24) + solid(box(36, -244, -180, 5, 2), GOLD, 36) + clipped(box(36, -236, -188, 1), steps(4).map((row) => line(steps(7).reduce((d) => `${d}q6 -9 12 0`, `M${-42 - (row % 2) * 6} ${-226 + row * 12}`), GOLD.shade, 2.5)).join("")),
    front: steps(11).map((row) => line(steps(5).reduce((d, i) => `${d}q${i % 2 ? "15 9" : "15 -9"} 30 0`, `M${-74 + (row % 3) * 6} ${-156 + row * 15}`), mix(color, row % 2 ? "#ffffff" : INK, 0.28), 4)).join("")
      + rect(-37, -110, 76, 50, INK, 0.3) + rect(-38, -112, 76, 50, GOLD.base) + shape(flat(-38, -112, 8, -112, -14, -62, -38, -62), GOLD.lit, 0.6) + line("M-34 -108H34V-66H-34Z", GOLD.shade, 1.5) + print(-97, [25, 17], GOLD.shade, 7, 7),
  }),
});

/** A black block wearing a crown. */
const king = (glass: string): Drawing => guess("The crown on the cap is known; the bottle color and plate are from memory.", () => ({
  body: box(66, -158, 0, 8), half: 66, top: -158, glass,
  behind: solid(box(24, -174, -154, 1), GOLD, 24) + solid("M-36 -170V-206L-46 -240L-24 -218L0 -252L24 -218L46 -240L36 -206V-170Z", GOLD, 38) + [[-46, -241], [0, -253], [46, -241]].map(([x, y]) => shape(circle(x, y, 5), GOLD.lit) + shape(circle(x + 1, y + 1, 3), GOLD.shade)).join("")
    + rect(-36, -192, 72, 14, GOLD.shade) + steps(5).map((i) => shape(flat(-28 + i * 14, -191, -23 + i * 14, -185, -28 + i * 14, -179, -33 + i * 14, -185), i % 2 ? "#b3202c" : "#ffffff")).join(""),
  front: shape(flat(-66, -158, 20, -158, -66, -40), "#ffffff", 0.1) + line("M-56 -148H56V-10H-56Z", GOLD.base, 2) + shape(box(38, -108, -52, 2), GOLD.shade) + shape(box(36, -106, -54, 1), GOLD.base) + rect(-36, -106, 72, 3, GOLD.lit) + print(-92, [25, 16, 20], "#4a2a08", 6, 5),
  shine: "M-46 -136V-114",
}));

/** Al Rehab's 6 ml roll-on: a slim vial with a screw cap and a foil label. */
const rollOn = (juice: string, label: Material, ink = label.shade) => guess("The shared vial and gold cap are known; label art and colors are guesses.", () => ({
  body: box(36, -172, 0, 5, 9), half: 36, top: -172, inner: box(28, -166, -14, 3, 6), glass: "#f3f1ea", liquid: juice, fill: -150,
  behind: solid(box(29, -184, -168, 1), STEEL, 29) + solid(box(35, -254, -180, 6, 1), GOLD, 35) + ribs(35, -240, -188, 11, GOLD.shade, 0.6),
  front: rect(-36, -128, 72, 92, label.base) + rect(-36, -128, 15, 92, label.lit) + rect(20, -128, 16, 92, label.shade, 0.5) + rect(-36, -124, 72, 2.5, ink) + rect(-36, -42, 72, 2.5, ink)
    + shape(oval(0, -96, 19, 16), "#fffaf0") + line(oval(0, -96, 19, 16), ink, 2) + print(-101, [11, 7], label.shade, 4, 4) + print(-68, [21, 13], ink, 5, 5),
  shine: "M-24 -146V-134",
}));

const SHARED = "Same bottle as its sister scent; this edition's exact color is a guess.";
const ECHO = "Color follows the scent it echoes, on the bottle drawn for its sister; its own bottle is not confirmed.";
const PRIVATE = "Shares the house's 80 ml bottle; glass color and plate are inferred.";

export const gulfC: Drawings = {
  "amouage-epic-man-edp": known(() => amouageMan("#0f6b4a", GOLD, "#ecc15f", "#c8f4dc"), "Heavy green glass and gold cap are described."),
  "amouage-crimson-rocks-edp": known(() => amouageWoman("#b01f31"), "Crimson bottle confirmed by shops."),
  "amouage-boundless-edp": known(() => amouageMan("#5a3140", GOLD, "#ecc15f", "#f0b070"), "Described as brownish purple."),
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
  "amouage-purpose-edp": man("#3b2a26"),
  "amouage-purpose-50-extrait": man("#241a1a"),
  "amouage-opus-v-edp": opus("#efe6dc", "#b79ad6"),
  "amouage-opus-vi-edp": opus("#e9d8bd", "#e08a2c"),
  "amouage-opus-vii-edp": opus("#dcdccb", "#3f8a5a"),

  "lattafa-khamrah-qahwa-edp": known(khamrah("#e6d3c0", "#6b3216", "#7d4526"), "The Khamrah tumbler in coffee brown."),
  "lattafa-khamrah-dukhan-edp": guess(SHARED, khamrah("#cfcbd0", "#4a3436", "#4a434e")),
  "lattafa-yara-moi-edp": known(yara("#f6ead8")),
  "lattafa-yara-tous-edp": known(yara("#f6a94f")),
  "lattafa-yara-candy-edp": guess(SHARED, yara("#ee5f97")),
  "lattafa-yara-elixir-edp": guess("The crossed bands and medallion are described; the deeper pink is from memory.", yara("#cf4a72")),
  "lattafa-asad-zanzibar-edp": guess(SHARED, asad("#1d5c86")),
  "lattafa-asad-bourbon-edp": guess(SHARED, asad("#6b3a20")),
  "lattafa-asad-elixir-edp": guess(SHARED, asad("#4a1620")),
  "lattafa-badee-al-oud-amethyst-edp": known(badee("#5b2a78")),
  "lattafa-badee-al-oud-honor-and-glory-edp": known(badee("#f4eee2")),
  "lattafa-badee-al-oud-sublime-edp": known(badee("#a11722")),
  "lattafa-badee-al-oud-noble-blush-edp": guess(SHARED, badee("#e6a7b2")),
  "lattafa-fakhar-gold-extrait": guess("The round Fakhar flask in gold; the ring and cap colors are guesses.", () => fakharRound("#d9a843", paint("#b9801f"), GOLD, "#f3d88f")),
  "lattafa-oud-mood-edp": guess("Thick glass, white braided ribbon and heavy gold cap are described; the juice color is a guess.", sister(lattafa, "lattafa-musk-mood-edp", { "#f4dfc0": "#b5662a" })),
  "lattafa-opulent-musk-edp": guess(SHARED, sister(lattafa, "lattafa-opulent-red-edp", { "#8e0f22": "#f3e9df", "#c01c32": "#f0dcc4", ...trade(paint("#b3162d"), IVORY) })),
  "lattafa-teriaq-edp": guess("Black cap with gold trim and a gold snake is described; the glass shape and juice are guesses.", teriaq),
  "lattafa-vintage-radio-edp": guess("Shops confirm a bottle styled as a classic radio; the layout and colors are guesses.", radio),
  "lattafa-eclaire-edp": guess("Soft pink with a finish like running icing is described; buyers also report tan. Outline and cap are guesses.", eclaire),

  "armaf-club-de-nuit-intense-man-edp": known(sister(gulfA, "armaf-club-de-nuit-intense-man-edt", {})),
  "armaf-club-de-nuit-intense-man-parfum": known(sister(gulfA, "armaf-club-de-nuit-intense-man-edt", {})),
  "armaf-club-de-nuit-intense-woman-edp": guess(SHARED, night("#5a1f3a", GOLD)),
  "armaf-club-de-nuit-urban-man-edp": guess(SHARED, night("#5a6370", STEEL)),
  "armaf-club-de-nuit-oud-parfum": guess(SHARED, night("#4a2a1c", GOLD)),
  "armaf-club-de-nuit-maleka-edp": guess(SHARED, night("#c98aa0", GOLD, "#6b2440")),
  "armaf-club-de-nuit-precieux-i-extrait": guess(SHARED, night("#dcd6cf", GOLD, "#7a4a0c")),
  "armaf-club-de-nuit-lionheart-man-edp": guess("The lion follows the name; the layout and colors are guesses.", () => lion("#26202b", GOLD, BLACK)),
  "armaf-club-de-nuit-lionheart-woman-edp": guess("The lion follows the name; the layout and colors are guesses.", () => lion("#8f2338", ROSE_GOLD, ROSE_GOLD)),
  "armaf-odyssey-homme-edp": odyssey("#2a2630", "#4a3a34"),
  "armaf-odyssey-homme-white-edition-edp": odyssey("#eceef2", "#fbf7ee"),
  "armaf-odyssey-mandarin-sky-edp": odyssey("#ee7a2a", "#24508f"),
  "armaf-odyssey-mandarin-sky-elixir-edp": odyssey("#b8431c", "#2a2630", GOLD),
  "armaf-odyssey-mega-edp": odyssey("#2a5fae", "#1b2d5c"),
  "armaf-odyssey-aqua-edp": odyssey("#3fb0c9", "#1f6f8f"),
  "armaf-odyssey-limoni-edp": odyssey("#f1d63c", "#6f9a3a"),
  "armaf-odyssey-candee-edp": odyssey("#f0a0be", "#d9538a"),
  "armaf-odyssey-tyrant-edp": odyssey("#3a1a20", "#8e1626"),
  "armaf-odyssey-dubai-chocolat-edp": odyssey("#5a3222", "#8fae4a", GOLD),

  "afnan-9pm-rebel-edp": known(nine("#b81d2c", "#2a2028"), "A bold red bottle is described; the cap color is from memory."),
  "afnan-9pm-elixir-extrait": guess(NINE, nine("#3a1420")),
  "afnan-9pm-night-out-extrait": guess(NINE, nine("#232a5c")),
  "afnan-9pm-pour-femme-edp": guess(NINE, nine("#7d4a9c")),
  "afnan-9am-edp": guess(NINE, nine("#eceaf0", "#d5d6de")),
  "afnan-9am-dive-edp": guess(NINE, nine("#2a86b0")),
  "afnan-9am-pour-femme-edp": guess(NINE, nine("#efb0c2")),
  "afnan-supremacy-silver-edp": known(() => supremacy({ glass: "#c3c8d6", bands: ["#b7bdcc", "#a9b0c2", "#98a0b5"], cap: STEEL, ring: STEEL, badge: STEEL, face: "#4a5168", ink: "#2c3246" })),
  "afnan-supremacy-collectors-edition-edp": guess(SHARED, () => supremacy({ glass: "#1d4a52", bands: ["#22606a", "#2a7580", "#378c96"], cap: GOLD, ring: GOLD, badge: GOLD, face: "#173c44", ink: "#ffe5a0" })),
  "afnan-turathi-blue-edp": turathi("#1f4f9e", STEEL),
  "afnan-turathi-brown-edp": turathi("#5b3018", GOLD),
  "afnan-turathi-electric-edp": turathi("#1fa3c4", STEEL),

  "rasasi-hawas-kobra-edp": guess("A black bottle with a snake wrapped around it is described; the snake's color and coils are guesses.", kobra),
  "rasasi-hawas-ice-edp": known(hawas("#e6f3fa", "#8fcdea"), "Blue showing through clear glass is described."),
  "rasasi-hawas-fire-edp": guess(HAWAS, hawas("#f0b09a", "#dc4a26")),
  "rasasi-hawas-black-edp": guess(HAWAS, hawas("#3a3640", "#25212b")),
  "rasasi-hawas-elixir-edp": guess(HAWAS, hawas("#6d7fb8", "#23357e")),
  "rasasi-hawas-tropical-edp": guess(HAWAS, hawas("#c4ecd8", "#35b48c")),
  "rasasi-hawas-malibu-edp": guess(HAWAS, hawas("#f8dcc0", "#f59a62")),
  "rasasi-hawas-atlantis-edp": guess(HAWAS, hawas("#b4e2e8", "#1f95ae")),
  "rasasi-hawas-for-her-edp": guess(HAWAS, hawas("#f6d3de", "#e88ba8")),
  "rasasi-la-yuqawam-femme-edp": guess(SHARED, yuqawam("#d9a090")),
  "rasasi-la-yuqawam-tobacco-blaze-edp": guess(SHARED, yuqawam("#7d3a1e")),

  "al-haramain-amber-oud-edp": guess(AMBER, amber(GOLD, "#2b2026")),
  "al-haramain-amber-oud-bleu-edition-edp": guess(AMBER, amber(STEEL, "#1f4f9e")),
  "al-haramain-amber-oud-carbon-edition-edp": guess(AMBER, amber(paint("#4a4752"), "#26222c")),
  "al-haramain-amber-oud-ruby-edition-edp": guess(AMBER, amber(GOLD, "#b0142e")),
  "al-haramain-amber-oud-tobacco-edition-edp": guess(AMBER, amber(BRONZE, "#5b3018")),
  "al-haramain-amber-oud-white-edition-edp": guess(AMBER, amber(GOLD, "#f6f1e8")),
  "al-haramain-amber-oud-aqua-dubai-extrait": guess(AMBER, amber(GOLD, "#3cb0c4")),
  "al-haramain-amber-oud-dubai-night-extrait": guess(AMBER, amber(GOLD, "#1b2350")),
  "al-haramain-laventure-blanche-edp": guess(SHARED, sister(gulfA, "al-haramain-laventure-edp", shades("#f1f1ef", { "#262029": 0, "#3d3545": 0.8, "#17121b": -0.12, "#120d17": -0.3 }))),

  "swiss-arabian-shaghaf-oud-abyad-edp": known(shaghaf("#f4eee2")),
  "swiss-arabian-shaghaf-oud-aswad-edp": known(shaghaf("#2a2228")),
  "swiss-arabian-shaghaf-oud-ahmar-edp": guess(SHARED, shaghaf("#a11722")),
  "swiss-arabian-shaghaf-oud-azraq-edp": guess(SHARED, shaghaf("#1f4f9e")),
  "arabian-oud-kalemat-black-edp": guess(SHARED, sister(gulfB, "arabian-oud-kalemat-edp", { "#f6e3b5": "#4a424c", "#d88a22": "#2c2429", "#8a4a12": "#17111b", "#e9b765": "#3a323c", "#fff0cd": "#85798f", "#a35f16": "#17111b" })),
  "fragrance-world-barakkat-rouge-540-edp": guess(BARAKKAT, barakkat("#f8efe2", "#eab47a", "#8a3a1c")),
  "fragrance-world-barakkat-satin-oud-edp": guess(BARAKKAT, barakkat("#f3e6ea", "#c98a96", "#5a2438")),
  "fragrance-world-barakkat-ambre-eve-edp": guess(BARAKKAT, barakkat("#f8ead0", "#d98a35", "#6b3b1c")),
  "french-avenue-liquid-brun-edp": guess("A stately brown bottle in the style of the scent it echoes; the emblem is a plain shield and the metal is from memory.", () => royal("#7a4322", { metal: GOLD, cap: paint("#5a2f18") })),
  "khadlaj-island-extrait": island("#1f8a80", true),
  "khadlaj-island-dreams-extrait": island("#e79ab0", false),
  "khadlaj-island-vanilla-dunes-extrait": island("#e6cf9f", false),
  "bharara-king-edp": king("#221c28"),
  "bharara-king-parfum": king("#4a1822"),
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

  "maison-alhambra-woody-oud-edp": known(() => privateSlab("#3a3336", { cap: "#241f23", metal: STEEL }), "Same bottle as its later name, Dark Aoud."),
  "maison-alhambra-toscano-leather-edp": guess(PRIVATE, () => privateSlab("#4a2a1c", { cap: "#2a1812" })),
  "maison-alhambra-salvo-intense-edp": guess(ECHO, sister(alhambra, "maison-alhambra-salvo-edp", shades("#3a2430", { "#131a2c": -0.6, "#17233e": -0.45, "#1c2f54": -0.25, "#233d6c": 0, "#2f5189": 0.12 }))),
  "maison-alhambra-glacier-bold-edp": guess(ECHO, sister(alhambra, "maison-alhambra-glacier-pour-homme-edp", { "#9fdcf0": "#4a5a80", "#3f9fd0": "#1f2f5c", "#e6fbff": "#9fb4dc", "#1d6f9f": "#0f1734" })),
  "maison-alhambra-jean-lowe-immortel-edp": guess(ECHO, sister(alhambra, "maison-alhambra-jean-lowe-noir-edp", { "#3d2c2c": "#eef4f6", "#6a3a22": "#cfe2ea", "#f3dcb4": INK })),
  "maison-alhambra-kismet-angel-edp": guess(ECHO, sister(alhambra, "maison-alhambra-kismet-magic-edp", { "#b5561f": "#d99a4e", "#2a1a1c": "#fff4dc", [GOLD.lit]: "#8f5a12" })),
  "maison-alhambra-la-rouge-baroque-edp": guess(ECHO, sister(alhambra, "maison-alhambra-baroque-rouge-extrait-extrait", { "#b3182c": "#eab47a", "#e2606a": "#f8efe2" })),
};
