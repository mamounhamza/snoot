import { BLACK, box, circle, clipped, type Corner, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, PAPER, paint, place, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL } from "./kit";

const SILVER_PRINT = "#e4e8ef";

/** Turns one drawn piece around a point, for sunbursts and crystal settings. */
const around = (piece: string, x: number, y: number, count: number, start = 0) =>
  Array.from({ length: count }, (_, i) => place(piece, x, y, start + (360 / count) * i)).join("");

/** A faceted stone: a dark rim, a bright table and two flat facets. */
const gem = (x: number, y: number, r: number, color: string) =>
  shape(circle(x, y, r), mix(color, INK, 0.35)) + shape(circle(x, y, r * 0.76), color)
  + shape(polygon([[x - r * 0.6, y - r * 0.2, 0], [x, y - r * 0.62, 0], [x, y + r * 0.1, 0]]), "#ffffff", 0.85);

// ---------------------------------------------------------------- Creed: the hip flask

const FLASK: readonly Corner[] = [[23, -203, 2], [25, -184, 14], [65, -168, 26], [70, -20, 60], [66, 0, 12]];
const FLASK_INNER: readonly Corner[] = [[15, -196, 2], [17, -178, 14], [56, -160, 22], [60, -30, 50], [56, -17, 9]];

interface Flask { glass: string; cap: Material; ring: Material; raised: string; ink: string; liquid?: string; label?: string }

export function creed({ glass, cap, ring, raised, ink, liquid, label }: Flask): Portrait {
  const plate = box(37, -112, -36, 3);
  return {
    body: mirrored(FLASK), half: 70, top: -203, glass,
    inner: liquid ? mirrored(FLASK_INNER) : undefined, liquid, fill: -158,
    behind: solid(box(19, -214, -196, 2), ring, 19),
    front: (liquid ? "" : line(mirrored([[55, -156, 20], [59, -20, 44], [56, -13, 8]]), raised, 2.5, 0.55))
      // Raised letters across the shoulders, reduced to blocks.
      + [-34, -17, 0, 17, 34].map((x) => rect(x - 5.5, -147, 11, 15, raised) + rect(x - 5.5, -134, 11, 2, INK, 0.25)).join("")
      + (label
        ? shape(plate, label) + line(box(33, -108, -40, 2), ink, 1.5) + shape(polygon([[-13, -99, 3], [13, -99, 3], [12, -80, 6], [0, -69, 3], [-12, -80, 6]]), ink)
          + shape(polygon([[-7, -94, 2], [7, -94, 2], [6, -82, 4], [0, -76, 2], [-6, -82, 4]]), label) + print(-60, [24, 14], ink, 5, 5)
        : print(-46, [34, 20, 10], ink, 5, 5)),
    over: solid(mirrored([[27, -258, 7], [30, -211, 3]]), cap, 29)
      + ribs(28, -248, -217, 9, cap.shade, 0.55) + rect(-29, -217, 58, 4, cap.lit, 0.6)
      + line("M-23 -251H23", cap.lit, 2.5, 0.8),
    shine: liquid ? undefined : "M-54 -146V-84",
  };
}

// ---------------------------------------------------------------- Maison Francis Kurkdjian: the Paris block

interface Block { glass: string; liquid: string; label: string; edge: string; ink: string; tinted?: boolean }

export function kurkdjian({ glass, liquid, label, edge, ink, tinted }: Block): Portrait {
  return {
    body: mirrored([[57, -184, 4], [62, -177, 4], [62, 0, 5]]), half: 62, top: -184,
    inner: mirrored([[51, -171, 5], [51, -27, 9]]), glass, opacity: tinted ? 0.96 : 0.78, liquid, fill: tinted ? -175 : -160,
    behind: solid(box(17, -200, -182, 1), GOLD, 17) + rect(-17, -190, 34, 2.5, GOLD.shade, 0.7),
    front: rect(-62, -20, 124, 3, "#ffffff", 0.6) + shape(polygon([[-62, 0, 0], [-51, -19, 0], [51, -19, 0], [62, 0, 0]]), "#ffffff", tinted ? 0.16 : 0.34)
      + rect(-32, -120, 64, 64, edge) + rect(-29, -117, 58, 58, label) + line("M-24 -112H24V-64H-24Z", ink, 1.5, 0.8)
      + print(-103, [17, 11], ink, 5, 4) + rect(-6, -84, 12, 2, ink) + print(-77, [14], ink, 3),
    // The cap is a bevelled block, like a roofline: a flat top over sloping sides.
    over: solid(mirrored([[23, -248, 1], [31, -238, 1], [31, -201, 1], [27, -196, 1]]), GOLD, 31)
      + shape(polygon([[-23, -248, 0], [23, -248, 0], [31, -238, 0], [-31, -238, 0]]), GOLD.lit)
      + shape(polygon([[-31, -201, 0], [31, -201, 0], [27, -196, 0], [-27, -196, 0]]), GOLD.shade) + line("M-31 -238H31", GOLD.shade, 1.5, 0.6),
    shine: "M-45 -156V-126",
  };
}

