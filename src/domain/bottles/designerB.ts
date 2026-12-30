import { BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, n, oval, paint, PAPER, place, polygon, type Portrait, print, rect, ROSE_GOLD, shape, solid, STEEL } from "./kit";

type Point = readonly [x: number, y: number];

/** A flat facet with sharp corners. */
export const facet = (points: readonly Point[], fill: string, opacity = 1) =>
  shape(polygon(points.map(([x, y]) => [x, y, 0] as const)), fill, opacity);

/** The same facet on both sides of the bottle, lighter on the left and darker on the right. */
export const pair = (points: readonly Point[], left: string, right: string, opacity = 1) =>
  facet(points.map(([x, y]) => [-x, y] as const), left, opacity) + facet(points, right, opacity);

/** A stroke on both sides. `draw` gets the side as -1 or 1. */
export const sides = (draw: (side: 1 | -1) => string) => draw(-1) + draw(1);

/** A soft symmetric outline through the points of its right side, listed top to bottom. */
export function curved(right: readonly Point[]): string {
  const run = (points: readonly Point[]) => points.slice(1).map((to, i) => {
    const from = points[i], before = points[i - 1] ?? from, after = points[i + 2] ?? to;
    return `C${n(from[0] + (to[0] - before[0]) / 6)} ${n(from[1] + (to[1] - before[1]) / 6)} ${n(to[0] - (after[0] - from[0]) / 6)} ${n(to[1] - (after[1] - from[1]) / 6)} ${to[0]} ${to[1]}`;
  }).join("");
  const left = right.map(([x, y]) => [-x, y] as const).reverse();
  return `M${right[0][0]} ${right[0][1]}${run(right)}L${left[0][0]} ${left[0][1]}${run(left)}Z`;
}

/** The hand grenade shared by the Spicebombs: lobed glass, a belt, a black sprayer and a seal hung like a pin. */
export function grenade(glass: string, cuts: string, juice: string, belt: Material, mark: string, pin: string): Portrait {
  const lobes = (top: number, foot: number, half: number) => [-0.66, 0, 0.66].map((k) => shape(polygon([[half * k - half * 0.27, top, 6], [half * k + half * 0.27, top, 6], [half * k + half * 0.24, foot, 6], [half * k - half * 0.24, foot, 6]]), k > 0.3 ? mix(glass, juice, 0.2) : mix(glass, juice, 0.6))).join("");
  return {
    body: mirrored([[42, -184, 6], [68, -176, 9], [72, -136, 7], [62, -128, 3], [62, -92, 3], [72, -84, 7], [70, -46, 8], [48, 0, 8]]), half: 72, top: -184, glass, opacity: 0.98,
    behind: solid(box(23, -258, -210, 4, 1), BLACK, 23) + shape(circle(0, -248, 2.5), BLACK.lit) + solid(box(40, -216, -180, 6, 1), BLACK, 40) + rect(-40, -203, 80, 2.5, BLACK.lit),
    front: lobes(-172, -138, 62) + lobes(-84, -50, 64) + rect(-80, -47, 160, 4, cuts) + facet([[-70, -43], [70, -43], [48, 0], [-48, 0]], cuts, 0.7) + facet([[-60, -40], [-24, -40], [-22, 0], [-46, 0]], juice, 0.4),
    over: solid(box(64, -132, -90, 2), belt, 64) + rect(-64, -132, 128, 2, belt.lit) + print(-119, [36, 32], mark, 6, 5)
      + line("M30 -214Q56 -222 60 -200", BLACK.base, 5) + shape(circle(62, -182, 17), BLACK.base) + line(circle(62, -182, 12), pin, 2.5) + print(-185, [6], pin, 5, 0, 62),
    shine: false,
  };
}

/** The bare metal sprayer of the torsos: a tall button on a ringed collar, sometimes with a big ring hung on it. */
export const pump = (metal: Material, ring = false) =>
  solid(box(17, -232, -206, 3), metal, 17) + rect(-17, -224, 34, 2.5, metal.shade) + rect(-17, -216, 34, 2.5, metal.shade) + solid(box(11, -264, -229, 3, 1), metal, 11) + shape(circle(0, -256, 2.5), INK, 0.7)
  + (ring ? line(circle(0, -222, 17), metal.shade, 6) + line(circle(0, -222, 17), metal.lit, 3) : "");

const HIM = curved([[16, -212], [20, -200], [42, -190], [68, -180], [70, -162], [62, -134], [51, -100], [49, -78], [54, -48], [56, -18], [53, 0]]);
const HER = curved([[15, -214], [18, -202], [40, -192], [60, -178], [59, -154], [47, -122], [36, -94], [40, -68], [55, -42], [61, -20], [57, 0]]);

