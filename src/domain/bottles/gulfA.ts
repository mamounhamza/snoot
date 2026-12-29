import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, line, type Material, mirrored, mix, paint, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL, WOOD,
} from "./kit";

const NICKEL: Material = { base: "#aeb4c4", lit: "#f4f6fb", shade: "#666c82" };
const ONYX: Material = { base: "#2c2633", lit: "#7d7488", shade: "#120d17" };
const BRASS: Material = { base: "#c9973a", lit: "#f8dc94", shade: "#7e5214" };

/** Flat straight-edged shape from x, y pairs. */
const cut = (...points: number[]) => points.reduce((path, value, i) => path + (i % 2 ? ` ${value}` : `${i ? "L" : "M"}${value}`), "") + "Z";

/** A small faceted stone. */
const gem = (x: number, y: number, r: number, stone: Material = CRYSTAL) =>
  shape(cut(x, y - r, x + r, y, x, y + r, x - r, y), stone.base)
  + shape(cut(x, y - r, x, y, x - r, y), stone.lit) + shape(cut(x + r, y, x, y + r, x, y), stone.shade);

/** A round metal plate with a raised rim and a plain shield in place of the house crest. */
function medal(y: number, r: number, metal: Material, face: string): string {
  return shape(circle(1.5, y + 3, r), "#120d17", 0.35) + shape(circle(0, y, r), metal.shade) + shape(circle(-1, y - 1, r - 1.5), metal.base)
    + line(`M${-r * 0.78} ${y + r * 0.2}A${r * 0.82} ${r * 0.82} 0 0 1 ${r * 0.2} ${y - r * 0.78}`, metal.lit, 3)
    + shape(circle(0, y, r * 0.68), face) + shape(polygon([[-r * 0.34, y - r * 0.38, 1], [r * 0.34, y - r * 0.38, 1], [r * 0.3, y + r * 0.12, 5], [0, y + r * 0.44, 2], [-r * 0.3, y + r * 0.12, 5]]), metal.base)
    + shape(cut(0, y - r * 0.38, r * 0.32, y - r * 0.38, r * 0.28, y + r * 0.14, 0, y + r * 0.42), metal.shade);
}

// Armaf Club de Nuit: a mirrored slab cut like shattered glass, a studded cube cap, and a medallion on a chain.
interface Club { glass: string; shards: readonly string[]; seam: string; cap: Material; stud: Material; metal: Material; face: string; ink: string; clear?: string }
export function club(c: Club): Portrait {
  const facets = [
    cut(-72, -168, -14, -168, -30, -118), cut(-14, -168, 44, -168, 22, -112, -30, -118), cut(44, -168, 72, -168, 72, -104, 22, -112),
    cut(-72, -168, -30, -118, -72, -78), cut(-72, -78, -30, -118, -18, -66), cut(72, -104, 22, -112, 26, -62), cut(72, -104, 26, -62, 72, -34),
    cut(-72, -78, -18, -66, -48, 0, -72, 0), cut(-18, -66, 26, -62, 12, 0, -48, 0), cut(26, -62, 72, -34, 72, 0, 12, 0), cut(-30, -118, 22, -112, 26, -62, -18, -66),
  ];
  const cap = mirrored([[27, -240, 2], [35, -230, 2], [35, -190, 2], [28, -181, 2]]);
  return {
    body: box(70, -168, 0, 5, 7), half: 70, top: -168, glass: c.glass,
    ...(c.clear ? { inner: box(61, -159, -16, 3), liquid: c.clear, fill: -146, opacity: 0.92 } : {}),
    behind: solid(box(19, -184, -164, 1), c.metal, 19) + shape(cap, c.cap.base)
      + shape(cut(-27, -240, 27, -240, 20, -230, -20, -230), c.cap.lit) + shape(cut(-35, -230, -27, -240, -20, -230, -27, -223, -27, -197, -35, -190), mix(c.cap.base, c.cap.lit, 0.5))
      + shape(cut(35, -230, 27, -240, 20, -230, 27, -223, 27, -197, 35, -190), c.cap.shade) + shape(cut(-28, -181, 28, -181, 20, -190, -20, -190), c.cap.shade)
      + [[-19, -222], [19, -222], [-19, -198], [19, -198], [0, -225], [0, -195], [-22, -210], [22, -210]].map(([x, y]) => gem(x, y, 4, c.stud)).join("") + gem(0, -210, 11, CRYSTAL),
    front: facets.map((path, i) => shape(path, c.shards[i % c.shards.length], c.clear ? 0.5 : 1) + line(path, c.seam, 1.5, 0.7)).join("")
      + rect(-70, -9, 140, 9, mix(c.glass, "#120d17", 0.35), 0.7) + rect(-66, -10, 132, 2, "#ffffff", 0.5) + print(-40, [36, 22], c.ink, 5, 5),
    over: line("M-17 -170L-12 -128L0 -114L12 -128L17 -170", c.metal.shade, 3.5) + line("M-17 -171L-12 -129L0 -115L12 -129L17 -171", c.metal.lit, 2)
      + shape(circle(0, -115, 4), c.metal.base) + medal(-87, 27, c.metal, c.face),
    shine: "M-58 -154V-96",
  };
}
export const tones = (base: string, light = "#ffffff", dark = "#120d17") =>
  [mix(base, light, 0.4), mix(base, light, 0.12), mix(base, dark, 0.22), base, mix(base, dark, 0.3), mix(base, light, 0.26), mix(base, dark, 0.12), mix(base, light, 0.08), mix(base, dark, 0.3), mix(base, light, 0.18), mix(base, dark, 0.08)];