// ---------------------------------------------------------------- Le Labo: the lab flask with a typed label

export function leLabo(liquid: string, title: readonly number[], note: readonly number[]): Portrait {
  return {
    body: mirrored([[20, -183, 2], [22, -168, 6], [62, -162, 16], [62, 0, 9]]), half: 62, top: -183,
    inner: mirrored([[12, -176, 2], [14, -160, 5], [53, -153, 11], [53, -17, 8]]), glass: "#ffffff", liquid, fill: -140,
    behind: solid(box(16, -198, -178, 1), STEEL, 16),
    front: rect(-62, -118, 124, 82, "#f7f0df") + rect(38, -118, 24, 82, INK, 0.1) + rect(-62, -118, 124, 2, "#cfc3aa") + rect(-62, -38, 124, 2, "#cfc3aa")
      + print(-109, [26], INK, 3) + line("M-52 -100H52", INK, 1.5) + print(-93, title, INK, 9, 5)
      + line("M-52 -65H52", INK, 1.5) + print(-59, note, INK, 2.5, 3) + rect(-52, -46, 22, 2.5, INK) + rect(26, -46, 26, 2.5, INK),
    over: solid(box(25, -244, -190, 3, 1), STEEL, 25) + rect(-25, -199, 50, 2, STEEL.shade) + rect(-25, -238, 50, 2, STEEL.shade, 0.5),
    shine: "M-45 -148V-126",
  };
}

// ---------------------------------------------------------------- Byredo: the round flacon under a dome

export function byredo(liquid: string, title: readonly number[]): Portrait {
  return {
    body: mirrored([[27, -174, 3], [68, -168, 30], [68, 0, 13]]), half: 68, top: -174,
    inner: mirrored([[20, -165, 3], [58, -159, 24], [58, -20, 12]]), glass: "#ffffff", liquid, fill: -144,
    behind: solid(box(24, -184, -168, 1), STEEL, 24),
    front: shape(oval(0, -10, 54, 5), "#ffffff", 0.6) + rect(-37, -104, 74, 54, PAPER) + line("M-37 -104H37V-50H-37Z", "#cfc6bd", 1.5)
      + print(-94, [15], INK, 5) + print(-80, title, INK, 4, 4) + print(-59, [9], INK, 2.5),
    over: solid(`M-46 -180V-192A46 46 0 0 1 46 -192V-180Q46 -178 44 -178H-44Q-46 -178 -46 -180Z`, BLACK, 46)
      + line("M-46 -182H46", BLACK.lit, 1.5, 0.7),
    shine: "M-50 -128V-74",
  };
}

// ---------------------------------------------------------------- Diptyque: the upright oval

export function diptyque(liquid: string, scene: string): Portrait {
  const label = oval(0, -92, 41, 55);
  return {
    body: "M-15 -192H15C48 -190 72 -152 72 -98C72 -52 56 -18 38 -3Q34 0 28 0H-28Q-34 0 -38 -3C-56 -18 -72 -52 -72 -98C-72 -152 -48 -190 -15 -192Z",
    half: 72, top: -192, glass: "#ffffff", liquid, fill: -160,
    inner: "M-10 -183H10C40 -181 62 -146 62 -98C62 -58 48 -29 32 -16H-32C-48 -29 -62 -58 -62 -98C-62 -146 -40 -181 -10 -183Z",
    behind: solid(box(16, -203, -187, 1), BLACK, 16),
    front: shape(label, PAPER) + clipped(label, scene) + line(label, INK, 2.5) + line(oval(0, -92, 36.5, 50.5), INK, 1.5, 0.75),
    over: solid(box(23, -250, -198, 3, 2), BLACK, 23) + rect(-23, -204, 46, 2, BLACK.lit, 0.7),
    shine: "M-54 -128V-72",
  };
}