/** The sailor: stripes from chest to waist, plain below. */
export const sailorTorso = (glass: string, stripe: string, foot: string, metal: Material, ring = false): Portrait => ({
  body: HIM, half: 70, top: -212, glass, behind: pump(metal),
  front: rect(-80, -76, 160, 76, foot, 0.6) + rect(-80, -34, 160, 34, foot, 0.7)
    + Array.from({ length: 7 }, (_, i) => line(`M-80 ${-170 + i * 14}Q0 ${-160 + i * 14} 80 ${-170 + i * 14}`, stripe, 6)).join("")
    + line("M0 -186V-84", INK, 2, 0.25) + line("M-42 -66Q-26 -44 -12 -14M42 -66Q26 -44 12 -14", INK, 2.5, 0.3) + shape("M-34 -52Q-22 -34 -18 -6H-38Q-42 -30 -34 -52Z", "#ffffff", 0.16),
  over: ring ? line(circle(0, -222, 17), metal.shade, 6) + line(circle(0, -222, 17), metal.lit, 3) : "",
  shine: "M-54 -160L-47 -122",
});

/** The bare chest in clear glass, with a leaf where a leaf should be. */
export const adamTorso = (juice: string, leaf: string, ring = false): Portrait => ({
  body: HIM, half: 70, top: -212, glass: mix(juice, "#ffffff", 0.55), opacity: 0.97, behind: pump(GOLD, ring),
  front: shape("M-16 -204Q-40 -186 -60 -178Q-62 -150 -42 -108Q-36 -76 -40 -50Q-20 -22 0 -20Q20 -22 40 -50Q36 -76 42 -108Q62 -150 60 -178Q40 -186 16 -204Z", juice)
    + shape("M-58 -174L-4 -184V-142Q-30 -132 -54 -146Z", "#ffffff", 0.3) + shape("M58 -174L4 -184V-142Q30 -132 54 -146Z", "#ffffff", 0.14)
    + line("M-56 -144Q-30 -128 0 -140Q30 -128 56 -144M0 -184V-66", INK, 2.5, 0.35) + line("M-24 -112Q0 -106 24 -112M-22 -90Q0 -84 22 -90", INK, 2, 0.22) + leaf,
  shine: "M-54 -160L-47 -122",
});

/** Her torso, waisted glass with the juice standing off a fluted clear foot. `dress` is what she wears. */
export const eveTorso = (glass: string, juice: string, metal: Material, dress: string, ring = false): Portrait => ({
  body: HER, half: 61, top: -214, glass, opacity: 0.97, behind: pump(metal, ring),
  front: shape("M-14 -200Q-34 -184 -51 -174Q-50 -150 -38 -120Q-28 -100 -28 -92Q-32 -68 -46 -42Q-52 -24 -42 -16H42Q52 -24 46 -42Q32 -68 28 -92Q28 -100 38 -120Q50 -150 51 -174Q34 -184 14 -200Z", juice)
    + shape("M-44 -160Q-30 -112 -16 -92Q-24 -60 -36 -24Q-48 -30 -40 -52Q-28 -76 -26 -94Q-44 -128 -44 -160Z", "#ffffff", 0.28) + [-34, -12, 12, 34].map((x) => rect(x, -13, 2.5, 13, INK, 0.16)).join(""),
  over: dress, shine: "M-47 -168L-43 -146",
});

/** A leg in polished metal: a thigh, a calf that swells below the knee, and a pointed foot. */
const leg = (hip: Point, knee: Point, ankle: Point, toe: Point, { base, lit, shade }: Material) => {
  const part = ([x, y]: Point, [a, b]: Point, widths: readonly number[]) => {
    const long = Math.hypot(a - x, b - y), dx = -(b - y) / long, dy = (a - x) / long;
    const edge = (k: number) => widths.map((w, i) => { const t = i / (widths.length - 1); return [x + (a - x) * t + dx * w * k, y + (b - y) * t + dy * w * k, 4] as const; });
    return shape(polygon([...edge(1), ...edge(-1).reverse()]), base) + shape(polygon([...edge(1), ...edge(0.25).reverse()]), shade, 0.65) + line(`M${n(x - dx * 3)} ${n(y - dy * 3)}L${n(a - dx * 1.5)} ${n(b - dy * 1.5)}`, lit, 2.5);
  };
  return part(hip, knee, [13, 11, 8]) + shape(circle(knee[0], knee[1], 8), base) + part(knee, ankle, [8, 9.5, 5, 3.5]) + part(ankle, toe, [4.5, 5, 1.5]);
};