// Afnan Supremacy: a heavy block, a round badge, and a drum cap with an upright ring on top.
interface Supreme { glass: string; bands: readonly string[]; cap: Material; ring: Material; badge: Material; face: string; ink: string }
export const supremacy = (s: Supreme): Portrait => ({
  body: box(66, -160, 0, 6, 8), half: 66, top: -160, glass: s.glass,
  behind: line("M-19 -231A19 19 0 1 1 19 -231A19 19 0 1 1 -19 -231Z", s.ring.shade, 10) + line("M-19 -232A19 19 0 1 1 19 -232A19 19 0 1 1 -19 -232Z", s.ring.base, 7)
    + line("M-18 -238A19 19 0 0 1 -4 -250", s.ring.lit, 3.5)
    + solid(box(18, -174, -156, 1), s.badge, 18) + solid(box(31, -211, -170, 4, 2), s.cap, 31) + solid(box(31, -183, -176, 1), s.ring, 31) + solid(box(9, -218, -208, 2), s.ring, 9),
  front: s.bands.map((color, i) => rect(-66, -78 + i * 18, 132, 80, color)).join("")
    + shape(cut(-66, -160, -56, -150, -56, -14, -66, 0), "#ffffff", 0.16) + shape(cut(66, -160, 56, -150, 56, -14, 66, 0), "#0d0912", 0.3)
    + shape(cut(-66, 0, -56, -14, 56, -14, 66, 0), "#0d0912", 0.35) + line("M-56 -150H56V-14H-56Z", s.badge.lit, 1.5, 0.55)
    + medal(-98, 30, s.badge, s.face) + print(-52, [38, 24, 14], s.ink, 5, 5),
  shine: "M-47 -142V-108",
});