/** The title in the middle of the oval, as scattered letters. */
export const scattered = (y: number) => rect(-22, y - 5, 44, 16, PAPER) + [-17, -10, -3, 4, 11].map((x, i) => rect(x, y + (i % 2 ? 2.5 : -1), 5, 5, INK)).join("");

// ---------------------------------------------------------------- Parfums de Marly

/** The men's flask: broad shoulders, a slow taper, a round relief and a crowned cap. */
export function marlyMen(color: string, metal: Material): Portrait {
  const light = mix(color, "#ffffff", 0.32);
  const dark = mix(color, INK, 0.45);
  // A pair of scrolling plumes, in place of the house's horses.
  const plume = (tone: string) => line("M3 22C16 16 25 4 20 -8C17 -16 7 -14 8 -7C9 -2 15 -3 15 -7", tone, 4)
    + shape("M4 14C2 4 3 -14 2 -26C8 -20 9 -14 7 -9C13 0 11 8 4 14Z", tone) + shape("M10 21C18 21 25 16 27 8C20 9 14 13 10 21Z", tone);
  return {
    body: mirrored([[24, -192, 3], [28, -182, 10], [78, -168, 34], [66, 0, 13]]), half: 76, top: -192, glass: color,
    behind: solid(box(20, -204, -186, 2), metal, 20),
    front: line(mirrored([[64, -158, 26], [55, -12, 9]]), light, 2.5, 0.65)
      + shape(circle(0, -104, 40), dark) + shape(circle(0, -104, 36.5), metal.base) + shape(circle(0, -104, 33), color)
      + place(plume(metal.base) + `<g transform="scale(-1 1)">${plume(metal.lit)}</g>`, 0, -103)
      + print(-49, [36, 23], metal.lit, 6, 5) + print(-26, [13], metal.base, 3),
    over: solid(mirrored([[13, -254, 6], [27, -247, 9], [30, -214, 3], [33, -210, 2], [33, -199, 2]]), metal, 32)
      + ribs(28, -240, -215, 8, metal.shade, 0.55) + line("M-31 -211H31", metal.shade, 2) + shape(oval(0, -255, 9, 5), metal.lit),
    shine: "M-59 -140V-88",
  };
}

/** The women's flacon: a curved urn, a baroque frame, a jewelled lid and a tassel. */
export function marlyWomen(color: string, tassel: string, frame: string, ink: string): Portrait {
  const strand = paint(tassel);
  return {
    body: "M-23 -184H23C27 -170 74 -168 75 -128C76 -92 54 -60 54 -22C54 -14 60 -10 60 -5Q60 0 54 0H-54Q-60 0 -60 -5C-60 -10 -54 -14 -54 -22C-54 -60 -76 -92 -75 -128C-74 -168 -27 -170 -23 -184Z",
    half: 74, top: -184, glass: color,
    behind: solid(box(19, -199, -178, 2), STEEL, 19),
    front: line("M-54 -22H54", mix(color, INK, 0.3), 2.5, 0.6)
      + shape(oval(0, -92, 35, 43), mix(color, INK, 0.2)) + shape(oval(0, -92, 32, 40), frame) + shape(oval(0, -92, 28, 36), color)
      + [[0, -134], [0, -50], [-34, -92], [34, -92]].map(([x, y]) => shape(circle(x, y, 6), frame) + shape(circle(x, y, 2.5), mix(color, INK, 0.25))).join("")
      + print(-104, [20, 14], ink, 6, 6) + print(-79, [9], ink, 3),
    over: line("M-25 -181Q0 -171 25 -181", strand.shade, 6) + line("M-25 -182Q0 -173 25 -182", strand.base, 3)
      + line("M20 -179C31 -170 49 -166 53 -150", strand.shade, 3.5)
      + place(shape(circle(49, -146, 7), strand.shade) + shape(circle(48, -147, 5), strand.lit) + rect(42, -140, 14, 4, STEEL.lit) + rect(42, -136, 14, 2, STEEL.shade)
      + shape(polygon([[42, -134, 0], [56, -134, 0], [62, -82, 2], [36, -82, 2]]), strand.base)
      + shape(polygon([[51, -134, 0], [56, -134, 0], [62, -82, 2], [53, -82, 0]]), strand.shade) + line("M45 -132L41 -83M49 -132L47.5 -83", strand.shade, 1.5), 4, 0)
      + solid(mirrored([[18, -236, 10], [31, -224, 10], [29, -199, 2], [32, -195, 1], [32, -187, 2]]), STEEL, 31)
      + line("M-30 -198H30", STEEL.shade, 2) + ribs(28, -221, -200, 7, STEEL.shade, 0.45) + gem(0, -243, 12, "#dcecf6"),
    shine: "M-59 -142V-112",
  };
}