/** The round-cornered block with two legs kicking out of the collar and a small name plate. */
export const scandal = (glass: string, juice: string, metal: Material, plate: string, ink: string): Portrait => ({
  body: mirrored([[42, -118, 6], [70, -110, 26], [78, -56, 40], [72, 0, 8]]), half: 76, top: -118,
  inner: mirrored([[38, -110, 6], [61, -102, 22], [68, -58, 34], [54, -20, 26]]), glass, opacity: 0.94, liquid: juice, fill: -98,
  behind: leg([15, -148], [58, -194], [16, -240], [-4, -262], metal) + leg([-14, -148], [34, -184], [-34, -222], [-64, -230], metal)
    + solid(box(25, -146, -124, 1), metal, 25) + solid(box(33, -154, -143, 4), metal, 33) + solid(box(33, -126, -114, 3), metal, 33),
  front: rect(-39, -78, 78, 25, metal.base) + rect(-36, -75, 72, 19, plate) + print(-69, [28], ink, 7) + rect(-70, -9, 140, 3, "#ffffff", 0.7),
  shine: "M-61 -84V-60",
});

/** The men's block: thick clear walls, a gold plate and a king's crown lined with `velvet`. */
export const crownedScandal = (glass: string, juice: string, velvet: string): Portrait => ({
  body: mirrored([[56, -142, 8], [76, -134, 10], [76, 0, 5]]), half: 76, top: -142,
  inner: mirrored([[62, -128, 8], [58, -26, 24]]), glass, opacity: 0.95, liquid: juice, fill: -128,
  behind: shape("M-30 -168Q-42 -212 0 -222Q42 -212 30 -168Z", velvet)
    + sides((s) => line(`M${s * 34} -168Q${s * 62} -212 ${s * 12} -224`, s < 0 ? GOLD.base : GOLD.shade, 10) + line(`M${s * 33} -170Q${s * 57} -209 ${s * 12} -221`, GOLD.lit, 2.5) + line(`M${s * 12} -168Q${s * 22} -200 ${s * 6} -222`, s < 0 ? GOLD.lit : GOLD.base, 7))
    + solid(box(17, -232, -220, 3), GOLD, 17) + shape(polygon(Array.from({ length: 18 }, (_, i) => { const r = i % 2 ? 11 : 16; return [r * Math.sin((i * Math.PI) / 9), -246 - r * Math.cos((i * Math.PI) / 9), 1] as const; })), GOLD.base) + shape(circle(-1, -247, 7), GOLD.lit)
    + solid(box(30, -152, -138, 1), GOLD, 30) + solid(box(42, -172, -150, 4), GOLD, 42) + [-26, 0, 26].map((x) => shape(polygon([[x, -169, 0], [x + 8, -161, 0], [x, -153, 0], [x - 8, -161, 0]]), GOLD.lit)).join(""),
  front: rect(-46, -114, 92, 33, GOLD.shade) + rect(-43, -111, 86, 27, GOLD.base) + print(-103, [34], INK, 11) + rect(-76, -14, 152, 3, "#ffffff", 0.6),
  shine: "M-68 -112V-50",
});

/** The smile bottle: juice hanging in a deep curve inside a clear block, a clear cap, and one gauze wing. */
export const smile = (glass: string, juice: string, ribbon: Material, front = ""): Portrait => ({
  body: box(74, -168, 0, 8, 7), half: 74, top: -168,
  inner: "M-64 -158H64Q64 -62 0 -58Q-64 -62 -64 -158Z", glass, opacity: 0.93, liquid: juice, fill: -148,
  behind: shape(box(25, -246, -196, 3), CRYSTAL.base, 0.85) + line(box(25, -246, -196, 3), CRYSTAL.shade, 2) + solid(box(11, -230, -196, 2, 1), STEEL, 11) + solid(box(27, -200, -188, 2), STEEL, 27) + solid(box(20, -190, -164, 1), ribbon, 20),
  front: front + line("M-64 -158Q-64 -62 0 -58Q64 -62 64 -158", "#ffffff", 3.5, 0.9) + facet([[-74, 0], [74, 0], [60, -14], [-60, -14]], mix(juice, "#ffffff", 0.6), 0.7) + shape("M-58 -14Q0 -58 58 -14Z", "#ffffff", 0.45),
  over: shape("M12 -184Q42 -202 98 -178Q74 -160 44 -166Q24 -168 12 -174Z", ribbon.base, 0.94) + shape("M12 -178Q50 -182 98 -178Q74 -160 44 -166Q24 -168 12 -174Z", ribbon.shade, 0.6) + line("M18 -183Q46 -194 80 -182", ribbon.lit, 2.5) + rect(-20, -184, 40, 5, ribbon.lit, 0.5),
  shine: "M-54 -142V-108",
});