// Al Haramain Amber Oud: a metal-look block pressed with wood grain, with a flat name plate.
export function amberOud(metal: Material, grain: string, panel?: string): Portrait {
  const face = panel ?? metal.base;
  const veins = [-46, -35, -23, 23, 35, 46].map((x, i) => {
    const bow = (i % 2 ? 7 : -6);
    return line(`M${x} -186C${x + bow} -150 ${x - bow} -128 ${x} -96S${x + bow} -36 ${x} 0`, i % 2 ? mix(face, "#ffffff", 0.35) : grain, i % 3 ? 2 : 3, 0.85);
  }).join("");
  const knot = [20, 13, 6].map((r, i) => line(`M0 ${-152 - r}C${r * 0.8} ${-152 - r * 0.6} ${r * 0.8} ${-152 + r * 0.6} 0 ${-152 + r}C${-r * 0.8} ${-152 + r * 0.6} ${-r * 0.8} ${-152 - r * 0.6} 0 ${-152 - r}Z`, i % 2 ? mix(face, "#ffffff", 0.35) : grain, 2, 0.85)).join("");
  return {
    body: box(64, -186, 0, 5, 6), half: 64, top: -186, glass: metal.base,
    behind: solid(box(20, -200, -182, 1), metal, 20) + solid(box(35, -250, -197, 4, 2), metal, 35) + ribs(35, -240, -207, 8, grain, 0.45) + rect(-35, -206, 70, 3, metal.shade) + rect(-35, -243, 70, 2, metal.lit),
    front: rect(-54, -176, 108, 164, face) + clipped(box(54, -176, -12, 2), veins + knot + line("M-8 0C-14 -20 -4 -36 0 -50C6 -36 12 -20 8 0", grain, 2, 0.85))
      + line("M-54 -176H54V-12H-54Z", metal.shade, 2) + line("M-52 -14V-174H52", metal.lit, 1.5)
      + rect(-36, -112, 74, 56, metal.shade) + rect(-38, -115, 74, 56, metal.base) + line("M-34 -111H32V-63H-34Z", metal.lit, 1.5)
      + shape(cut(-1, -107, 5, -100, -1, -93, -7, -100), metal.shade) + print(-86, [26, 18], mix(metal.shade, "#120d17", 0.35), 5, 5, -1),
    shine: "M-42 -164V-126",
  };
}

const scales = (half: number, top: number, bottom: number, color: string) => {
  const rows: string[] = [];
  for (let y = top, row = 0; y < bottom + 8; y += 8, row++)
    for (let x = -half + (row % 2 ? 6 : 0); x <= half; x += 12) rows.push(`M${x - 5} ${y}L${x} ${y - 6}L${x + 5} ${y}L${x} ${y + 6}Z`);
  return shape(rows.join(""), color);
};

const RAINBOW = ["#f7b9d3", "#c9b6f2", "#9fd6ee", "#fbe0a6", "#f59fbb", "#a9e6d4", "#b3a5ee", "#f9c9a4", "#94c9ee", "#ee9fcf", "#fdeccb"];