// ---------------------------------------------------------------- Louis Vuitton: the clean cylinder

export function vuitton(p: Pick<Portrait, "glass" | "liquid" | "opacity">, ink: string): Portrait {
  return {
    ...p, body: mirrored([[24, -190, 3], [28, -180, 8], [59, -172, 30], [59, 0, 14]]), half: 59, top: -190, fill: p.opacity ? -186 : -150,
    inner: mirrored([[17, -181, 3], [20, -171, 7], [49, -163, 23], [49, -21, 14]]),
    behind: solid(box(20, -200, -184, 1), GOLD, 20),
    front: shape(oval(0, -11, 46, 5), "#ffffff", p.opacity ? 0.12 : 0.55) + print(-82, [31], ink, 5) + print(-68, [21, 13], ink, 3.5, 4),
    over: solid(box(29, -255, -198, 6, 2), BLACK, 29) + rect(-29, -204, 58, 4.5, GOLD.base) + rect(11, -204, 18, 4.5, GOLD.shade)
      + shape(circle(0, -229, 8), GOLD.shade) + shape(circle(0, -229, 6), GOLD.base),
    shine: "M-42 -146V-98",
  };
}

// ---------------------------------------------------------------- The drawings

const lapping = (y: number) => line(`M-44 ${y}q5.5 -5 11 0t11 0t11 0t11 0t11 0t11 0t11 0t11 0`, INK, 2);

