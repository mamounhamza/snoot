import { BLACK, box, circle, clipped, type Corner, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, PAPER, paint, place, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL } from "./kit";

/** Turns one drawn piece around a point, for sunbursts and crystal settings. */
const around = (piece: string, x: number, y: number, count: number, start = 0) =>
  Array.from({ length: count }, (_, i) => place(piece, x, y, start + (360 / count) * i)).join("");

/** A faceted stone: a dark rim, a bright table and two flat facets. */
const gem = (x: number, y: number, r: number, color: string) =>
  shape(circle(x, y, r), mix(color, INK, 0.35)) + shape(circle(x, y, r * 0.76), color)
  + shape(polygon([[x - r * 0.6, y - r * 0.2, 0], [x, y - r * 0.62, 0], [x, y + r * 0.1, 0]]), "#ffffff", 0.85);

// ---------------------------------------------------------------- Creed: the hip flask

const FLASK: readonly Corner[] = [[17, -194, 2], [18, -178, 8], [63, -154, 16], [66, -14, 24], [72, -9, 3], [72, 0, 4]];
const FLASK_INNER: readonly Corner[] = [[10, -188, 2], [11, -172, 8], [54, -147, 12], [57, -18, 8]];

/** `band` is the leather-like wrap around the lower half, `plate` the small metal label on it, `steps` the tint that deepens to the foot. */
interface Flask {
  glass: string; cap: Material; ring: Material; raised: string; ink: string; liquid?: string;
  band?: string; plate?: string; plateX?: number; shield?: string; steps?: readonly string[];
}

/** The tall cap: a wide, slightly domed top drawn in to a slim waist. */
export const flaredCap = (metal: Material) =>
  solid("M-30 -253Q0 -264 30 -253C29 -234 21 -222 21 -195Q0 -190 -21 -195C-21 -222 -29 -234 -30 -253Z", metal, 27)
  + line("M-29 -249Q0 -258 29 -249", metal.lit, 1.5, 0.7);

/** The arched raised letters, reduced to blocks, over two crossed flourishes. */
const arch = (color: string) => [-2, -1, 0, 1, 2].map((i) => place(rect(-6, -7, 12, 14, color), i * 16, -133 + i * i * 1.6, i * 5)).join("")
  + line("M-44 -106C-24 -120 14 -98 44 -102M44 -106C24 -120 -14 -98 -44 -102", color, 2.5);

export function creed({ glass, cap, ring, raised, ink, liquid, band, plate, plateX = 0, shield, steps }: Flask): Portrait {
  const step = steps ? 116 / steps.length : 0;
  return {
    body: mirrored(FLASK), half: 70, top: -194, glass,
    inner: liquid ? mirrored(FLASK_INNER) : undefined, liquid, fill: -150,
    behind: solid(box(19, -200, -186, 2), ring, 19),
    front: (steps ?? []).map((tint, i) => rect(-72, -116 + i * step, 144, step + 1, tint)).join("")
      + arch(raised)
      + (band ? shape("M-74 -88Q0 -98 74 -88V-20H-74Z", band) : "")
      + (plate ? rect(plateX - 29, -78, 58, 42, plate) + line(`M${plateX - 26} -75h52v36h-52Z`, ink, 1.2) + shape(polygon([[plateX, -72, 1], [plateX + 8, -66, 1], [plateX, -58, 1], [plateX - 8, -66, 1]]), ink) + print(-53, [18, 11], ink, 4, 4, plateX)
        : shield ? shape("M-40 -84Q0 -98 40 -84V-34Q0 -20 -40 -34Z", shield) + shape(polygon([[0, -80, 1], [9, -71, 2], [0, -62, 1], [-9, -71, 2]]), ink) + print(-54, [25, 15], ink, 5, 5)
        : print(-52, [32, 20, 10], ink, 5, 5))
      + rect(-72, -11, 144, 2.5, liquid ? "#ffffff" : raised, 0.7),
    over: flaredCap(cap),
    shine: "M-52 -138V-108",
  };
}

// ---------------------------------------------------------------- Maison Francis Kurkdjian: the Paris block

interface Block { glass: string; liquid: string; label: string; edge: string; ink: string; tinted?: boolean; cap?: Material }

/** Polished metal so dark that it reads as near black, with a gold gleam. */
export const BRONZE: Material = { base: "#3b2a1a", lit: "#b08a48", shade: "#1a110b" };