const star = (cx: number, cy: number, points: readonly Point[]) => points.map(([x, y]) => [x + cx, y + cy] as const);

export const designerB: Drawings = {
  // A tall frosted slab with square shoulders, under a plain satin metal cap.
  "giorgio-armani-acqua-di-gio-edt": {
    sure: true,
    draw: () => ({
      body: box(66, -204, 0, 10, 9), half: 66, top: -204,
      inner: box(58, -196, -12, 7), glass: "#d3e5e3", opacity: 0.96, liquid: "#c4e2da", fill: -168,
      behind: solid(box(26, -266, -200, 4, 1), paint("#b3b9bf"), 26) + rect(-26, -210, 52, 2, "#7d848c"),
      front: rect(-70, -204, 140, 204, "#eef6f3", 0.62) + print(-150, [36, 40], "#5d7075", 9, 7) + print(-118, [36], "#5d7075", 4) + print(-20, [20], "#5d7075", 3) + facet([[-54, -9], [54, -9], [46, -4], [-46, -4]], "#9fc4c0", 0.6),
      shine: "M-53 -178V-104",
    }),
  },
  // A tall clear block around a round-footed well of juice, with a leaning black pebble for a cap.
  "giorgio-armani-si-edp": {
    sure: true,
    draw: () => ({
      body: box(58, -152, 0, 6), half: 58, top: -152,
      inner: mirrored([[47, -141, 8], [45, -20, 18]]), glass: "#fbeeea", opacity: 0.9, liquid: "#f3bfae", fill: -128,
      behind: solid(box(20, -166, -148, 1), GOLD, 20)
        + shape("M-28 -166C-36 -198 -24 -248 6 -258C32 -262 44 -232 38 -204C35 -186 28 -172 22 -166Z", BLACK.base) + shape("M10 -258C32 -262 44 -232 38 -204C35 -186 28 -172 22 -166H8C24 -190 30 -230 10 -258Z", BLACK.shade) + line("M-21 -190C-22 -214 -14 -236 0 -246", BLACK.lit, 5),
      front: facet([[-58, 0], [58, 0], [44, -14], [-44, -14]], "#e8a896", 0.35) + print(-94, [15], INK, 13) + print(-70, [22], INK, 3) + print(-12, [28], INK, 2.5),
      shine: "M-38 -122V-70",
    }),
  },
  // Midnight blue glass with a copper seal, a copper collar and a wide copper cap.
  "versace-dylan-blue-edt": {
    sure: true,
    draw: () => {
      const copper = paint("#cf9070");
      return {
        body: box(64, -176, 0, 5), half: 64, top: -176, glass: "#14215a",
        behind: solid(box(30, -212, -172, 2), copper, 30) + print(-196, [18], copper.shade, 5) + solid(box(40, -258, -212, 5, 3), copper, 40) + rect(-40, -219, 80, 2.5, copper.shade),
        front: rect(-46, -160, 92, 122, "#1d3f9c", 0.75) + facet([[-46, -160], [10, -160], [-46, -70]], "#3f68cc", 0.5) + rect(-64, -30, 128, 30, "#0c1540", 0.7)
          + shape(circle(1.5, -82.5, 27), copper.shade) + shape(circle(0, -84, 26), copper.base) + line(circle(0, -84, 21), copper.shade, 2.5) + shape(circle(0, -84, 14), copper.lit) + shape(polygon([[-8, -92, 3], [0, -95, 3], [8, -92, 3], [7, -81, 5], [0, -74, 2], [-7, -81, 5]]), copper.shade),
        shine: "M-55 -150V-92",
      };
    },
  },
  // A square pink flask under a wide oval crystal stopper with a metal heart.
  "versace-bright-crystal-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[70, -156, 6], [76, -148, 6], [76, -10, 5], [66, 0, 4]]), half: 76, top: -156,
      inner: mirrored([[60, -144, 5], [56, -18, 8]]), glass: "#fff0f4", opacity: 0.9, liquid: "#f5a3bd", fill: -128,
      behind: solid(box(28, -170, -152, 1), STEEL, 28)
        + facet([[-62, -248], [62, -248], [92, -230], [98, -210], [86, -188], [52, -168], [-52, -168], [-86, -188], [-98, -210], [-92, -230]], "#d5dfee")
        + pair([[62, -248], [92, -230], [98, -210], [58, -210]], "#f3f8ff", "#b2c0d8") + pair([[98, -210], [86, -188], [52, -168], [58, -210]], "#c3d0e4", "#8797b6") + pair([[62, -248], [58, -210], [26, -222], [24, -248]], "#ffffff", "#dfe8f5") + pair([[58, -210], [52, -168], [24, -168], [26, -222]], "#dfe8f5", "#a4b2cd")
        + solid(box(24, -238, -168, 9, 1), STEEL, 24) + rect(-98, -212, 196, 3, "#ffffff", 0.6),
      front: facet([[-66, -12], [66, -12], [58, 0], [-58, 0]], "#ec87a8", 0.55) + pair([[78, -150], [60, -142], [57, -20], [78, 0]], "#ffffff", "#f3c3d2", 0.55) + print(-88, [38], "#7d3a55", 8) + print(-73, [28], "#7d3a55", 3.5),
      shine: "M-49 -118V-62",
    }),
  },
  // A man's torso in frosted sea-blue glass, a striped sailor top fading to plain blue hips.
  "jean-paul-gaultier-le-male-edt": { sure: true, draw: () => sailorTorso("#5caec4", "#a9d8e2", "#2d7099", paint("#8f959c")) },
  // A woman's bust in frosted glass over honey-colored juice, with a silver sprayer.
  "jean-paul-gaultier-classique-edt": {
    sure: true,
    draw: () => ({
      ...eveTorso("#fbead0", "#f0c684", STEEL, ""),
      front: rect(-70, -182, 140, 182, "#f3cd90") + rect(-70, -182, 140, 3, "#c98f4c") + rect(-70, -76, 140, 76, "#e9b66c", 0.65) + sides((s) => shape(circle(s * 26, -146, 21), s < 0 ? "#fbe3b8" : "#dda45c", 0.6) + line(`M${s * 6} -138Q${s * 18} -120 ${s * 36} -128`, "#b57a3a", 2.5, 0.7))
        + shape("M-26 0Q-26 -38 0 -38Q26 -38 26 0Z", "#fbe3b8", 0.6) + rect(-70, -6, 140, 6, "#fff3dc", 0.8),
    }),
  },
  // Peach juice in a soft square, with a pair of silver legs kicking out of the collar.
  "jean-paul-gaultier-scandal-edp": { sure: true, draw: () => scandal("#fbdcd4", "#f5ab98", STEEL, "#3a3a44", "#f2b7a6") },
  // A cut-glass grenade with a pale plate, a square pink cap and a black wax seal hanging from the neck.
  "viktor-and-rolf-flowerbomb-edp": {
    sure: false, note: "The cut, cap and side seal were checked against its sister bottles, not this exact one.",
    draw: () => ({
      body: mirrored([[30, -186, 3], [54, -168, 4], [78, -118, 5], [78, -72, 5], [42, 0, 4]]), half: 78, top: -186, glass: "#f7a8bf", opacity: 0.98,
      behind: solid(box(21, -200, -182, 1), ROSE_GOLD, 21) + solid(box(25, -254, -198, 3, 2), paint("#f3c9cf"), 25) + rect(-25, -204, 50, 2, "#c98d95"),
      front: pair([[30, -188], [54, -168], [32, -132], [22, -186]], "#fdc7d6", "#ea86a5") + pair([[54, -168], [80, -118], [32, -132]], "#ffe6ed", "#d76a8d") + pair([[80, -118], [80, -72], [32, -60], [32, -132]], "#fab9cb", "#d1658a") + pair([[80, -72], [42, 0], [20, 0], [32, -60]], "#fcc3d3", "#bd5077")
        + facet([[-32, -132], [32, -132], [22, -188], [-22, -188]], "#fdc7d6") + facet([[-32, -60], [32, -60], [20, 0], [-20, 0]], "#e8809f") + rect(-30, -130, 60, 68, "#ffe6ed") + line("M-30 -130H30V-62H-30Z", "#ffffff", 2) + print(-108, [20, 16, 20], "#bd5077", 3.5, 6),
      over: line("M20 -192Q42 -198 58 -186", BLACK.base, 3) + shape(polygon([[52, -200, 7], [68, -206, 8], [84, -196, 8], [86, -178, 8], [72, -166, 8], [54, -170, 8], [47, -184, 7]]), BLACK.base) + line(circle(67, -186, 11), BLACK.lit, 2.5),
      shine: false,
    }),
  },
  // Smoky olive glass between black shoulders and a black belt.
  "viktor-and-rolf-spicebomb-edt": { sure: true, draw: () => grenade("#8f8450", "#3d3826", "#d3c888", BLACK, "#dfe3ec", "#59545f") },
  // The same grenade in solid black with a gold belt.
  "viktor-and-rolf-spicebomb-extreme-edp": { sure: true, draw: () => grenade("#1f1b20", "#0c0a0d", "#6a6470", paint("#c9954f"), "#4a2c10", "#59545f") },
  // A winner's cup: a clear bowl on a foot, a ribbed metal band and two square handles.
  "rabanne-invictus-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[56, -178, 4], [58, -112, 34], [36, -36, 16], [32, -30, 2], [44, -26, 4], [44, 0, 5]]), half: 58, top: -178,
      inner: mirrored([[47, -160, 4], [49, -110, 30], [22, -42, 18]]), glass: "#e4eff5", opacity: 0.94, liquid: "#b5dcea", fill: -150,
      behind: sides((s) => line(`M${s * 50} -238H${s * 82}Q${s * 86} -190 ${s * 76} -150Q${s * 70} -124 ${s * 52} -108`, s < 0 ? "#d6dae4" : "#969db1", 9) + line(`M${s * 54} -240H${s * 80}Q${s * 83} -190 ${s * 73} -150`, s < 0 ? "#ffffff" : "#c3c8d6", 2.5))
        + solid(mirrored([[30, -254, 9], [46, -238, 5], [52, -220, 2]]), STEEL, 50),
      front: pair([[60, -140], [38, -40], [26, -46], [46, -130]], "#ffffff", "#9db9c8", 0.7) + rect(-50, -28, 100, 28, "#b9ced9", 0.8) + rect(-50, -30, 100, 3, "#ffffff"),
      over: solid(box(60, -226, -172, 4), STEEL, 60) + [-216, -209, -202, -195].map((y) => rect(-60, y, 120, 2, STEEL.shade, 0.7)).join("") + rect(-60, -184, 120, 3, "#ffffff") + shape(box(6, -216, -192, 5), "#474e64"),
      shine: false,
    }),
  },
  // A lopsided five-point star of cut blue glass whose whole top point is silver.
  "mugler-angel-edp": {
    sure: true,
    draw: () => {
      const tips = star(0, -112, [[12, -148], [98, -36], [58, 112], [-66, 112], [-99, -52]]);
      const dips = star(0, -112, [[36, -58], [52, 22], [-4, 66], [-50, 14], [-30, -66]]);
      const mid: Point = [-2, -124];
      const lights = ["#8ec8f5", "#5aa5e8", "#7cbcf1", "#cdeaff", "#e4f5ff"], darks = ["#3f83d2", "#2b62b4", "#3a7ccb", "#6fb2ec", "#9bd1f8"];
      return {
        body: polygon(tips.flatMap(([x, y], i) => [[x, y, 5] as const, [dips[i][0], dips[i][1], 3] as const])), half: 98, top: -220, glass: "#6db0ec",
        front: tips.map((tip, i) => facet([tip, dips[(i + 4) % 5], mid], lights[i]) + facet([tip, dips[i], mid], darks[i])).join("")
          + facet([[-2, -154], [24, -132], [16, -104], [-16, -100], [-28, -134]], "#b5def9") + facet([[24, -132], [16, -104], [-16, -100], [-2, -124]], "#5b9fe0"),
        over: shape(polygon([[12, -264, 5], [38, -168, 2], [6, -112, 2], [-32, -178, 2]]), "#c3c8d6") + facet([[12, -260], [38, -168], [6, -112]], "#747b93") + facet([[11, -256], [-4, -186], [4, -118], [-31, -178]], "#ffffff", 0.75) + shape(oval(13, -226, 2.5, 6), INK, 0.7),
        shine: "M-80 -152L-56 -142",
      };
    },
  },
  // A cut amethyst that widens towards the foot, a violet dome, and a golden spear and claws holding them together.
  "mugler-alien-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[62, -160, 6], [72, -140, 4], [82, -50, 6], [50, 0, 6]]), half: 82, top: -160, glass: "#4f1580",
      behind: facet([[-38, -226], [38, -226], [68, -204], [58, -158], [-58, -158], [-68, -204]], "#6d269d") + pair([[38, -226], [68, -204], [58, -158], [40, -176]], "#8d43c4", "#3b0d63") + shape(circle(0, -188, 30), "#8a3cc2") + shape(circle(-9, -194, 14), "#c48bec"),
      front: facet([[-36, -160], [36, -160], [42, -44], [-42, -44]], "#8a3cc2") + facet([[-36, -160], [-4, -160], [-38, -70]], "#c48bec", 0.6) + pair([[36, -160], [74, -146], [84, -50], [42, -44]], "#6d269d", "#3b0d63") + pair([[84, -50], [50, 2], [30, 2], [42, -44]], "#692199", "#3b0d63") + facet([[-42, -44], [42, -44], [30, 2], [-30, 2]], "#51167f"),
      over: sides((s) => shape(`M${s * 6} -166Q${s * 40} -172 ${s * 72} -178Q${s * 82} -172 ${s * 74} -164Q${s * 40} -154 ${s * 5} -156Z`, s < 0 ? "#f0c463" : "#a86d1c") + line(`M${s * 24} -165Q${s * 50} -168 ${s * 72} -173`, s < 0 ? "#fff0c2" : "#dba53a", 2.5))
        + shape("M0 -264C16 -254 18 -212 10 -186Q4 -158 0 -134Q-4 -158 -10 -186C-18 -212 -16 -254 0 -264Z", "#dba53a") + shape("M0 -264C16 -254 18 -212 10 -186Q4 -158 0 -134Q6 -200 0 -264Z", "#8f5a12") + line("M-8 -240Q-11 -214 -6 -192", "#ffe5a0", 3) + shape(box(3.5, -232, -206, 3), "#2a1236"),
      shine: false,
    }),
  },
  // A thick clear block whose juice hangs in the shape of a smile, with one gauzy gray wing at the neck.
  "lancome-la-vie-est-belle-edp": { sure: true, draw: () => smile("#f7efec", "#f0b98c", paint("#8f8c98")) },
  // A stepped crystal cone, widest at the top, with a black ring and a wide cut-crystal cap.
  "lancome-tresor-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[40, -158, 4], [98, -146, 6], [98, -132, 4], [84, -118, 3], [84, -106, 3], [70, -88, 3], [70, -78, 3], [48, -26, 4], [54, 0, 5]]), half: 98, top: -158,
      inner: mirrored([[34, -146, 3], [78, -136, 5], [36, -26, 8]]), glass: "#fdeedd", opacity: 0.94, liquid: "#f0a24c", fill: -132,
      behind: facet([[-44, -248], [44, -248], [60, -234], [60, -210], [46, -194], [-46, -194], [-60, -210], [-60, -234]], "#e6ebf0") + facet([[-44, -248], [44, -248], [32, -234], [-32, -234]], "#ffffff") + pair([[44, -248], [60, -234], [60, -210], [32, -210], [32, -234]], "#f6f8fb", "#aab4c2") + facet([[-46, -194], [46, -194], [32, -210], [-32, -210]], "#c6ced9")
        + solid(box(16, -226, -182, 2), BLACK, 16) + solid(box(36, -186, -152, 11), BLACK, 36),
      front: line("M-100 -132H100M-86 -106H86M-72 -78H72", "#ffffff", 3.5, 0.75) + line("M-100 -120H100M-86 -92H86", "#c8792c", 2.5, 0.5) + pair([[98, -146], [78, -136], [36, -26], [50, -10]], "#ffffff", "#cf8c3c", 0.45) + facet([[-54, 0], [54, 0], [40, -20], [-40, -20]], "#d9a066", 0.5),
      shine: "M-80 -128L-66 -98",
    }),
  },
  // A wide winged bowl on a small foot, under a ridged blue dome, with a black ribbon and a gold seal.
  "guerlain-shalimar-edp": {
    sure: true,
    draw: () => {
      const dome = "M-20 -206H20Q44 -208 46 -226Q40 -264 0 -264Q-40 -264 -46 -226Q-44 -208 -20 -206Z";
      return {
        body: curved([[20, -190], [26, -176], [56, -168], [92, -160], [92, -128], [76, -82], [46, -44], [26, -30], [28, -16], [42, -8], [42, 0]]), half: 92, top: -190,
        inner: curved([[15, -178], [30, -164], [66, -152], [72, -124], [60, -86], [38, -58], [16, -48]]), glass: "#fdf0dc", opacity: 0.95, liquid: "#f0b04a", fill: -152,
        behind: solid(box(17, -210, -186, 2), GOLD, 17) + shape(dome, "#1f4c98") + clipped(dome, sides((s) => [10, 24, 36].map((x) => line(`M${s * x * 0.4} -266Q${s * x * 1.3} -240 ${s * x} -204`, s < 0 ? "#6f9ce6" : "#10295e", 3)).join("") + rect(-50, -213, 100, 8, "#10295e"))) + line("M-34 -234Q-28 -252 -10 -257", "#a9c6ff", 4),
        front: pair([[94, -162], [74, -152], [70, -110], [40, -56], [60, -50], [96, -110]], "#ffffff", "#d98a24", 0.5) + print(-122, [36], "#a4611a", 6) + rect(-50, -9, 100, 9, "#f3d9b0", 0.8),
        over: rect(-20, -196, 40, 9, BLACK.base) + shape("M18 -190L46 -150L54 -156L66 -146L58 -172L28 -194Z", BLACK.base) + line("M24 -188L52 -158", BLACK.lit, 2) + shape(circle(20, -190, 8), GOLD.base) + shape(circle(18, -192, 4), GOLD.lit),
        shine: "M-80 -148Q-80 -124 -70 -104",
      };
    },
  },
  // Scrolled shoulders and a hollow upside-down heart for a stopper.
  "guerlain-mitsouko-edp": {
    sure: true,
    draw: () => {
      const heart = "M0 -262C8 -254 38 -232 38 -211C38 -193 14 -187 5 -198L10 -184H-10L-5 -198C-14 -187 -38 -193 -38 -211C-38 -232 -8 -254 0 -262Z";
      const hollow = "M0 -243C6 -236 23 -224 23 -211C23 -202 9 -202 0 -212C-9 -202 -23 -202 -23 -211C-23 -224 -6 -236 0 -243Z";
      return {
        body: "M17 -172Q24 -158 38 -160Q48 -176 65 -166Q78 -154 68 -138Q64 -132 66 -120L74 -12Q74 0 62 0H-62Q-74 0 -74 -12L-66 -120Q-64 -132 -68 -138Q-78 -154 -65 -166Q-48 -176 -38 -160Q-24 -158 -17 -172Z", half: 74, top: -172,
        inner: mirrored([[14, -150, 4], [50, -138, 13], [60, -20, 9]]), glass: "#f7efe0", opacity: 0.95, liquid: "#dc9a3f", fill: -128,
        behind: shape(`${heart}${hollow}`, "#e9eef4").replace("<path", "<path fill-rule=\"evenodd\"") + line(heart, "#a9b4c6", 2.5) + line(hollow, "#8d9ab0", 2.5) + line("M-29 -212Q-27 -228 -9 -243", "#ffffff", 5) + shape("M38 -211C38 -193 14 -187 5 -198L4 -204Q28 -198 30 -218Q34 -222 34 -224Q38 -216 38 -211Z", "#a9b4c6")
          + solid(box(14, -188, -166, 2), CRYSTAL, 14),
        front: sides((s) => line(`M${s * 36} -154Q${s * 46} -170 ${s * 60} -161Q${s * 68} -152 ${s * 60} -144Q${s * 50} -141 ${s * 50} -150Q${s * 53} -155 ${s * 58} -152`, s < 0 ? "#c5a878" : "#9d7a45", 3))
          + pair([[66, -124], [55, -120], [60, -20], [76, 0]], "#ffffff", "#c99a58", 0.6) + facet([[-60, -20], [60, -20], [74, 0], [-74, 0]], "#ffffff", 0.45)
          + Array.from({ length: 16 }, (_, i) => place(facet([[-4, -23], [4, -23], [0, -35]], "#c08626"), 0, -74, i * 22.5)).join("") + shape(circle(0, -74, 27), "#c08626") + shape(circle(0, -74, 23), PAPER) + print(-82, [16, 11, 6], "#5b3018", 4.5, 4),
        over: rect(-18, -176, 36, 7, "#dba53a") + rect(-18, -174, 36, 2, "#8f5a12"),
        shine: "M-46 -112V-74",
      };
    },
  },
  // Green glass swelling in thick horizontal ribs, with a short clear cap and a dark band.
  "guerlain-vetiver-edt": {
    sure: true,
    draw: () => {
      const rib = (y: number, half: number): Point[] => [[half - 6, y], [half, y + 15], [half - 6, y + 30]];
      return {
        body: curved([[24, -200], [30, -190], [70, -184], ...rib(-172, 84), ...rib(-138, 82), ...rib(-104, 80), ...rib(-70, 78), [70, -34], [74, -20], [70, 0]]), half: 84, top: -200, glass: "#8fd0a6", opacity: 0.96,
        behind: solid(box(29, -258, -196, 7, 3), paint("#cfeadb"), 29) + rect(-29, -238, 58, 21, "#22405c") + print(-231, [20], "#cfeadb", 6),
        front: [-172, -138, -104, -70].map((y) => rect(-90, y + 4, 180, 9, "#d2f0dd", 0.75) + rect(-90, y + 26, 180, 6, "#3f8a63", 0.6)).join("") + rect(-90, -33, 180, 5, "#d2f0dd", 0.7) + rect(-90, -9, 180, 9, "#3f8a63", 0.5) + shape("M84 -180H46Q58 -90 50 0H84Z", "#3f8a63", 0.3),
        shine: "M-68 -160V-52",
      };
    },
  },
};