export const gulfA: Drawings = {
  "armaf-club-de-nuit-intense-man-edt": {
    sure: true,
    draw: () => club({ glass: "#2a2430", shards: tones("#2f2937", "#a9a2b6"), seam: "#8d8799", cap: ONYX, stud: STEEL, metal: STEEL, face: "#2a2430", ink: "#d5d8e2" }),
  },
  "armaf-club-de-nuit-milestone-edp": {
    sure: true,
    draw: () => club({ glass: "#d9a441", shards: tones("#dca944", "#fff3c4", "#7a4a0c"), seam: "#fff0bd", cap: GOLD, stud: paint("#b9801f"), metal: BRASS, face: "#f6dc97", ink: "#6b410c" }),
  },
  "armaf-club-de-nuit-iconic-edp": {
    sure: true, note: "Blue metallic glass, gold accents and the charm are described; which cap parts are gold is not.",
    draw: () => club({ glass: "#1d3f8f", shards: tones("#2350ad", "#a5c4ff", "#0a1440"), seam: "#8fb0f2", cap: paint("#1f469b"), stud: GOLD, metal: GOLD, face: "#173577", ink: "#f0c869" }),
  },
  "armaf-club-de-nuit-sillage-edp": {
    sure: true,
    draw: () => club({ glass: "#c4cad8", shards: tones("#cbd1de", "#ffffff", "#4c546e"), seam: "#ffffff", cap: STEEL, stud: NICKEL, metal: NICKEL, face: "#eef1f7", ink: "#59607a" }),
  },
  "armaf-club-de-nuit-untold-edp": {
    sure: true, note: "One seller calls it smoky grey; the rainbow finish with gold accents is the usual description.",
    draw: () => club({ glass: "#e8c4e4", shards: RAINBOW, seam: "#ffffff", cap: { base: "#e9c9ea", lit: "#fdf0c9", shade: "#8d86cf" }, stud: GOLD, metal: GOLD, face: "#fbe6f0", ink: "#7d4a86" }),
  },
  "armaf-club-de-nuit-urban-man-elixir-edp": {
    sure: false, note: "Dark faceted glass with metal accents is described; the exact dark shade is a guess.",
    draw: () => club({ glass: "#46505f", shards: tones("#4b5767", "#c3d0dd", "#0f141d"), seam: "#a9b7c6", cap: paint("#3a4351"), stud: { base: "#c98a5c", lit: "#f3c9a4", shade: "#7d4826" }, metal: { base: "#c98a5c", lit: "#f6d2b2", shade: "#7d4826" }, face: "#333c49", ink: "#f0bd94" }),
  },
  "armaf-club-de-nuit-woman-edp": {
    sure: true,
    draw: () => club({ glass: "#f3a9b8", shards: ["#ffdfe4", "#f9bcc8", "#ee95a9", "#fbcdd5", "#f0a0b1"], seam: "#fff1f3", cap: GOLD, stud: CRYSTAL, metal: GOLD, face: "#fbd5db", ink: "#93491f", clear: "#f08f9c" }),
  },
  "armaf-tres-nuit-edt": {
    sure: false, note: "Near-black blue glass, leather trim and a heavy cap are described; the outline and trim layout are guesses.",
    draw: () => ({
      body: mirrored([[56, -176, 12], [66, -160, 8], [66, 0, 9]]), half: 66, top: -176, glass: "#121d47",
      behind: solid(box(20, -192, -170, 2), NICKEL, 20) + solid(box(34, -244, -188, 5, 2), paint("#16234f"), 34) + solid(box(34, -199, -190, 1), NICKEL, 34) + solid(box(29, -248, -242, 2), NICKEL, 29),
      front: shape(mirrored([[48, -166, 8], [56, -154, 6], [56, -16, 5]]), "#1b2d69") + shape(cut(-56, -16, -56, -70, 18, -16), "#28418c") + shape(cut(-56, -118, -56, -166, 30, -166, -14, -118), "#28418c")
        + rect(-66, -14, 132, 14, "#33509f") + rect(-66, -14, 132, 2, "#8aa3e6")
        + rect(-66, -118, 132, 58, "#6e3a1d") + rect(-66, -116, 132, 54, "#a65a2c") + rect(-66, -116, 26, 54, "#c4753f") + rect(44, -116, 22, 54, "#7f421f")
        + line("M-66 -110.500H66M-66 -67.500H66", "#f3c595", 2).replace(/\/>$/, ' stroke-dasharray="6 4"/>')
        + rect(-35, -107, 72, 38, "#4a2511") + rect(-36, -109, 72, 38, NICKEL.base) + rect(-36, -109, 72, 3, NICKEL.lit) + rect(26, -106, 10, 35, NICKEL.shade, 0.5)
        + print(-99, [25, 16, 10], "#22305f", 5, 4),
      shine: "M-46 -156V-126",
    }),
  },
  "armaf-ventana-pour-homme-edp": {
    sure: false, note: "Smartphone-like dark slab, steel accents and a huge cap are described; stripe layout and cap shape are guesses.",
    draw: () => ({
      body: box(62, -172, 0, 14), half: 62, top: -172, glass: NICKEL.base,
      behind: solid(box(30, -186, -166, 2), ONYX, 30) + solid(box(46, -250, -182, 8, 3), STEEL, 46) + ribs(46, -236, -196, 12, NICKEL.shade, 0.65) + rect(-46, -238, 92, 2, NICKEL.shade) + rect(-46, -196, 92, 3, NICKEL.shade),
      front: shape(box(60, -170, -2, 12), STEEL.lit) + shape(box(58, -168, -3, 11), NICKEL.shade) + shape(box(53, -162, -10, 8), "#1f1b26")
        + clipped(box(53, -162, -10, 8), Array.from({ length: 11 }, (_, i) => rect(-49 + i * 9, -162, 3.5, 152, i < 5 ? "#6d6b7a" : "#474454")).join("") + shape(cut(-53, -162, -4, -162, -53, -70), "#ffffff", 0.14))
        + rect(-40, -112, 82, 56, "#0f0b14") + rect(-41, -114, 82, 56, NICKEL.base) + rect(-41, -114, 82, 3, "#ffffff") + rect(-41, -61, 82, 3, NICKEL.shade) + print(-101, [31, 20, 12], "#26212e", 7, 5),
      shine: false,
    }),
  },
  "afnan-9pm-edp": {
    sure: true, note: "Tall black slab with a heavy metal ball cap; cap color is reported as black.",
    draw: () => ({
      body: box(57, -188, 0, 7, 9), half: 57, top: -188, glass: "#1e1925",
      behind: solid(box(17, -204, -182, 1), NICKEL, 17) + shape(circle(0, -230, 32), "#150f1a") + shape(circle(-3, -232, 28), "#352e3e")
        + shape("M-28 -218A31 31 0 0 0 28 -216A42 42 0 0 1 -28 -218Z", "#0b0810") + shape(circle(-12, -243, 7), "#ffffff", 0.85) + line("M-26 -229A26 26 0 0 0 -13 -208", "#85798f", 3) + solid(box(21, -204, -197, 1), STEEL, 21),
      front: shape(cut(-57, -188, -48, -178, -48, -12, -57, 0), "#6c6278") + shape(cut(-57, -188, 57, -188, 48, -178, -48, -178), "#4d4458") + shape(cut(57, -188, 48, -178, 48, -12, 57, 0), "#0c0911") + shape(cut(-57, 0, -48, -12, 48, -12, 57, 0), "#3a3245")
        + shape(cut(-48, -178, 24, -178, -48, -62), "#302938") + line("M-48 -178H48V-12H-48Z", "#8c8398", 1.5)
        + shape(cut(47, -13, 47, -84, -10, -13), "#120d18") + rect(-34, -120, 68, 13, STEEL.base) + rect(-34, -120, 68, 3, STEEL.lit) + rect(-34, -101, 68, 13, STEEL.base) + rect(-34, -101, 68, 3, STEEL.lit) + rect(-34, -80, 68, 2, "#8c8398") + print(-48, [32, 20], "#8c8398", 4, 5),
      shine: "M-38 -166V-132",
    }),
  },
  "afnan-supremacy-in-oud-edp": {
    sure: true,
    draw: () => supremacy({ glass: "#241c22", bands: ["#2d2226", "#3b2a27", "#4d3527"], cap: GOLD, ring: GOLD, badge: GOLD, face: "#2a1f22", ink: "#e9bd5c" }),
  },
  "afnan-supremacy-incense-edp": {
    sure: false, note: "Sellers disagree: some say blue, some say matte black. Drawn as a dark metallic blue.",
    draw: () => supremacy({ glass: "#16224a", bands: ["#1c2f66", "#244187", "#3158a8"], cap: paint("#1c2c5c"), ring: STEEL, badge: STEEL, face: "#1a2a5c", ink: "#ccd6ee" }),
  },
  "afnan-supremacy-not-only-intense-edp": {
    sure: true, note: "Black fading to grey, with black cap, ring and badge.",
    draw: () => supremacy({ glass: "#1f1a24", bands: ["#46414e", "#77727f", "#a9a5b0"], cap: ONYX, ring: BLACK, badge: { base: "#3a3342", lit: "#a49bb0", shade: "#0f0a13" }, face: "#17121c", ink: "#1f1a24" }),
  },
  "rasasi-hawas-for-him-edp": {
    sure: false, note: "Pale lavender-grey glass and a silver snakeskin cap are described; the outline is from memory.",
    draw: () => ({
      body: mirrored([[50, -168, 14], [68, -146, 18], [64, 0, 13]]), half: 68, top: -168,
      inner: mirrored([[42, -158, 10], [57, -140, 14], [54, -20, 9]]), glass: "#c3c4e6", opacity: 0.92, liquid: "#a3b9e8", fill: -140,
      behind: solid(box(28, -180, -162, 1), NICKEL, 28) + solid(mirrored([[38, -244, 7], [43, -178, 3]]), STEEL, 42)
        + clipped(mirrored([[38, -236, 0], [42, -188, 0]]), scales(44, -234, -190, NICKEL.shade) + rect(-30, -240, 8, 56, "#ffffff", 0.5)) + rect(-39, -237, 78, 3, "#ffffff") + rect(-42, -189, 84, 3, NICKEL.shade),
      front: shape(cut(-54, -20, -54, -90, -20, -20), "#ffffff", 0.3) + shape(cut(57, -140, 54, -20, 34, -20), "#6f83c6", 0.4) + rect(-60, -16, 120, 4, "#ffffff", 0.7)
        + rect(-1.5, -158, 3, 128, "#ffffff", 0.6) + rect(-36, -106, 72, 46, NICKEL.shade) + rect(-37, -108, 73, 46, STEEL.base) + line("M-33 -104H32V-66H-33Z", "#ffffff", 1.5) + print(-96, [26, 17, 10], "#4c4f7d", 6, 4),
      shine: "M-46 -132V-92",
    }),
  },
  "rasasi-la-yuqawam-edp": {
    sure: false, note: "Burnished gold leaf and a wooden cap are described; the flat rectangular outline is a guess.",
    draw: () => ({
      body: box(60, -178, 0, 5, 7), half: 60, top: -178, glass: "#b07a2c",
      behind: solid(box(18, -194, -172, 1), BRASS, 18) + solid(box(32, -246, -190, 4, 2), WOOD, 32)
        + clipped(box(32, -246, -190, 4, 2), line("M-14 -246C-8 -228 -18 -212 -12 -190M-2 -246C6 -226 -6 -210 2 -190M16 -246C10 -224 22 -212 16 -190M26 -246C22 -228 30 -208 25 -190", WOOD.shade, 2, 0.75)) + solid(box(32, -196, -189, 1), BRASS, 32),
      front: [
        [-60, -178, -22, -178, -28, -150, -44, -140, -60, -146], [-18, -178, 26, -178, 18, -158, -4, -146, -24, -154], [30, -178, 60, -178, 60, -136, 40, -144, 24, -156],
        [-60, -140, -42, -134, -26, -144, -30, -118, -60, -108], [-22, -146, 14, -152, 34, -138, 22, -122, -24, -120], [40, -138, 60, -130, 60, -98, 38, -106, 28, -122],
        [-60, -50, -34, -56, -26, -34, -42, -20, -60, -26], [-28, -54, 16, -56, 22, -36, -4, -22, -20, -32], [22, -56, 60, -60, 60, -28, 36, -20, 28, -36],
        [-60, -20, -40, -14, -18, -26, -8, 0, -60, 0], [0, -20, 26, -32, 38, -14, 60, -22, 60, 0, -2, 0],
      ].map((leaf, i) => shape(cut(...leaf), ["#d9aa4a", "#c79338", "#e9c670", "#bc872f"][i % 4])).join("")
        + line("M-60 -178H60V0H-60Z", "#7a4c14", 5) + rect(-42, -114, 86, 58, "#5a3510") + rect(-43, -116, 86, 58, "#2c1a14") + line("M-39 -112H39V-62H-39Z", "#e8bd5e", 1.5) + print(-101, [28, 19, 11], "#f3d384", 6, 5),
      shine: "M-48 -164V-126",
    }),
  },
  "al-haramain-amber-oud-gold-edition-edp": {
    sure: true, note: "Gold block pressed with wood grain is described; the cap (only called solid) and name plate are guesses.",
    draw: () => amberOud({ base: "#dfae48", lit: "#ffeab0", shade: "#94601a" }, "#a87322"),
  },
  "al-haramain-laventure-edp": {
    sure: false, note: "A square metal and dark glass bottle is described; cap and layout are guesses.",
    draw: () => ({
      body: box(74, -164, 0, 6, 8), half: 74, top: -164, glass: NICKEL.base,
      behind: solid(box(22, -180, -158, 1), ONYX, 22) + solid(box(38, -236, -176, 4, 2), STEEL, 38) + rect(-38, -218, 76, 24, ONYX.base) + rect(-26, -218, 8, 24, ONYX.lit) + rect(-38, -220, 76, 2, NICKEL.shade) + rect(-38, -194, 76, 2, NICKEL.shade),
      front: shape(cut(-74, -164, 74, -164, 62, -152, -62, -152), "#eef1f7") + shape(cut(74, -164, 74, 0, 62, -12, 62, -152), NICKEL.shade) + shape(cut(-74, 0, 74, 0, 62, -12, -62, -12), "#868da2")
        + rect(-62, -152, 124, 140, "#262029") + shape(cut(-62, -152, 14, -152, -62, -40), "#3d3545") + shape(cut(62, -12, 62, -70, 4, -12), "#17121b")
        + rect(-62, -114, 124, 62, "#120d17") + rect(-62, -112, 124, 58, STEEL.base) + rect(-62, -112, 124, 3, "#ffffff") + rect(-62, -57, 124, 3, NICKEL.shade)
        + [[-54, -104], [54, -104], [-54, -62], [54, -62]].map(([x, y]) => shape(circle(x, y, 3), NICKEL.shade)).join("") + print(-98, [40, 26, 15], "#2c2633", 7, 5),
      shine: "M-50 -142V-122",
    }),
  },
  "al-haramain-amber-oud-rouge-edp": {
    sure: true, note: "Metallic gold block with a red front panel is described; the cap (only called solid) and name plate are guesses.",
    draw: () => amberOud({ base: "#dfae48", lit: "#ffeab0", shade: "#94601a" }, "#7a1020", "#b81e33"),
  },
  "al-haramain-detour-noir-edp": {
    sure: false, note: "Only known to be unconventional, with a silver cap that fits one way round. The slanted shape is a guess.",
    draw: () => ({
      body: polygon([[-60, -152, 10], [62, -190, 12], [62, 0, 10], [-60, 0, 10]]), half: 62, top: -190, glass: "#27212e",
      behind: shape(cut(-18, -186, 22, -199, 22, -168, -18, -156), NICKEL.shade)
        + shape(polygon([[-30, -226, 4], [32, -250, 5], [34, -192, 2], [-30, -172, 3]]), STEEL.base) + shape(cut(14, -241, 32, -248, 34, -192, 14, -186), NICKEL.shade) + shape(cut(-22, -227, -13, -230, -13, -179, -22, -176), "#ffffff"),
      front: shape(cut(-62, -152, 60, -192, 60, -178, -62, -138), "#6f667c") + shape(cut(-62, -138, 60, -178, -62, -46), "#3a3344") + shape(cut(66, -110, 66, 0, -40, 0), "#17121b")
        + line("M-62 -46L66 -122", "#c3c8d6", 3) + line("M-62 -38L66 -114", "#7b8196", 1.5) + print(-44, [30, 18], STEEL.base, 6, 5, 20),
      shine: "M-46 -132V-92",
    }),
  },
};