/** A tall block of glass, a square cap on a gold collar, and a label high on the front. The extrait is slimmer with an upright label. */
export function kurkdjian({ glass, liquid, label, edge, ink, tinted, cap = BRONZE }: Block): Portrait {
  const wide = tinted ? 53 : 57;
  const block = tinted ? 38 : 31;
  return {
    body: mirrored([[wide - 5, -194, 3], [wide, -188, 3], [wide, -7, 3], [wide - 5, 0, 3]]), half: wide, top: -194,
    inner: box(wide - 8, -184, tinted ? -14 : -22, 3), glass, opacity: tinted ? 0.96 : 0.78, liquid, fill: tinted ? -182 : -172,
    behind: solid(box(22, -217, -192, 1), GOLD, 22),
    front: rect(-wide, -15, 2 * wide, 2.5, "#ffffff", 0.5)
      + (tinted
        ? rect(-34, -168, 68, 148, edge) + rect(-32, -166, 64, 144, label) + rect(-32, -166, 64, 9, "#ffffff", 0.3)
          // The name runs up the label.
          + [[-22, -88, 58], [-13, -76, 46], [-4, -64, 34], [12, -152, 70], [22, -148, 40]].map(([x, y, tall]) => rect(x, y, 4, tall, ink)).join("")
        : rect(-45, -174, 84, 78, edge) + rect(-43, -172, 80, 74, label)
          + rect(-38, -166, 26, 3, ink) + rect(-38, -160, 34, 3, ink) + rect(-38, -154, 16, 3, ink) + rect(-10, -138, 40, 5, ink) + rect(2, -128, 28, 4, ink) + rect(-18, -107, 30, 2.5, ink)),
    over: solid(box(block, tinted ? -258 : -252, -211, 2), cap, block) + rect(-block, tinted ? -258 : -252, 2 * block, 3, cap.lit, 0.7),
    shine: tinted ? "M-46 -180V-100" : "M-47 -88V-40",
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

/** The men's flask: a matte rounded slab with two rearing horses and a shield in relief, and a smooth flared cap. */
export function marlyMen(color: string, metal: Material): Portrait {
  const light = mix(color, "#ffffff", 0.26);
  const dark = mix(color, INK, 0.45);
  const horse = "M-9 -152L-17 -166L-24 -172L-25 -166C-37 -163 -43 -153 -41 -141C-49 -136 -52 -126 -46 -117L-51 -101H-44L-38 -114L-32 -103H-25L-29 -119C-22 -124 -20 -131 -21 -138L-10 -132L-6 -137L-20 -146L-22 -153L-12 -148Z";
  const pair = (tone: string) => {
    const one = shape(horse, tone) + line("M-46 -130C-55 -128 -55 -116 -58 -110", tone, 4) + shape(polygon([[-54, -98, 1], [-16, -92, 1], [-14, -82, 1], [-52, -87, 1], [-47, -93, 1]]), tone);
    return one + `<g transform="scale(-1 1)">${one}</g>`;
  };
  const crest = (grow: number) => mirrored([[16 + grow, -136 - grow, 4], [17 + grow, -106, 12], [0, -78 + grow, 2]]);
  return {
    body: mirrored([[22, -196, 2], [66, -188, 27], [66, 0, 20]]), half: 66, top: -196, glass: color,
    behind: solid(box(23, -204, -190, 2), metal, 23),
    front: place(pair(dark), 1.8, 2) + pair(light) + shape(crest(3), dark) + shape(crest(1), light) + shape(crest(-2.5), color)
      + rect(-8, -118, 16, 4, light) + print(-48, [44], light, 5) + print(-36, [14], light, 3),
    over: solid("M-33 -256Q0 -263 33 -256C32 -236 28 -222 28 -198H-28C-28 -222 -32 -236 -33 -256Z", metal, 31) + line("M-32 -253Q0 -259 32 -253", metal.lit, 1.5, 0.8),
    shine: "M-56 -166V-146",
  };
}

/** The women's flacon: a soft waisted body, a silver ball on a ring, and a pair of tassels on a cord. */
export function marlyWomen(color: string, tassel: string, frame: string, ink: string): Portrait {
  const strand = paint(tassel);
  const relief = mix(color, INK, 0.16);
  const fringe = (x: number, y: number, long: number) => shape(circle(x, y - 5, 4.5), strand.shade) + rect(x - 6, y - 1, 12, 4, STEEL.base)
    + shape(polygon([[x - 6, y + 3, 0], [x + 6, y + 3, 0], [x + 9, y + long, 2], [x - 9, y + long, 2]]), strand.base)
    + shape(polygon([[x + 2, y + 3, 0], [x + 6, y + 3, 0], [x + 9, y + long, 2], [x + 3, y + long, 0]]), strand.shade) + line(`M${x - 3} ${y + 4}L${x - 5} ${y + long}`, strand.shade, 1.3);
  const side = "M-54 -168C-46 -140 -40 -112 -40 -82C-40 -56 -48 -40 -52 -20";
  return {
    body: "M-20 -194H20C44 -194 66 -190 66 -168C66 -138 51 -112 51 -82C51 -54 65 -40 66 -16C66 -5 60 0 50 0H-50C-60 0 -66 -5 -66 -16C-65 -40 -51 -54 -51 -82C-51 -112 -66 -138 -66 -168C-66 -190 -44 -194 -20 -194Z",
    half: 64, top: -194, glass: color,
    behind: solid(box(19, -208, -190, 2), STEEL, 19),
    // A scrolled frame pressed into the glass, with a small crest at the top.
    front: line(side, relief, 2.5) + `<g transform="scale(-1 1)">${line(side, relief, 2.5)}</g>` + line("M-54 -168Q-28 -182 -14 -172Q0 -162 14 -172Q28 -182 54 -168M-52 -20Q-26 -34 -12 -24Q0 -16 12 -24Q26 -34 52 -20", relief, 2.5)
      + shape(mirrored([[11, -152, 3], [11, -136, 8], [0, -122, 2]]), relief) + shape(mirrored([[8, -149, 2], [8, -137, 6], [0, -127, 1]]), frame)
      + print(-96, [24, 14], ink, 5, 6),
    over: line("M18 -200C32 -194 36 -178 37 -150M18 -200C40 -194 46 -160 47 -122", strand.shade, 2.5) + fringe(37, -142, 50) + fringe(48, -114, 50)
      + clipped(circle(0, -234, 30), rect(-31, -266, 62, 64, STEEL.base) + shape("M10 -264C28 -248 28 -218 6 -204H32V-264Z", STEEL.shade) + shape("M-22 -236C-21 -249 -13 -256 -4 -258C-11 -250 -14 -243 -14 -234Z", "#ffffff")
        + shape(mirrored([[7, -242, 2], [7, -231, 5], [0, -223, 2]]), STEEL.shade, 0.7) + line("M-19 -234L-10 -238M10 -238L19 -234M-17 -227L-10 -231M10 -231L17 -227", STEEL.shade, 1.8, 0.7))
      + solid(box(25, -209, -200, 3), STEEL, 25) + ribs(25, -207, -201, 11, STEEL.shade, 0.6),
    shine: "M-57 -170V-152",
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
  "creed-aventus-edp": { sure: true, note: "A plain diamond stands in for the rider on the silver label.",
    draw: () => creed({ glass: "#ffffff", cap: BLACK, ring: STEEL, raised: "#4a4650", ink: "#2a2630", liquid: "#f3ecc9", band: "#26232a", plate: "#d3d7df" }) },
  "creed-green-irish-tweed-edp": { sure: true, note: "The bottle is matte charcoal, not green.",
    draw: () => creed({ glass: "#36353a", cap: paint("#36363c"), ring: BLACK, raised: "#5f5e66", ink: "#77767e" }) },
  "creed-silver-mountain-water-edp": { sure: true,
    draw: () => creed({ glass: "#fbfbfd", cap: paint("#4c4d56"), ring: STEEL, raised: "#d3d6df", ink: "#a4aabb" }) },
  "creed-millesime-imperial-edp": { sure: true,
    draw: () => creed({ glass: "#d9a93f", cap: GOLD, ring: GOLD, raised: "#f8dc94", ink: "#f8dc94" }) },
  "maison-francis-kurkdjian-baccarat-rouge-540-edp": { sure: true,
    draw: () => kurkdjian({ glass: "#ffffff", liquid: "#f6e3c0", label: "#9c1f35", edge: GOLD.base, ink: "#f3c9a0" }) },
  "maison-francis-kurkdjian-baccarat-rouge-540-extrait": { sure: true, note: "Red glass with an upright gold label.",
    draw: () => kurkdjian({ glass: "#cf1d22", liquid: "#b3141c", label: "#c9a552", edge: GOLD.shade, ink: "#6e1220", tinted: true }) },
  "maison-francis-kurkdjian-grand-soir-edp": { sure: false, note: "House bottle and amber juice are known; the label color is a guess.",
    draw: () => kurkdjian({ glass: "#ffffff", liquid: "#d9822b", label: "#d9b04e", edge: GOLD.shade, ink: "#4a2a12" }) },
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
  "parfums-de-marly-layton-edp": { sure: true, draw: () => marlyMen("#22365a", STEEL) },
  "parfums-de-marly-delina-edp": { sure: false, note: "Drawn in the shape seen on Valaya. The pink and the tassels are from memory.", draw: () => marlyWomen("#f3a9bd", "#d9527f", "#fbd9e2", "#a83e62") },
  "parfums-de-marly-herod-edp": { sure: true, draw: () => marlyMen("#4d413c", paint("#5a4b45")) },
  "parfums-de-marly-percival-edp": { sure: true, draw: () => marlyMen("#27468f", STEEL) },
  "parfums-de-marly-valaya-edp": { sure: true, draw: () => marlyWomen("#f6f7f6", "#e9eaec", "#ffffff", "#c3c7cd") },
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