export const nicheA: Drawings = {
  "creed-aventus-edp": { sure: true, note: "Clear flask, black cap and rider label are confirmed; a plain shield stands in for the emblem.",
    draw: () => creed({ glass: "#ffffff", cap: BLACK, ring: STEEL, raised: "#f4f7fb", ink: SILVER_PRINT, liquid: "#efdc9c", label: "#1c1a20" }) },
  "creed-green-irish-tweed-edp": { sure: true,
    draw: () => creed({ glass: "#17352b", cap: paint("#14241f"), ring: STEEL, raised: "#3c6654", ink: SILVER_PRINT }) },
  "creed-silver-mountain-water-edp": { sure: true, note: "Most listings give a silver cap; some photo captions call it dark.",
    draw: () => creed({ glass: "#f7f8fa", cap: STEEL, ring: STEEL, raised: "#c6ccd8", ink: "#6d768c" }) },
  "creed-millesime-imperial-edp": { sure: true,
    draw: () => creed({ glass: "#dcaa45", cap: GOLD, ring: GOLD, raised: "#f8dc94", ink: "#7d4d10" }) },
  "maison-francis-kurkdjian-baccarat-rouge-540-edp": { sure: true,
    draw: () => kurkdjian({ glass: "#ffffff", liquid: "#f2b98a", label: "#b3142c", edge: GOLD.base, ink: "#ffe5a0" }) },
  "maison-francis-kurkdjian-baccarat-rouge-540-extrait": { sure: true, note: "The red glass is confirmed; the gold label is from memory.",
    draw: () => kurkdjian({ glass: "#c3122d", liquid: "#a30a22", label: "#e9bd5c", edge: GOLD.shade, ink: "#7a0f1c", tinted: true }) },
  "maison-francis-kurkdjian-grand-soir-edp": { sure: false, note: "House bottle and amber juice are known; the label color is a guess.",
    draw: () => kurkdjian({ glass: "#ffffff", liquid: "#d9822b", label: "#e9bd5c", edge: GOLD.shade, ink: "#4a2a12" }) },
  "le-labo-santal-33-edp": { sure: false, note: "Clear lab bottle, typed label and silver accents are known; the exact cap could not be confirmed.",
    draw: () => leLabo("#ecc983", [43, 15], [40, 32]) },
  "le-labo-another-13-edp": { sure: false, note: "As Santal 33: the exact cap could not be confirmed.",
    draw: () => leLabo("#eef0e6", [48, 11], [34, 42]) },
  "le-labo-rose-31-edp": { sure: false, note: "As Santal 33: the exact cap could not be confirmed.",
    draw: () => leLabo("#f3cdb6", [31, 15], [44, 26]) },
  "byredo-mojave-ghost-edp": { sure: true, draw: () => byredo("#f3e3d3", [27, 19]) },
  "byredo-bal-dafrique-edp": { sure: true, draw: () => byredo("#f1d670", [31]) },
  "diptyque-philosykos-edt": { sure: true,
    draw: () => {
      const leaf = shape("M0 0C-3 -7 -13 -5 -15 -12C-9 -12 -9 -15 -13 -21C-6 -20 -4 -24 0 -31C4 -24 6 -20 13 -21C9 -15 9 -12 15 -12C13 -5 3 -7 0 0Z", INK) + line("M0 -2V-24", PAPER, 1.5);
      return diptyque("#e9e6ae", line("M0 -106V-122M0 -108L-12 -116M0 -108L12 -116", INK, 2.5) + place(leaf, 0, -115) + place(leaf, -9, -112, -72) + place(leaf, 9, -112, 72)
        + scattered(-97) + line("M0 -80C3 -70 -3 -60 0 -36", INK, 4) + place(leaf, 4, -58, 62)
        + shape("M-13 -78C-19 -72 -24 -66 -20 -60C-16 -56 -9 -58 -8 -64C-7 -70 -10 -73 -13 -78Z", INK) + rect(-40, -44, 80, 8, INK));
    } },
  "diptyque-tam-dao-edt": { sure: false, note: "The oval bottle is right; the trees and elephant follow the house's story, not a confirmed label.",
    draw: () => diptyque("#ecdba6", rect(-34, -140, 4.5, 98, INK) + rect(30.5, -140, 3.5, 98, INK) + rect(-13, -134, 3.5, 26, INK) + rect(9, -134, 3.5, 26, INK)
      + [[-32, -126, 13], [-11, -134, 14], [11, -130, 13], [32, -122, 11]].map(([x, y, half]) => shape(`M${x - half} ${y}Q${x - half} ${y - 13} ${x} ${y - 13}T${x + half} ${y}Z`, INK)).join("")
      + scattered(-98)
      + place(shape("M-21 0V-18C-21 -30 -10 -35 3 -33C13 -36 21 -31 22 -21C23 -14 23 -9 27 -8V-4C20 -3 18 -9 17 -16C15 -13 12 -12 9 -12V0H2V-11H-12V0Z", INK)
        + line("M5 -29C1 -23 4 -16 10 -17", PAPER, 1.5) + line("M17 -14C19 -11 21 -12 23 -13", PAPER, 1.5), -3, -45) + rect(-42, -46, 84, 10, INK)) },
  "diptyque-do-son-edt": { sure: false, note: "The oval bottle is right; the seaside pavilion follows the house's story, not a confirmed label.",
    draw: () => diptyque("#f3ead0", shape("M0 -146L6 -134C14 -131 23 -130 30 -132C27 -126 23 -124 18 -124H-18C-23 -124 -27 -126 -30 -132C-23 -130 -14 -131 -6 -134Z", INK)
      + [-17, -6, 6, 17].map((x) => rect(x - 1.5, -125, 3, 20, INK)).join("") + rect(-24, -108, 48, 3.5, INK) + scattered(-93)
      + lapping(-74) + lapping(-65) + lapping(-56) + shape("M-16 -66C-8 -60 10 -60 18 -68L12 -57H-10Z", INK) + line("M2 -62V-77", INK, 2) + rect(-44, -50, 88, 14, INK)) },
  "parfums-de-marly-layton-edp": { sure: true, note: "Two plain crests stand in for the house's horses.", draw: () => marlyMen("#1b3a7c", STEEL) },
  "parfums-de-marly-delina-edp": { sure: true, draw: () => marlyWomen("#f3a9bd", "#d9527f", "#fbd9e2", "#a83e62") },
  "parfums-de-marly-herod-edp": { sure: false, note: "The house bottle is right; the brown color is from memory.", draw: () => marlyMen("#5a2d20", GOLD) },
  "parfums-de-marly-percival-edp": { sure: false, note: "The house calls it royal blue; the exact shade is a guess.", draw: () => marlyMen("#4c86d6", STEEL) },
  "parfums-de-marly-valaya-edp": { sure: true, draw: () => marlyWomen("#f8f3ec", "#d3bfa6", "#ffffff", "#8b7f86") },
  "initio-oud-for-greatness-edp": { sure: false, note: "The black block and gold emblem are confirmed; the cap is a guess.",
    draw: () => ({
      body: mirrored([[62, -188, 5], [62, 0, 5]]), half: 62, top: -188, glass: "#1b1620",
      behind: solid(box(18, -202, -184, 1), GOLD, 18),
      front: line("M-55 -181H55V-7H-55Z", "#4a4152", 2)
        + around(shape(polygon([[-3.5, -28, 0], [0, -47, 0], [3.5, -28, 0]]), GOLD.base), 0, -108, 16)
        + around(shape(circle(0, -43, 2.2), GOLD.lit), 0, -108, 16, 11.25)
        + shape(circle(0, -108, 29), GOLD.base) + shape(circle(0, -108, 25), "#1b1620") + around(shape(polygon([[0, -23, 0], [6, -11, 0], [0, -5, 0], [-6, -11, 0]]), GOLD.base), 0, -108, 8)
        + shape(circle(0, -108, 6), GOLD.lit) + print(-42, [32, 20, 11], GOLD.base, 5, 4),
      over: solid(box(33, -250, -198, 3, 2), BLACK, 33) + rect(-33, -204, 66, 3, GOLD.base) + line("M-27 -244H27", BLACK.lit, 2),
      shine: "M-46 -168V-140",
    }) },
  "louis-vuitton-imagination-edp": { sure: false, note: "The signature bottle and black cap are confirmed; the pale aqua juice is a guess.",
    draw: () => vuitton({ glass: "#ffffff", liquid: "#c4e6de" }, INK) },
  "louis-vuitton-ombre-nomade-edp": { sure: true,
    draw: () => vuitton({ glass: "#3a2028", liquid: "#22111a", opacity: 0.97 }, GOLD.base) },
  "roja-parfums-elysium-pour-homme-parfum-cologne-edc": { sure: true, note: "Blue graduated glass, gold print and jewelled gold cap are confirmed; which end is darker is not.",
    draw: () => ({
      body: mirrored([[62, -176, 9], [68, -166, 8], [68, 0, 7]]), half: 68, top: -176, glass: "#d5ecf8",
      behind: solid(box(21, -191, -172, 1), GOLD, 21),
      // The graduated blue, cut into flat steps.
      front: ["#a9d8f0", "#7bbfe6", "#4e9fd8", "#2b7bc0", "#195a9f"].map((blue, i) => rect(-68, -140 + i * 28, 136, 30, blue)).join("")
        + line("M-57 -164H57V-20H-57Z", "#ffffff", 2, 0.45) + rect(-68, -17, 136, 17, CRYSTAL.base, 0.35)
        + line("M-42 -124H42V-46H-42Z", GOLD.base, 3) + print(-111, [16], GOLD.lit, 5) + print(-96, [34, 25], GOLD.lit, 8, 6) + print(-66, [18, 11], GOLD.lit, 4, 4),
      over: solid(mirrored([[30, -232, 5], [36, -226, 4], [36, -192, 3], [39, -188, 1], [39, -181, 2]]), GOLD, 38) + ribs(35, -222, -193, 11, GOLD.shade, 0.5)
        + line("M-37 -190H37", GOLD.shade, 1.5) + solid(box(27, -243, -230, 3, 1), GOLD, 27)
        + shape("M-24 -243C-22 -254 -12 -259 0 -259C12 -259 22 -254 24 -243Z", "#8fa9c4")
        + [-18, -6, 6, 18].map((x) => shape(polygon([[x - 5.5, -244, 0], [x, -251, 0], [x + 5.5, -244, 0]]), "#ffffff")).join("")
        + [-11, 0, 11].map((x) => shape(polygon([[x - 5, -251, 0], [x, -257.5, 0], [x + 5, -251, 0], [x, -246, 0]]), "#dfeefa")).join("")
        + [-20, -10, 0, 10, 20].map((x) => gem(x, -236.5, 4, "#dfeefa")).join(""),
      shine: "M-50 -152V-132",
    }) },
};
