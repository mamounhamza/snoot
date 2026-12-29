import { curved, designerB, facet, pair, sides } from "./designerB";
import { designerC } from "./designerC";
import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, PAPER, place, polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL, WOOD,
} from "./kit";

const known = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: () => Portrait): Drawing => ({ sure: false, note, draw });
const steps = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Dresses an existing bottle in the colors of a flanker. `swaps` maps old colors to new ones; `change` replaces whole parts. */
function recolor({ draw }: Drawing, swaps: Record<string, string>, change: (base: Portrait) => Partial<Portrait> = () => ({})): Portrait {
  const swap = (text: string) => text.replace(/#[0-9a-f]{6}/g, (color) => swaps[color] ?? color);
  const base = Object.fromEntries(Object.entries(draw()).map(([part, value]) => [part, typeof value === "string" ? swap(value) : value])) as unknown as Portrait;
  return { ...base, ...change(base) };
}
/** Turns steel parts to gold. */
const GILDED = { [STEEL.base]: GOLD.base, [STEEL.lit]: GOLD.lit, [STEEL.shade]: GOLD.shade };

// ---- Small ornaments ----

/** A tied ribbon: two loops, two tails and a knot. */
const bow = (y: number, size: number, { base, lit, shade }: Material, tail = 0.9) =>
  sides((s) => shape(polygon([[s * 2, y, 0], [s * size * 0.62, y + size * tail, 1], [s * size * 0.42, y + size * tail * 0.84, 1], [s * size * 0.22, y + size * tail, 1], [-s * 2, y, 0]]), s < 0 ? base : shade)
    + shape(`M0 ${y}L${n(s * size)} ${n(y - size * 0.44)}Q${n(s * size * 1.16)} ${y} ${n(s * size)} ${n(y + size * 0.44)}Z`, s < 0 ? base : shade)
    + line(`M${s * 7} ${y - 1}L${n(s * size * 0.82)} ${n(y - size * 0.2)}`, lit, 2))
  + shape(box(size * 0.17, y - size * 0.2, y + size * 0.2, 3), lit);

const leaf = (x: number, y: number, long: number, turn: number, color: string, vein: string) =>
  place(shape(`M0 0Q${n(long * 0.62)} ${n(-long * 0.45)} 0 ${-long}Q${n(-long * 0.62)} ${n(-long * 0.45)} 0 0Z`, color) + line(`M0 0V${n(-long * 0.7)}`, vein, 1.6), x, y, turn);

const blossom = (x: number, y: number, r: number, petal: string, heart: string, edge = mix(petal, INK, 0.18)) =>
  steps(5).map((i) => place(shape(oval(0, -r * 0.58, r * 0.36, r * 0.46), i % 2 ? petal : edge), x, y, i * 72)).join("") + shape(circle(x, y, r * 0.24), heart);

const rose = (x: number, y: number, r: number, { base, lit, shade }: Material) =>
  steps(6).map((i) => place(shape(circle(0, -r * 0.55, r * 0.5), i % 2 ? base : shade), x, y, i * 60)).join("") + shape(circle(x, y, r * 0.6), base)
  + line(`M${x - r * 0.4} ${y}a${n(r * 0.4)} ${n(r * 0.4)} 0 1 1 ${n(r * 0.5)} ${n(r * 0.36)}a${n(r * 0.22)} ${n(r * 0.22)} 0 1 1 ${n(-r * 0.1)} ${n(-r * 0.4)}`, lit, 2);

const star = (x: number, y: number, r: number, color: string) =>
  shape(polygon(steps(8).map((i) => { const far = i % 2 ? r * 0.34 : r; return [x + far * Math.sin((i * Math.PI) / 4), y - far * Math.cos((i * Math.PI) / 4), 0] as const; })), color);

/** Rows of overlapping scales, for python and crocodile skin. */
const scales = (half: number, top: number, bottom: number, size: number, color: string) =>
  steps(Math.ceil((bottom - top) / size)).map((row) => line(`M${-half - (row % 2 ? size / 2 : 0)} ${top + row * size}${`q${size / 2} ${n(size * 0.9)} ${size} 0`.repeat(Math.ceil((2 * half) / size) + 1)}`, color, 1.6)).join("");

/** A circle that stands on a flat foot, open at the neck. `lift` raises it, for the hollow inside another globe. */
function globe(r: number, neck: number, foot: number, lift = 0) {
  const cy = -Math.sqrt(r * r - foot * foot) - lift;
  const from = Math.asin(neck / r), to = Math.PI - Math.asin(foot / r);
  const right = steps(10).map((i) => { const a = from + ((to - from) * i) / 9; return [n(r * Math.sin(a)), n(cy - r * Math.cos(a))] as const; });
  return { body: curved(right), cy, top: right[0][1], half: r };
}

// ---- Shared bottles ----

const APPLE = curved([[12, -184], [40, -199], [72, -184], [91, -138], [84, -78], [60, -24], [34, 0]]);

/** An apple with a polished metal top half and a stub of stem. */
const apple = (glass: string, metal: Material): Portrait => ({
  body: APPLE, half: 91, top: -199, glass,
  behind: solid(polygon([[-7, -180, 0], [-3, -226, 3], [12, -230, 3], [9, -180, 0]]), metal, 8, 2),
  front: shape("M104 -124V0H20Q72 -50 70 -112Z", mix(glass, INK, 0.3), 0.6) + shape("M-68 -104Q-60 -50 -34 -22L-24 -28Q-46 -58 -52 -102Z", "#ffffff", 0.5)
    + shape("M-104 -210H104V-126Q0 -100 -104 -126Z", metal.base) + shape("M44 -210H104V-126Q84 -118 60 -114Q74 -168 44 -210Z", metal.shade) + shape("M-72 -178Q-48 -196 -34 -192Q-62 -160 -62 -116L-80 -120Q-82 -156 -72 -178Z", metal.lit)
    + shape("M-34 -204Q0 -166 34 -204Z", metal.shade) + line("M-104 -126Q0 -100 104 -126", metal.shade, 3) + print(-78, [30, 18], mix(glass, INK, 0.65), 5, 6),
  shine: false,
});

/** A heavy glass cube wearing a king's or queen's crown. */
const crowned = (glass: string, juice: string, ink: string): Portrait => ({
  body: box(68, -148, 0, 7), half: 68, top: -148, inner: box(57, -137, -20, 4), glass, opacity: 0.95, liquid: juice, fill: -122,
  behind: solid(box(24, -164, -144, 1), GOLD, 24) + solid("M-38 -160L-50 -224L-29 -196L-17 -240L0 -200L17 -240L29 -196L50 -224L38 -160Z", GOLD, 46)
    + [[-50, -226], [-17, -242], [17, -242], [50, -226]].map(([x, y]) => shape(circle(x, y, 6), x < 0 ? GOLD.lit : GOLD.base)).join("")
    + rect(-38, -174, 76, 5, GOLD.shade) + [-24, 0, 24].map((x) => shape(polygon([[x, -192, 1], [x + 6, -184, 1], [x, -176, 1], [x - 6, -184, 1]]), juice)).join(""),
  front: pair([[70, -150], [57, -137], [57, -20], [70, 0]], "#ffffff", mix(juice, INK, 0.35), 0.6) + rect(-68, -16, 136, 4, "#ffffff", 0.6) + print(-88, [30, 18], ink, 6, 6),
});

const theOne = (glass: string, juice: string, ink: string, cap: Material = GOLD): Portrait => ({
  body: box(70, -166, 0, 16, 12), half: 70, top: -166, inner: box(59, -154, -22, 10), glass, opacity: 0.94, liquid: juice, fill: -138,
  behind: solid(box(22, -180, -162, 1), GOLD, 22) + solid(box(38, -232, -176, 4, 2), cap, 38) + rect(-38, -181, 76, 3, cap.shade),
  front: shape("M59 -138V-22H20Z", mix(juice, INK, 0.3), 0.35) + rect(-70, -16, 140, 4, "#ffffff", 0.8) + print(-108, [42], ink, 8) + print(-92, [24], ink, 4),
});

/** Glass wrung around its own axis, so that one wide facet sweeps from shoulder to foot. */
const twisted = (body: string, half: number, top: number, juice: string, cap: string): Portrait => ({
  body, half, top, glass: juice, opacity: 0.97, behind: cap,
  front: shape(`M${-half} ${top}C${half * 0.1} ${top * 0.8} ${-half * 0.5} ${top * 0.3} ${half * 0.5} 0H${-half}Z`, mix(juice, "#ffffff", 0.45))
    + shape(`M${half} ${top}C${half * 0.1} ${top * 0.75} ${half * 1.1} ${top * 0.4} ${half * 0.5} 0H${half + 2}Z`, mix(juice, INK, 0.28))
    + line(`M${-half * 0.4} ${top}C${half * 0.6} ${top * 0.8} ${-half * 0.1} ${top * 0.3} ${half * 0.5} 0`, "#ffffff", 2.5, 0.8) + rect(-half, -9, 2 * half, 9, "#ffffff", 0.5),
  shine: false,
});

/** A metal frame around two round-ended windows. */
const guilty = (metal: Material, juice: string): Portrait => ({
  body: box(80, -168, 0, 6), half: 80, top: -168, glass: metal.base,
  behind: solid(box(24, -184, -164, 1), metal, 24) + solid(box(44, -228, -180, 3, 1), metal, 44) + rect(-44, -186, 88, 3, metal.shade),
  front: rect(-80, -168, 160, 5, metal.lit) + rect(66, -168, 14, 168, metal.shade) + line("M-70 -158H62V-10H-70Z", metal.shade, 2)
    + sides((s) => { const window = polygon([[s * 6, -142, 26], [s * 58, -142, 26], [s * 58, -26, 26], [s * 6, -26, 26]]); return shape(window, juice) + clipped(window, rect(-80, -142, 160, 20, mix(juice, "#ffffff", 0.6)) + rect(s * 32 + 10, -142, 18, 116, mix(juice, INK, 0.25), 0.6)) + line(window, metal.lit, 4) + rect(Math.min(s * 32, s * 58), -90, 26, 12, metal.base); }),
  shine: false,
});

const flora = (color: string, petal: string): Portrait => ({
  body: box(54, -184, 0, 14, 10), half: 54, top: -184, glass: color,
  behind: solid(box(20, -200, -180, 1), GOLD, 20) + solid(box(33, -246, -196, 5, 2), GOLD, 33) + ribs(33, -240, -200, 9, GOLD.shade, 0.4),
  front: line("M-50 -10Q-26 -70 -44 -170M50 -14Q30 -80 44 -164", mix(color, "#2f6b3a", 0.6), 2.5)
    + [[-40, -156, 17], [38, -164, 15], [-46, -34, 16], [38, -26, 20], [0, -22, 12], [46, -128, 12], [-4, -166, 12]].map(([x, y, r]) => blossom(x, y, r, petal, GOLD.base)).join("")
    + [[-22, -160, 60], [20, -150, -60], [-24, -40, 70], [16, -46, -50]].map(([x, y, turn]) => leaf(x, y, 18, turn, "#4f8f5c", "#2f6b3a")).join("")
    + shape(box(32, -122, -62, 2), PAPER) + line(box(28, -118, -66, 1), GOLD.shade, 1.5) + print(-106, [20, 14], INK, 6, 6) + print(-80, [18], GOLD.shade, 3),
});

/** Guerlain's round flask with a gold honeycomb melting over the shoulders. */
function allegoria(juice: string): Portrait {
  const r = 9, w = r * Math.sqrt(3);
  const cells = steps(6).flatMap((row) => steps(12).map((column) => {
    const x = (column - 5.5 + (row % 2) / 2) * w, y = -166 + row * r * 1.5;
    return `${Math.abs(x) > 90 - row * 12 && row > 3 ? "" : polygon(steps(6).map((i) => [x + r * Math.sin((i * Math.PI) / 3), y - r * Math.cos((i * Math.PI) / 3), 0] as const))}`;
  })).join("");
  return {
    body: curved([[18, -172], [48, -162], [78, -124], [82, -76], [68, -24], [46, 0]]), half: 82, top: -172,
    inner: curved([[14, -162], [42, -152], [68, -118], [71, -76], [58, -32], [40, -14]]), glass: "#fff8ea", opacity: 0.93, liquid: juice, fill: -136,
    behind: solid(box(19, -190, -168, 2), GOLD, 19) + solid(mirrored([[14, -240, 12], [30, -226, 12], [30, -186, 4]]), GOLD, 30) + rect(-30, -196, 60, 3, GOLD.shade),
    front: line(cells, GOLD.base, 3) + print(-66, [32, 20], GOLD.shade, 5, 6) + rect(-60, -10, 120, 4, "#ffffff", 0.7),
  };
}

/** A square-shouldered flacon under a stopper of four round lobes. */
const quadrilobe = (juice: string, stopper: Material, label: string): Portrait => ({
  body: mirrored([[20, -158, 5], [66, -148, 18], [72, 0, 10]]), half: 72, top: -158, inner: mirrored([[16, -148, 4], [55, -138, 13], [60, -20, 6]]), glass: "#fbf4ea", opacity: 0.94, liquid: juice, fill: -124,
  behind: solid(box(15, -176, -154, 1), stopper, 15) + sides((s) => [-190, -218].map((y) => shape(circle(s * 16, y, 19), s < 0 ? stopper.base : stopper.shade)).join(""))
    + shape(circle(-2, -204, 17), stopper.base) + line("M-26 -224Q-22 -232 -14 -232M-28 -196Q-28 -188 -22 -184", stopper.lit, 4) + rect(-19, -176, 38, 6, stopper.shade),
  front: pair([[72, -148], [56, -136], [60, -20], [76, 0]], "#ffffff", mix(juice, INK, 0.3), 0.5) + label,
});

const wonder = (glass: string, juice: string, metal: Material): Portrait => {
  const { body, top, half } = globe(88, 20, 40);
  return {
    body, half, top, glass, opacity: 0.95, inner: globe(76, 18, 34, 11).body, liquid: juice, fill: -120,
    behind: solid(box(18, top - 12, top + 6, 1), metal, 18) + solid(box(26, -226, top - 8, 4, 2), metal, 26) + rect(-26, top - 12, 52, 3, metal.shade),
    front: shape("M88 -110Q92 -20 20 0H88Z", mix(juice, INK, 0.3), 0.4) + [[-44, -104, 9], [-14, -128, 6], [22, -112, 11], [52, -88, 6], [-56, -62, 6], [-22, -70, 12], [18, -58, 7], [44, -42, 9], [-36, -30, 7], [4, -26, 6]].map(([x, y, r]) => star(x, y, r, "#ffffff")).join(""),
    shine: "M-70 -112Q-76 -84 -68 -60",
  };
};

const NILE = designerC["hermes-un-jardin-sur-le-nil-edt"];
const GARDEN_NOTE = "The carriage lantern with tinted glass is documented; the cap and how the tint fades are from memory.";
/** The garden lantern, tinted from the foot up. */
const garden = (tint: string, juice: string) => guess(GARDEN_NOTE, () => recolor(NILE, {
  "#dcebc4": mix(tint, "#ffffff", 0.75), "#e6efb9": juice, "#b7d67c": mix(tint, "#ffffff", 0.5), "#86b94c": mix(tint, "#ffffff", 0.2), "#4f8f35": tint, "#c2e08a": mix(tint, "#ffffff", 0.65), "#35582b": mix(tint, INK, 0.6),
}));

/** The tall sloping column with a brushed metal cap cut on a slant. */
const isseyMan = (glass: string, juice: string): Portrait => ({
  body: mirrored([[27, -190, 2], [41, 0, 6]]), half: 41, top: -190, inner: mirrored([[20, -182, 1], [32, -18, 4]]), glass, opacity: 0.93, liquid: juice, fill: -162,
  behind: solid(polygon([[-22, -240, 2], [21, -256, 2], [27, -192, 1], [-27, -192, 1]]), STEEL, 25) + rect(-27, -195, 54, 3, STEEL.shade),
  front: shape("M27 -190L41 0H25L16 -190Z", mix(juice, INK, 0.25), 0.4) + print(-74, [18, 12], "#5b5f72", 3, 5) + rect(-60, -11, 120, 3, "#ffffff"),
  shine: "M-15 -150L-24 -70",
});

const MALE = designerB["jean-paul-gaultier-le-male-edt"], CORSET = designerB["jean-paul-gaultier-classique-edt"], LEGS = designerB["jean-paul-gaultier-scandal-edp"];
const sailor = (glass: string, stripe: string, chest: string, seam: string, gilded = true) =>
  recolor(MALE, { ...(gilded ? GILDED : {}), "#6fb4dc": glass, "#1d4c93": stripe, "#a9d9f0": chest, "#17407f": seam });

/** Adam: the sailor's torso without his shirt, wearing one vine leaf. */
const adam = (glass: string, foliage: Material) => recolor(MALE, GILDED, () => {
  const dark = mix(glass, INK, 0.4), light = mix(glass, "#ffffff", 0.45);
  return {
    glass,
    front: shape("M-62 -162Q-32 -178 -3 -160V-138Q-32 -122 -58 -142Z", light, 0.8) + shape("M62 -162Q32 -178 3 -160V-138Q32 -122 58 -142Z", light, 0.4)
      + line("M-60 -142Q-32 -122 0 -140Q32 -122 60 -142M0 -160V-66M-24 -112Q0 -106 24 -112M-23 -92Q0 -86 23 -92M-54 -72Q-30 -58 -20 -40M54 -72Q30 -58 20 -40", dark, 2.5, 0.75) + line("M-34 -188Q-12 -180 0 -186Q12 -180 34 -188", dark, 2.5, 0.6)
      + [-64, 64, -32, 32, 0].map((turn) => leaf(0, -22, turn ? 32 : 40, turn, turn > 0 ? foliage.shade : foliage.base, foliage.lit)).join("") + leaf(0, -24, 20, 180, foliage.base, foliage.lit),
  };
});

/** Eve: the same dress form as Classique, bare, with a golden garland at her throat. */
const eve = (glass: string) => recolor(CORSET, GILDED, () => {
  const dark = mix(glass, INK, 0.4), light = mix(glass, "#ffffff", 0.45);
  return {
    glass,
    front: rect(-90, -10, 180, 10, light, 0.8) + sides((s) => shape(circle(s * 29, -148, 24), s < 0 ? light : mix(glass, "#ffffff", 0.18), 0.35) + line(`M${s * 4} -142Q${s * 14} -122 ${s * 32} -124Q${s * 48} -126 ${s * 54} -142`, dark, 2.5, 0.7))
      + line("M0 -122V-74M-34 -28Q-14 -14 0 -12Q14 -14 34 -28", dark, 2, 0.6) + shape(oval(0, -62, 2.5, 4), dark),
    over: line("M-26 -196Q0 -170 26 -196", GOLD.shade, 4) + [[-24, -196, -110], [-15, -186, -140], [15, -186, 140], [24, -196, 110], [-6, -182, 170], [8, -182, -170]].map(([x, y, turn]) => leaf(x, y, 15, turn, x < 0 ? GOLD.lit : GOLD.base, GOLD.shade)).join("") + rose(0, -184, 8, GOLD),
    shine: "M-46 -40L-52 -20",
  };
});

/** The leggy block. `boots` swaps the stilettos for a boxer's laced boots. */
const leggy = (glass: string, juice: string, ink: string, boots = false) => recolor(LEGS, {
  "#fbd6dc": glass, "#f6a9ae": juice, "#ffe9ec": mix(glass, "#ffffff", 0.5), "#e58f9c": mix(juice, INK, 0.25), "#fff1f3": mix(glass, "#ffffff", 0.6), "#d97d8d": mix(juice, INK, 0.35), "#8a3b4a": ink, ...(boots ? { "#7d4a12": "#2b1c37" } : {}),
}, ({ behind }) => (boots ? { behind: behind?.replaceAll("M2 -71L8 -65L11 -88H8Z", "M-20 -81L7 -61L6 -44L-4 -42L-7 -56Z") } : {}));

const CHOO_NOTE = "The faceted rose glass and python-skin metal cap are known; the number of facets is from memory.";
const choo = (juice: string, cap: Material): Portrait => ({
  body: mirrored([[34, -160, 6], [78, -138, 16], [66, 0, 12]]), half: 78, top: -160, glass: juice, opacity: 0.96,
  behind: solid(box(22, -178, -156, 1), cap, 22) + solid(box(40, -234, -174, 9, 3), cap, 40) + clipped(box(40, -234, -174, 9, 3), scales(40, -236, -174, 13, cap.shade)),
  front: pair([[34, -162], [80, -140], [52, -112], [22, -134]], mix(juice, "#ffffff", 0.7), mix(juice, INK, 0.12)) + pair([[82, -140], [68, 2], [42, -22], [52, -112]], mix(juice, "#ffffff", 0.35), mix(juice, INK, 0.38))
    + facet([[-22, -134], [22, -134], [52, -112], [42, -22], [-42, -22], [-52, -112]], mix(juice, "#ffffff", 0.2)) + facet([[-22, -134], [8, -134], [-46, -60], [-52, -112]], "#ffffff", 0.4) + facet([[-42, -22], [42, -22], [70, 0], [-70, 0]], mix(juice, INK, 0.2)) + print(-86, [28, 16], mix(juice, INK, 0.7), 5, 6),
});

const wantChoo = (juice: string): Portrait => {
  const { body, top, half } = globe(84, 24, 40);
  return {
    body, half, top, glass: juice, opacity: 0.95, behind: solid(box(26, top - 12, top + 8, 2), GOLD, 26) + shape(circle(0, top - 38, 30), GOLD.base) + shape(`M10 ${top - 66}A30 30 0 0 1 10 ${top - 10}Q26 ${top - 38} 10 ${top - 66}Z`, GOLD.shade) + line(`M-20 ${top - 32}Q-20 ${top - 52} -6 ${top - 58}`, GOLD.lit, 5),
    front: shape(globe(70, 10, 20, 7).body, mix(juice, "#ffffff", 0.28)) + shape("M84 -120Q98 -20 26 0Q74 -50 60 -128Z", mix(juice, INK, 0.3), 0.7) + rect(-90, -90, 180, 26, GOLD.base) + rect(-90, -90, 180, 4, GOLD.lit) + rect(-90, -68, 180, 4, GOLD.shade) + print(-81, [32], GOLD.shade, 8),
    shine: "M-52 -128Q-62 -116 -65 -102",
  };
};

const chooMan = (glass: string, ink: string, cap: Material = BLACK): Portrait => ({
  body: mirrored([[24, -172, 5], [68, -158, 26], [72, -26, 30], [58, 0, 10]]), half: 72, top: -172, glass, opacity: 0.96,
  behind: solid(box(24, -190, -168, 2), STEEL, 24) + solid(box(36, -242, -186, 5, 2), cap, 36) + clipped(box(36, -242, -190, 5, 2), scales(36, -244, -190, 12, cap.lit)) + rect(-36, -192, 72, 6, STEEL.base),
  front: pair([[74, -160], [50, -140], [50, -24], [74, 0]], mix(glass, "#ffffff", 0.4), mix(glass, INK, 0.4)) + facet([[-50, -140], [50, -140], [70, -176], [-70, -176]], mix(glass, "#ffffff", 0.28)) + facet([[-50, -24], [50, -24], [74, 0], [-74, 0]], mix(glass, INK, 0.25))
    + facet([[-50, -140], [6, -140], [-50, -54]], "#ffffff", 0.2) + line("M-50 -140H50V-24H-50Z", mix(glass, "#ffffff", 0.5), 2) + print(-94, [32, 20], ink, 6, 6),
  shine: false,
});

/** A hip flask in a wrapper, under a ribbed metal screw cap. `wrap` is what covers its lower part. */
const hipFlask = (glass: string, cap: Material, wrap: string): Portrait => ({
  body: mirrored([[20, -186, 4], [64, -168, 28], [68, 0, 14]]), half: 68, top: -186, glass, opacity: 0.97,
  behind: solid(box(18, -200, -182, 1), cap, 18) + solid(box(27, -246, -196, 4, 2), cap, 27) + ribs(27, -240, -200, 9, cap.shade, 0.6),
  front: shape("M64 -170V-120H40V-178Z", INK, 0.25) + wrap,
  shine: "M-46 -160V-140",
});
const hide = (color: string, seam: string) => rect(-68, -132, 136, 132, color) + rect(34, -132, 34, 132, mix(color, INK, 0.35)) + rect(-68, -132, 136, 4, mix(color, "#ffffff", 0.3))
  + [-122, -10].map((y) => steps(11).map((i) => rect(-61 + i * 11.4, y, 7, 2, seam)).join("")).join("");
const wicker = (color: string) => rect(-68, -140, 136, 140, color) + steps(12).map((row) => steps(9).map((i) => shape(box(8, -4.5, 4.5, 4), (row + i) % 2 ? mix(color, "#ffffff", 0.35) : mix(color, INK, 0.3))).map((strand, i) => place(strand, -64 + i * 16, -134 + row * 12)).join("")).join("");

const juicy = (glass: string, juice: string, cap: Material, ribbon: Material, extra = ""): Portrait => ({
  body: box(70, -152, 0, 7), half: 70, top: -152, inner: box(59, -141, -20, 4), glass, opacity: 0.95, liquid: juice, fill: -124,
  behind: solid(box(20, -170, -148, 1), GOLD, 20) + solid(mirrored([[30, -236, 3], [38, -226, 3], [34, -166, 2]]), cap, 36) + rect(-34, -176, 68, 4, GOLD.base),
  front: pair([[72, -154], [59, -141], [59, -20], [72, 0]], "#ffffff", mix(juice, INK, 0.3), 0.55) + shape(polygon([[-38, -98, 5], [38, -98, 5], [44, -64, 8], [38, -30, 5], [-38, -30, 5], [-44, -64, 8]]), GOLD.shade) + shape(polygon([[-36, -95, 4], [36, -95, 4], [41, -64, 7], [36, -33, 4], [-36, -33, 4], [-41, -64, 7]]), "#f4d06a")
    + print(-80, [26, 18, 22], GOLD.shade, 5, 5) + extra,
  over: bow(-158, 40, ribbon, 1.1),
});

const kenzoWater = (glass: string, cap: string): Portrait => ({
  body: "M-32 0C-8 -62 -52 -124 -26 -196H24C2 -124 48 -62 34 0Z", half: 40, top: -196, glass, opacity: 0.97,
  behind: solid("M-25 -194Q-18 -222 -22 -252Q2 -262 26 -250Q18 -222 24 -194Z", paint(cap), 24) + rect(-26, -198, 50, 3, mix(cap, INK, 0.4)),
  front: shape("M24 -196C2 -124 48 -62 34 0H10C28 -62 -20 -124 6 -196Z", mix(glass, INK, 0.2), 0.7) + line("M-8 -190C-30 -124 14 -62 -8 -4", "#ffffff", 4, 0.8) + print(-84, [14, 9], mix(glass, INK, 0.6), 3.5, 5, 2),
  shine: false,
});

const polo = (color: string, dot: string): Portrait => ({
  body: box(64, -182, 0, 10), half: 64, top: -182, glass: color,
  behind: solid(box(24, -196, -178, 1), STEEL, 24) + solid(box(44, -240, -192, 6, 2), paint(color), 44),
  front: shape(steps(17).flatMap((row) => steps(13).map((i) => circle(-62 + i * 10 + (row % 2) * 5, -176 + row * 10.6, 1.9))).join(""), dot) + shape(box(28, -124, -86, 3), color) + rect(-14, -114, 28, 7, "#2f7a4a") + print(-101, [20], "#8a8f95", 3.5),
  shine: "M-54 -160V-110",
});

const loewe = (glass: string, juice: string, ink: string, opacity = 0.93): Portrait => ({
  body: box(66, -164, 0, 6), half: 66, top: -164, inner: box(56, -154, -20, 3), glass, opacity, liquid: juice, fill: -136,
  behind: solid(box(19, -180, -160, 1), STEEL, 19) + solid(box(32, -238, -174, 4, 3), WOOD, 32) + line("M-14 -236Q-8 -206 -14 -176M4 -236Q10 -204 2 -176", WOOD.shade, 1.8, 0.7),
  front: rect(-66, -16, 132, 4, "#ffffff", 0.7) + print(-104, [34], ink, 7) + print(-88, [18, 12], ink, 3.5, 5),
});

const TRESOR = designerB["lancome-tresor-edp"], SMILE = designerB["lancome-la-vie-est-belle-edp"];
/** Trésor's upside-down pyramid in night colors, with a rose tied at the neck. */
const nightTresor = (glass: string, juice: string, flower: Material) => recolor(TRESOR, {
  "#fdeedd": glass, "#f0ac6c": juice, "#fff6ea": mix(glass, "#ffffff", 0.35), "#fffaf2": mix(glass, "#ffffff", 0.45), "#cf8c5a": mix(juice, INK, 0.4), "#d98f56": mix(juice, INK, 0.3), "#c87639": mix(juice, INK, 0.45), "#5b3018": "#fbe9f4",
}, () => ({ over: rect(-34, -168, 68, 9, flower.base) + rose(24, -163, 17, flower) }));
const smiling = (glass: string, juice: string, ribbon: Material) => recolor(SMILE, {
  "#f9e9ea": glass, "#f4b3a8": juice, "#e8c4c6": mix(juice, "#ffffff", 0.4), "#dba9ae": mix(juice, INK, 0.2), "#f0cdd0": mix(juice, "#ffffff", 0.45), "#c9c4cd": ribbon.base, "#a29ba9": ribbon.shade, "#efecf1": ribbon.lit, "#8d8596": ribbon.shade, "#8d5a60": mix(juice, INK, 0.6),
});

const LIGHT_BLUE = designerC["dolce-and-gabbana-light-blue-edt"], SCROLLS = designerB["guerlain-mitsouko-edp"], IDEAL = designerB["guerlain-vetiver-edt"], EARTH = designerC["hermes-terre-dhermes-edt"];
const lightBlue = (glass: string, juice: string, cap: string, ink: string) => {
  const [was, now] = [paint("#8fc3e6"), paint(cap)];
  return recolor(LIGHT_BLUE, { "#e6eef2": glass, "#f3f7ee": juice, [was.base]: now.base, [was.lit]: now.lit, [was.shade]: now.shade, "#d3ebf9": now.lit, "#3f86bd": ink, "#7fa9c4": ink });
};
const ideal = (juice: string) => recolor(IDEAL, { "#cdd886": juice, "#2f5a3b": juice, "#d9c178": juice, "#eef3e4": "#f3ece4", "#a9b588": mix(juice, INK, 0.4), "#b7c493": mix(juice, INK, 0.2), "#8f9d68": mix(juice, INK, 0.5), "#8d6a55": "#6a5f70", "#a98771": "#8a8294" });
const terre = (juice: string, foot: string) => recolor(EARTH, { "#f0b978": juice, "#e2560f": foot, "#ffc48f": mix(foot, "#ffffff", 0.55), "#9c3a0a": mix(foot, INK, 0.45) });

export const iconsB: Drawings = {
  // ---- Apples ----
  "dkny-be-delicious-edp": known(() => apple("#9cc84a", STEEL)),
  "dkny-be-delicious-fresh-blossom-edp": known(() => apple("#f39ab4", STEEL)),
  "dkny-golden-delicious-edp": known(() => apple("#e3b64c", GOLD)),
  "lolita-lempicka-lolita-lempicka-edp": known(() => ({
    body: APPLE, half: 91, top: -199, glass: "#a98fd6",
    behind: solid(polygon([[-8, -180, 0], [-4, -234, 4], [12, -240, 5], [9, -180, 0]]), GOLD, 9, 2) + leaf(8, -206, 44, 68, GOLD.base, GOLD.shade),
    front: shape("M104 -150V0H16Q78 -60 66 -180Z", "#7458ab", 0.7) + shape("M-74 -160Q-58 -188 -38 -186Q-62 -160 -64 -118L-80 -112Q-84 -140 -74 -160Z", "#d9cbf2")
      + line("M-70 -40Q-40 -80 -48 -124M-52 -84Q0 -60 54 -96Q66 -110 62 -140M10 -76Q20 -44 4 -20", "#e9d9a0", 2.5)
      + [[-48, -124, 0], [-54, -96, -70], [-46, -92, 60], [-62, -56, -60], [-24, -74, 10], [6, -74, -20], [34, -84, 20], [62, -138, 0], [58, -112, 70], [16, -48, 70], [6, -24, -80]].map(([x, y, turn]) => leaf(x, y, 24, turn, "#e9d9a0", "#a8863a")).join("") + shape("M-34 -206Q0 -166 34 -206Z", "#6a4fa0"),
    shine: false,
  })),

  // ---- Dolce & Gabbana ----
  "dolce-and-gabbana-devotion-edp": known(() => ({
    ...theOne("#fbf0d8", "#efbf62", GOLD.shade),
    front: rect(-70, -16, 140, 4, "#ffffff", 0.8) + steps(16).map((i) => place(facet([[-4, -30], [4, -30], [0, i % 2 ? -44 : -52]], i % 2 ? GOLD.shade : GOLD.base), 0, -88, i * 22.5)).join("")
      + shape("M0 -52C-44 -78 -42 -120 -18 -120Q-4 -120 0 -106Q4 -120 18 -120C42 -120 44 -78 0 -52Z", GOLD.shade) + shape("M0 -57C-38 -80 -37 -116 -18 -116Q-5 -116 0 -101Q5 -116 18 -116C37 -116 38 -80 0 -57Z", GOLD.base) + line("M-27 -100Q-26 -110 -17 -110", GOLD.lit, 4) + line("M-14 -84Q0 -72 14 -84M0 -98V-70", GOLD.shade, 2.5),
  })),
  "dolce-and-gabbana-dolce-edp": known(() => ({
    body: box(70, -152, 0, 30, 24), half: 70, top: -152, inner: box(59, -141, -18, 22), glass: "#fbf7ee", opacity: 0.97, liquid: "#f6ead0", fill: -122,
    behind: solid(box(18, -176, -148, 2), IVORY, 18) + steps(6).map((i) => place(shape(oval(0, -23, 13, 24), i % 2 ? "#ffffff" : "#e4dccf") + line("M0 -8V-34", "#cfc4b4", 1.6), 0, -212, i * 60 + 30)).join("") + shape(circle(0, -212, 8), "#f0cf6a"),
    front: print(-88, [36, 22], INK, 6, 6), over: rect(-20, -166, 40, 11, BLACK.base) + bow(-160, 32, BLACK, 0.8),
  })),
  "dolce-and-gabbana-k-edt": known(() => crowned("#e4eef7", "#a9c9e6", "#1f3a66")),
  "dolce-and-gabbana-k-edp": known(() => crowned("#a9c0e2", "#2b4f96", "#f3e2b4")),
  "dolce-and-gabbana-q-edp": known(() => crowned("#fbdfe2", "#ea7c8c", "#8a1f3a")),
  "dolce-and-gabbana-light-blue-eau-intense-edp": known(() => lightBlue("#c9e0f2", "#8ebfe2", "#3f7fc6", "#1f5596")),
  "dolce-and-gabbana-light-blue-pour-homme-edt": known(() => lightBlue("#dfeaf1", "#c6ddeb", "#5c93c6", "#2f669e")),
  "dolce-and-gabbana-light-blue-eau-intense-pour-homme-edp": known(() => lightBlue("#7fb0dc", "#4384c4", "#1f4f90", "#ffffff")),
  "dolce-and-gabbana-the-one-edp": known(() => theOne("#fbeed4", "#ecbd6c", "#7e5214")),
  "dolce-and-gabbana-the-only-one-edp": guess("The rounded block matches The One; the cap color is from memory.", () => theOne("#fbe4da", "#e89a80", "#7e3a2a")),
  "dolce-and-gabbana-the-one-for-men-edt": known(() => recolor(designerC["dolce-and-gabbana-the-one-for-men-edp"], { "#b8621d": "#dda04c", "#7e3a10": "#a8651c", "#ffe5bd": "#5b3018" })),

  // ---- Elizabeth Arden, Elizabeth Taylor, Estée Lauder ----
  // A skyscraper of stepped, faceted glass.
  "elizabeth-arden-5th-avenue-edp": known(() => ({
    body: mirrored([[24, -204, 1], [28, -168, 1], [36, -166, 1], [40, -106, 1], [48, -104, 1], [52, 0, 3]]), half: 52, top: -204, glass: "#f3d79c", opacity: 0.97,
    behind: solid(mirrored([[5, -262, 1], [14, -238, 1], [16, -222, 1], [22, -220, 1], [23, -200, 1]]), GOLD, 20) + rect(-24, -207, 48, 4, GOLD.shade),
    front: pair([[24, -204], [54, 0], [30, 0], [13, -204]], "#fff3d4", "#c08a3c") + facet([[-13, -204], [0, -204], [0, 0], [-30, 0]], "#ffffff", 0.35) + line("M0 -204V0M-13 -204L-30 0M13 -204L30 0", "#b98234", 1.8) + line("M-60 -166H60M-60 -104H60", "#ffffff", 3) + rect(-60, -9, 120, 9, "#fff6e0", 0.8),
    shine: false,
  })),
  "elizabeth-arden-red-door-edt": guess("The door motif, golden juice and red cap are known; the panel layout is from memory.", () => ({
    body: "M-54 0V-128Q-54 -186 0 -186Q54 -186 54 -128V0Z", half: 54, top: -186, glass: "#efb968", opacity: 0.97,
    behind: solid(box(18, -200, -180, 1), GOLD, 18) + solid(mirrored([[14, -254, 14], [32, -236, 14], [32, -194, 3]]), paint("#c4182a"), 32) + rect(-32, -200, 64, 5, GOLD.base),
    front: shape("M-42 -10V-126Q-42 -172 0 -172Q42 -172 42 -126V-10Z", "#b8141f") + shape("M10 -170Q42 -160 42 -126V-10H22V-126Q22 -154 10 -170Z", "#7f0d1a") + line("M-42 -10V-126Q-42 -172 0 -172Q42 -172 42 -126V-10Z", "#ffe5a0", 3)
      + line("M-26 -122Q-26 -150 0 -152Q26 -150 26 -122ZM-26 -110H-4V-66H-26ZM26 -110H4V-66H26ZM-26 -54H-4V-20H-26ZM26 -54H4V-20H26Z", "#e8626a", 2.5) + shape(circle(31, -60, 4), GOLD.lit),
    shine: false,
  })),
  "elizabeth-taylor-white-diamonds-edt": guess("The rounded flacon with a jeweled bow is known; stone count and cap are from memory.", () => ({
    body: curved([[16, -174], [28, -160], [60, -132], [77, -84], [66, -30], [42, 0]]), half: 77, top: -174, inner: curved([[12, -164], [24, -148], [52, -122], [66, -82], [56, -36], [36, -16]]), glass: "#fff7e6", opacity: 0.94, liquid: "#efc774", fill: -128,
    behind: solid(box(15, -192, -170, 1), GOLD, 15) + solid(mirrored([[10, -246, 9], [24, -230, 10], [20, -186, 3]]), GOLD, 23),
    front: sides((s) => line(`M${s * 12} -160Q${s * 48} -90 ${s * 20} 0`, "#ffffff", 2.5, 0.8)) + print(-74, [28, 18], GOLD.shade, 5, 6),
    over: bow(-172, 40, STEEL, 0.7) + sides((s) => [[34, -182], [36, -172], [34, -162], [24, -178], [24, -166], [14, -172], [12, -156], [19, -147]].map(([x, y]) => star(s * x, y, 5.5, "#ffffff")).join("")) + shape(circle(0, -172, 6), "#ffffff"),
  })),
  "estee-lauder-youth-dew-edp": guess("The nipped amber bottle with a gold bow is known; flute count and cap are from memory.", () => ({
    body: curved([[20, -192], [42, -180], [54, -150], [40, -118], [35, -106], [50, -76], [64, -34], [58, 0]]), half: 64, top: -192, glass: "#8a3f18",
    behind: solid(box(18, -206, -188, 1), GOLD, 18) + solid(box(28, -248, -202, 6, 2), GOLD, 28),
    front: shape("M20 -192Q60 -170 50 -146Q30 -112 44 -84Q70 -40 58 0H30Q44 -50 24 -106Q44 -150 14 -192Z", "#4f1f0c", 0.7) + sides((s) => [0.25, 0.6].map((k) => line(`M${n(s * 24 * k)} -192Q${n(s * 74 * k)} -154 ${n(s * 32 * k)} -108Q${n(s * 74 * k)} -56 ${n(s * 62 * k)} 0`, "#d07a34", 2.5)).join("")) + rect(-60, -113, 120, 10, GOLD.base) + rect(-60, -113, 120, 3, GOLD.lit),
    over: bow(-108, 26, GOLD, 1), shine: "M-42 -160Q-44 -150 -38 -140",
  })),
  "estee-lauder-modern-muse-edp": guess("The navy bow on a pale block is known; the cap is from memory.", () => ({
    body: box(60, -176, 0, 5), half: 60, top: -176, inner: box(50, -166, -20, 3), glass: "#fdf1e8", opacity: 0.95, liquid: "#f6cfb2", fill: -146,
    behind: solid(box(18, -192, -172, 1), GOLD, 18) + solid(box(30, -244, -188, 3, 1), paint("#1c2a5a"), 30),
    front: rect(-60, -14, 120, 4, "#ffffff", 0.8) + print(-84, [30, 20], "#1c2a5a", 5, 6), over: rect(-32, -190, 64, 13, "#1c2a5a") + bow(-183, 36, paint("#27397a"), 1),
  })),

  // ---- Givenchy ----
  "givenchy-ange-ou-demon-edp": guess("The faceted smoky pendant is known; the facet layout is from memory.", () => ({
    body: mirrored([[16, -196, 2], [36, -166, 2], [70, -84, 5], [58, -28, 4], [32, 0, 4]]), half: 70, top: -196, glass: "#8a7f8f",
    behind: solid(box(15, -210, -192, 1), STEEL, 15) + facet([[-12, -260], [12, -260], [24, -238], [15, -206], [-15, -206], [-24, -238]], "#dfe5ee") + pair([[12, -260], [24, -238], [15, -206], [6, -234]], "#ffffff", "#99a3b8"),
    front: facet([[-16, -200], [16, -200], [0, -150]], "#c9c0cc") + pair([[16, -200], [36, -166], [34, -96], [0, -150]], "#b3a8b6", "#5c5162") + pair([[36, -166], [72, -84], [34, -96]], "#d9d2dc", "#40364a") + facet([[0, -150], [34, -96], [22, -42], [0, -26], [-22, -42], [-34, -96]], "#d8a663") + facet([[0, -150], [-34, -96], [-22, -42], [0, -80]], "#f0cd94")
      + pair([[72, -84], [58, -28], [22, -42], [34, -96]], "#9a8e9e", "#332a3c") + pair([[58, -28], [32, 2], [0, 2], [0, -26], [22, -42]], "#75697c", "#241c2c"),
    shine: false,
  })),
  "givenchy-irresistible-edp": known(() => twisted(mirrored([[44, -190, 4], [54, 0, 6]]), 54, -190, "#f7a9b4", solid(box(24, -206, -186, 1), STEEL, 24) + solid(box(32, -250, -202, 4, 1), STEEL, 32))),
  "givenchy-very-irresistible-edt": known(() => twisted(mirrored([[30, -204, 3], [44, 0, 5]]), 44, -204, "#ee8fb4", solid(box(18, -216, -200, 1), STEEL, 18) + solid(polygon([[-22, -252, 3], [20, -260, 3], [25, -212, 1], [-25, -212, 1]]), STEEL, 24))),
  "givenchy-linterdit-rouge-edp": known(() => recolor(designerC["givenchy-linterdit-edp"], { "#faf3f3": "#e9707a", "#f7c9c6": "#c01f30", "#1d1226": "#ffffff" })),
  "givenchy-organza-edp": known(() => ({
    body: curved([[15, -206], [20, -196], [44, -184], [46, -164], [31, -126], [33, -90], [46, -36], [52, 0]]), half: 52, top: -206, glass: "#eab455",
    behind: solid(mirrored([[5, -264, 5], [17, -246, 8], [19, -224, 5], [13, -202, 1]]), GOLD, 18) + rect(-15, -210, 30, 5, GOLD.shade),
    front: sides((s) => [0.22, 0.52, 0.8].map((k) => line(`M${n(s * 34 * k)} -190Q${n(s * 50 * k)} -160 ${n(s * 30 * k)} -122Q${n(s * 36 * k)} -60 ${n(s * 50 * k)} 0`, s < 0 ? "#fff0c4" : "#a86a1c", 3)).join("")) + line("M-46 -174Q0 -140 46 -174", "#fff0c4", 3.5) + rect(-60, -8, 120, 8, "#fff0d0", 0.8),
    shine: false,
  })),

  // ---- Gucci ----
  "gucci-guilty-edt": known(() => guilty(GOLD, "#f0cf96")),
  "gucci-guilty-pour-homme-edt": known(() => guilty(paint("#85898f"), "#dfe0cd")),
  "gucci-guilty-pour-homme-edp": known(() => guilty(paint("#33353b"), "#dba75c")),
  "gucci-rush-edt": known(() => ({
    body: box(66, -236, 0, 9), half: 66, top: -236, glass: "#dc1f2c",
    front: rect(-66, -236, 132, 48, "#f0434c") + rect(-66, -190, 132, 4, "#8f0f1e") + rect(44, -236, 22, 236, "#a81222") + line("M-54 -176H34V-14H-54Z", "#f56a6e", 2.5) + rect(-54, -176, 88, 10, "#f56a6e") + print(-36, [16, 10], "#ffffff", 5, 5, -32), shine: "M-56 -224V-200",
  })),
  "gucci-memoire-dune-odeur-edp": guess("The fluted column is known; the label is from memory.", () => ({
    body: box(47, -194, 0, 5), half: 47, top: -194, glass: "#e3d67c", opacity: 0.97,
    behind: solid(box(20, -208, -190, 1), GOLD, 20) + solid(box(33, -254, -204, 3, 1), GOLD, 33),
    front: steps(7).map((i) => rect(-44 + i * 13.4, -186, 5, 178, "#fbf4c0", 0.9) + rect(-37 + i * 13.4, -186, 3, 178, "#a5963c", 0.8)).join("") + rect(-47, -194, 94, 7, "#f6efb4") + rect(-47, -8, 94, 8, "#f6efb4") + shape(box(30, -126, -78, 2), PAPER) + print(-114, [20, 14], GOLD.shade, 6, 6) + print(-90, [18], GOLD.shade, 3),
    shine: false,
  })),
  "gucci-flora-gorgeous-gardenia-edp": known(() => flora("#f3a3b8", "#fff3ee")),
  "gucci-flora-gorgeous-jasmine-edp": known(() => flora("#9fd3bf", "#fff6ea")),
  "gucci-bamboo-edp": known(() => ({
    body: mirrored([[30, -172, 2], [66, -146, 3], [66, -26, 3], [44, 0, 3]]), half: 66, top: -172, glass: "#f5cfb8",
    behind: solid(box(18, -186, -168, 1), STEEL, 18) + [-250, -229, -208].map((y) => solid(box(15, y, y + 21, 5), STEEL, 15) + rect(-17, y + 18, 34, 4, STEEL.shade)).join(""),
    front: facet([[-30, -174], [30, -174], [40, -138], [-40, -138]], "#fff0e4") + pair([[30, -174], [68, -146], [40, -138]], "#fbe0cf", "#dba68c") + pair([[68, -146], [68, -26], [40, -34], [40, -138]], "#ffeadc", "#cf967c") + pair([[68, -26], [44, 2], [28, 2], [40, -34]], "#f2c3a8", "#b97e66") + facet([[-40, -34], [40, -34], [28, 2], [-28, 2]], "#e4aa90") + print(-96, [28, 18], "#7a5548", 5, 6),
    shine: "M-32 -130V-60",
  })),

  // ---- Guerlain ----
  "guerlain-aqua-allegoria-mandarine-basilic-edt": known(() => allegoria("#f6b25e")),
  "guerlain-aqua-allegoria-pamplelune-edt": known(() => allegoria("#f5dd86")),
  "guerlain-insolence-edt": known(() => {
    const tier = (x: number, y: number, rx: number, ry: number, turn: number, color: string) => place(shape(oval(0, 0, rx, ry), color) + shape(`M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0Q0 ${ry * 0.5} ${-rx} 0Z`, mix(color, INK, 0.28)) + line(`M${-rx * 0.7} ${-ry * 0.45}Q${-rx * 0.3} ${-ry * 0.85} ${rx * 0.1} ${-ry * 0.8}`, "#ffffff", 4, 0.75), x, y, turn);
    return {
      body: curved([[50, -104], [80, -82], [84, -52], [66, -16], [40, 0]]), half: 84, top: -104, glass: "#a978cc",
      behind: solid(box(14, -214, -180, 2), STEEL, 14) + solid(box(24, -240, -204, 8, 3), STEEL, 24) + tier(-4, -168, 48, 28, 9, "#dcb8ea") + tier(5, -128, 68, 34, -9, "#c497de"),
      front: shape("M84 -90V0H14Q74 -30 70 -96Z", "#6d3f94", 0.6) + line("M-86 -72Q0 -30 86 -76", "#e6cdf2", 3) + print(-38, [20], "#f6e9fb", 4),
      shine: "M-68 -66Q-68 -46 -56 -30",
    };
  }),
  "guerlain-jicky-edp": guess("The four-lobed stopper is known; the label is from memory.", () => quadrilobe("#e8b458", CRYSTAL, rect(-34, -104, 68, 54, PAPER) + line("M-30 -100H30V-54H-30Z", GOLD.shade, 1.8) + print(-88, [20, 14, 18], INK, 5, 5))),
  "guerlain-mon-guerlain-edp": known(() => quadrilobe("#f3bfae", GOLD, line("M-26 -92Q0 -114 26 -92", GOLD.shade, 2.5) + print(-80, [34, 20], GOLD.shade, 6, 6))),
  "guerlain-lheure-bleue-edp": known(() => recolor(SCROLLS, { "#dc9a3f": "#e6b25c", "#c99a58": "#d2ab6c", "#c08626": "#3f62ad", "#5b3018": "#22356e" })),
  "guerlain-la-petite-robe-noire-edp": known(() => recolor(SCROLLS, { "#dc9a3f": "#d9768f", "#f7efe0": "#fbeaf0", "#c5a878": "#e3a4b6", "#9d7a45": "#a9627a", "#e9eef4": "#3a3142", "#a9b4c6": "#17111c", "#8d9ab0": "#17111c" }, () => ({
    front: pair([[66, -124], [55, -120], [60, -20], [76, 0]], "#ffffff", "#b4546f", 0.6) + facet([[-60, -20], [60, -20], [74, 0], [-74, 0]], "#ffffff", 0.45)
      + shape("M-15 -122L-11 -104Q0 -112 11 -104L15 -122H19L17 -92L10 -78L38 -34Q0 -22 -38 -34L-10 -78L-17 -92L-19 -122Z", "#17111c") + rect(-11, -81, 22, 4, "#d9768f") + line("M-8 -70L-22 -40", "#5d5566", 2.5),
  }))),
  "guerlain-lhomme-ideal-edt": known(() => ideal("#d79a56")),
  "guerlain-lhomme-ideal-edp": known(() => ideal("#a4551f")),

  // ---- Hermès ----
  "hermes-eau-des-merveilles-edt": known(() => wonder("#fdeeda", "#f3b06c", STEEL)),
  "hermes-lambre-des-merveilles-edp": known(() => wonder("#f6d3a4", "#d1822f", GOLD)),
  "hermes-un-jardin-en-mediterranee-edt": garden("#3f93b0", "#e4ecb4"),
  "hermes-un-jardin-apres-la-mousson-edt": garden("#3d9a86", "#d5e6cd"),
  "hermes-un-jardin-sur-le-toit-edt": garden("#7fae2c", "#dfe88e"),
  "hermes-le-jardin-de-monsieur-li-edt": garden("#c9b52a", "#f2e88c"),
  "hermes-terre-dhermes-parfum": known(() => terre("#dd8436", "#b83c08")),
  "hermes-terre-dhermes-eau-intense-vetiver-edp": guess("Same bottle as Terre d'Hermès; the green foot is from memory.", () => terre("#d9bf72", "#5f7a34")),
  "hermes-twilly-dhermes-edp": known(() => ({
    body: box(62, -146, 0, 12), half: 62, top: -146, inner: box(49, -133, -22, 7), glass: "#fdf6e6", opacity: 0.94, liquid: "#f5d38c", fill: -112,
    behind: solid(box(20, -166, -142, 1), STEEL, 20) + solid("M-32 -178V-204Q-32 -238 0 -238Q32 -238 32 -204V-178Z", BLACK, 32) + shape(box(48, -186, -172, 6), BLACK.base) + line("M-42 -182H20", BLACK.lit, 2.5),
    front: line("M-49 -133V-22H49V-133", "#ffffff", 3) + print(-76, [24, 14], "#8a4a1c", 4, 6),
    over: rect(-24, -166, 48, 12, "#f0642f") + [-18, -6, 6, 18].map((x) => rect(x - 2, -166, 4, 12, "#3b74c4")).join("") + bow(-158, 34, paint("#f0642f"), 1.7) + sides((s) => line(`M${s * 14} -160L${s * 30} -166M${s * 7} -140L${s * 13} -118`, s < 0 ? "#f7b9d3" : "#3b74c4", 4)),
  })),

  // ---- Issey Miyake ----
  "issey-miyake-leau-dissey-pour-homme-edt": guess("The tall column with a metal cap is known; the slant of the cap is from memory.", () => isseyMan("#eef3f4", "#e6e8d6")),
  "issey-miyake-leau-dissey-pour-homme-intense-edt": guess("The tall column with a metal cap is known; the slant of the cap is from memory.", () => isseyMan("#e9b57c", "#b9692a")),
  "issey-miyake-nuit-dissey-edt": known(() => ({
    body: box(48, -198, 0, 2), half: 48, top: -198, glass: "#1d1c20",
    behind: solid(box(48, -250, -201, 2, 1), BLACK, 48), front: facet([[-48, -198], [18, -198], [-12, 0], [-48, 0]], "#3a383f") + facet([[18, -198], [48, -198], [48, 0], [-12, 0]], "#141317") + line("M18 -198L-12 0", "#77747e", 2) + print(-46, [14, 9], "#c3c8d6", 3.5, 5, -26), shine: "M-40 -180V-120",
  })),
  "issey-miyake-a-drop-dissey-edp": guess("The drop shape and milky tint are known; how the cap sits in the tip is from memory.", () => ({
    body: "M-26 0C-62 -6 -84 -40 -84 -80C-84 -138 -26 -168 -12 -212H12C26 -168 84 -138 84 -80C84 -40 62 -6 26 0Z", half: 84, top: -212, inner: "M-22 -14C-52 -18 -70 -48 -70 -80C-70 -126 -20 -156 -8 -196H8C20 -156 70 -126 70 -80C70 -48 52 -18 22 -14Z", glass: "#fbf3ee", opacity: 0.95, liquid: "#f3d6c6", fill: -128,
    behind: solid("M-12 -210Q-6 -236 0 -258Q6 -236 12 -210Z", paint("#e6ddd8"), 11), front: shape("M84 -110V0H20Q70 -30 62 -116Z", "#d9b3a2", 0.4) + print(-70, [22, 14], "#9a7768", 3.5, 5), shine: "M-62 -98Q-66 -76 -58 -56",
  })),

  // ---- Jean Paul Gaultier ----
  "jean-paul-gaultier-le-male-le-parfum-edp": guess("The dark torso with gold metal is known; how visible the stripes are is from memory.", () => sailor("#24232e", "#4b4a5a", "#34333f", GOLD.base)),
  "jean-paul-gaultier-le-male-elixir-parfum": known(() => sailor("#e0ac48", "#a4681a", "#f6d78c", "#7e4a10")),
  "jean-paul-gaultier-ultra-male-edt": known(() => sailor("#1d3468", "#0c1838", "#34549a", "#7fa3dc", false)),
  "jean-paul-gaultier-le-beau-edt": known(() => adam("#74c4a4", GOLD)),
  "jean-paul-gaultier-le-beau-le-parfum-edp": known(() => adam("#1f5a44", GOLD)),
  "jean-paul-gaultier-le-beau-paradise-garden-edp": guess("The green torso is known; the leaf color is from memory.", () => adam("#36a878", paint("#1f6b3a"))),
  "jean-paul-gaultier-la-belle-edp": known(() => eve("#e4705f")),
  "jean-paul-gaultier-la-belle-le-parfum-edp": known(() => eve("#8f2230")),
  "jean-paul-gaultier-gaultier-divine-edp": known(() => recolor(CORSET, { ...GILDED, "#fbe0d2": "#e6b552", "#fff1e4": "#ffe9b0", "#f5b48c": "#d9a03a", "#fbd3b8": "#f7d687", "#c77e63": "#8f5a12", "#dd9068": "#a86d1c", "#fff1e6": "#ffefc0", "#b5674e": "#7e4a10" })),
  "jean-paul-gaultier-scandal-le-parfum-edp": known(() => leggy("#eaa892", "#b2412c", "#ffe5a0")),
  "jean-paul-gaultier-so-scandal-edp": known(() => leggy("#fbb4c6", "#ea4f7a", "#6f1238")),
  "jean-paul-gaultier-scandal-pour-homme-edt": guess("The upturned golden legs are known; the boots are from memory.", () => leggy("#8f8a88", "#6a4c38", "#ffe5a0", true)),
  "jean-paul-gaultier-scandal-pour-homme-le-parfum-edp": guess("The upturned golden legs are known; the boots are from memory.", () => leggy("#4a4048", "#2c1c1a", "#dba53a", true)),
  // A snow globe with a golden lady and golden flakes.
  "jean-paul-gaultier-fragile-edp": known(() => {
    const { body, top, half } = globe(92, 12, 52);
    return {
      body, half, top, glass: "#fbf1da", opacity: 0.94,
      front: rect(-104, -34, 208, 34, "#f0d08a") + [[-58, -96], [-40, -130], [-64, -60], [-30, -148], [34, -140], [56, -108], [66, -72], [42, -84], [-36, -72], [26, -152], [48, -50], [-46, -48], [0, -160], [-22, -112]].map(([x, y], i) => place(rect(-3.5, -3.5, 7, 7, i % 3 ? GOLD.base : "#ffffff"), x, y, i * 31)).join("")
        + shape(circle(0, -140, 9), GOLD.base) + shape("M-7 -132H7L18 -122L14 -96L8 -84L26 -30H-26L-8 -84L-14 -96L-18 -122Z", GOLD.base) + shape("M3 -132H7L18 -122L14 -96L8 -84L26 -30H8L2 -84Z", GOLD.shade) + line("M-17 -120L-30 -96L-14 -80M17 -120L30 -96L14 -80", GOLD.base, 5),
      over: solid(mirrored([[56, -22, 4], [64, 0, 4]]), GOLD, 62) + rect(-54, -18, 108, 3, GOLD.shade) + solid(box(14, top - 22, top + 3, 4, 1), GOLD, 14),
      shine: "M-72 -128Q-84 -98 -78 -70",
    };
  }),

  // ---- Jimmy Choo ----
  "jimmy-choo-jimmy-choo-edp": guess(CHOO_NOTE, () => choo("#eeb0a4", ROSE_GOLD)),
  "jimmy-choo-blossom-edp": guess(CHOO_NOTE, () => choo("#f28bb0", STEEL)),
  "jimmy-choo-fever-edp": guess(CHOO_NOTE, () => choo("#6d2f6e", paint("#57424f"))),
  "jimmy-choo-i-want-choo-edp": guess("The round flacon and gold cap are known; the gold band is from memory.", () => wantChoo("#f2a88e")),
  "jimmy-choo-i-want-choo-forever-edp": guess("The round flacon and gold cap are known; the gold band is from memory.", () => wantChoo("#c62f42")),
  "jimmy-choo-man-edt": known(() => chooMan("#8b8a8e", "#ffffff")),
  "jimmy-choo-man-blue-edt": known(() => chooMan("#2f5490", "#ffffff")),
  "jimmy-choo-man-ice-edt": known(() => chooMan("#bcd9e6", "#3d5a70")),
  "jimmy-choo-man-intense-edt": known(() => chooMan("#5a4a40", "#f3e2c8")),

  // ---- John Varvatos ----
  "john-varvatos-john-varvatos-edt": guess("The leather-wrapped flask is known; how far the leather reaches is from memory.", () => hipFlask("#6b442c", paint("#5a5048"), hide("#4a2f22", "#c39a6c"))),
  "john-varvatos-vintage-edt": guess("The leather-wrapped flask is known; how far the leather reaches is from memory.", () => hipFlask("#8a5c38", paint("#6a5a4c"), hide("#7a4a2a", "#e0b888"))),
  "john-varvatos-artisan-edt": known(() => hipFlask("#ecd6a4", paint("#7a5a3c"), wicker("#c4935a"))),
  "john-varvatos-dark-rebel-edt": guess("The black leather flask is known; the zip is from memory.", () => hipFlask("#3a2a28", paint("#4a4648"), hide("#1f1a1e", "#7d7680") + rect(-5, -132, 10, 132, "#7d7680") + steps(13).map((i) => rect(-4 + (i % 2) * 4, -130 + i * 10, 4, 6, "#e4e6ec")).join(""))),

  // ---- Juicy Couture ----
  "juicy-couture-juicy-couture-edp": guess("The square crest bottle is known; the ribbon color is from memory.", () => juicy("#fdf3dc", "#f3d596", GOLD, paint("#5b3524"))),
  "juicy-couture-viva-la-juicy-edp": known(() => juicy("#fdeedd", "#f5c795", paint("#ee4f94"), paint("#ee4f94"))),
  "juicy-couture-viva-la-juicy-gold-couture-edp": guess("The square crest bottle is known; the ribbon color is from memory.", () => juicy("#f4d488", "#dba23a", GOLD, GOLD)),
  "juicy-couture-viva-la-juicy-noir-edp": guess("The square crest bottle is known; the ribbon color is from memory.", () => juicy("#4a2c3c", "#2b1a24", BLACK, paint("#ee4f94"))),
  "juicy-couture-viva-la-juicy-la-fleur-edt": guess("The shared crest bottle is known; the flowers are from memory.", () => juicy("#fdeaf0", "#f7c3d3", paint("#f58ab4"), paint("#f58ab4"), [[-52, -118, 15], [50, -112, 17], [-56, -18, 16], [54, -22, 14]].map(([x, y, r]) => blossom(x, y, r, "#ffffff", "#f4d06a")).join(""))),

  // ---- Kenzo ----
  "kenzo-kenzo-amour-edp": known(() => ({
    body: "M-34 0C-52 -70 -26 -130 -20 -190C-16 -236 14 -262 48 -246C26 -228 20 -200 20 -168C22 -110 54 -70 36 0Z", half: 44, top: -250, glass: "#f08f8c",
    front: shape("M-60 -262H60V-176Q0 -150 -60 -186Z", "#fff6f0") + line("M-60 -186Q0 -150 60 -176", "#c8605f", 3) + shape("M48 -246C26 -228 20 -200 20 -168C22 -110 54 -70 36 0H12C30 -70 0 -110 2 -168C4 -210 20 -240 48 -246Z", "#b8494e", 0.35) + line("M-22 -20C-34 -70 -16 -120 -10 -160", "#ffd0cb", 5) + shape(circle(10, -230, 3), INK), shine: false,
  })),
  "kenzo-kenzo-homme-edt": guess("The curved blue bamboo stalk is known; the leaf relief is from memory.", () => ({
    body: "M-38 0C-28 -84 -46 -170 -30 -246Q2 -260 32 -244C18 -170 40 -84 42 0Z", half: 42, top: -250, glass: "#2f66a4",
    front: shape("M32 -244C18 -170 40 -84 42 0H16C16 -84 -6 -170 10 -254Z", "#163a6c", 0.75) + line("M-24 -236C-38 -170 -22 -84 -29 -8", "#8fbbe6", 5) + [-186, -122, -60].map((y) => line(`M-44 ${y}Q0 ${y + 10} 44 ${y - 2}`, "#123058", 3.5) + line(`M-44 ${y + 4}Q0 ${y + 14} 44 ${y + 2}`, "#8fbbe6", 2)).join("") + leaf(-4, -76, 40, 24, "#6fa3d8", "#163a6c") + leaf(-2, -78, 32, -28, "#4f86c2", "#163a6c"), shine: false,
  })),
  "kenzo-leau-par-kenzo-edt": known(() => kenzoWater("#d3ebe6", "#b9d8d2")),
  "kenzo-leau-par-kenzo-pour-homme-edt": known(() => kenzoWater("#7ab2d0", "#5a94b8")),
  // An amber globe with a golden elephant on the lid.
  "kenzo-kenzo-jungle-lelephant-edp": known(() => {
    const { body, top, half } = globe(78, 26, 40);
    return {
      body, half, top, glass: "#eab048", opacity: 0.97,
      behind: solid(box(30, top - 12, top + 8, 3), GOLD, 30),
      front: sides((s) => [14, 38, 62].map((x) => line(`M${s * x * 0.4} ${top}Q${s * x * 1.9} -72 ${s * x * 0.6} 0`, s < 0 ? "#ffe3a0" : "#a5651a", 3)).join("")) + print(-74, [22, 14], "#6b3b1c", 5, 6),
      over: place(rect(-28, -26, 12, 26, GOLD.shade) + rect(4, -26, 12, 26, GOLD.shade) + rect(-36, -28, 13, 28, GOLD.base) + rect(12, -28, 13, 28, GOLD.base) + shape(oval(-8, -40, 32, 23), GOLD.base) + shape(circle(28, -52, 18), GOLD.base) + line("M40 -46Q58 -44 56 -62Q55 -74 64 -78", GOLD.base, 9) + shape(oval(17, -50, 11, 15), GOLD.shade) + line("M36 -38Q46 -32 54 -38", PAPER, 4) + shape(circle(34, -57, 2.5), INK) + line("M-28 -54Q-16 -62 -2 -60", GOLD.lit, 4) + line("M-39 -44Q-48 -36 -45 -24", GOLD.shade, 3.5), 0, top - 10),
      shine: false,
    };
  }),
  "kenzo-kenzo-world-edp": known(() => ({
    body: curved([[34, -196], [72, -176], [96, -126], [96, -78], [74, -26], [38, 0]]), half: 96, top: -196, glass: "#1f1c22",
    front: shape("M-84 -98Q-40 -164 0 -164Q40 -164 84 -98Q40 -36 0 -36Q-40 -36 -84 -98Z", GOLD.shade) + shape("M-78 -99Q-38 -157 0 -157Q38 -157 78 -99Q38 -43 0 -43Q-38 -43 -78 -99Z", "#f6d3c8") + shape(circle(0, -100, 42), GOLD.shade) + shape(circle(-2, -102, 40), GOLD.base) + steps(18).map((i) => place(line("M0 -20V-36", GOLD.lit, 2.5), -2, -102, i * 20)).join("") + shape(circle(-2, -102, 17), INK) + shape(circle(-9, -110, 5.5), "#ffffff")
      + sides((s) => [[20, -168, 22, -182], [44, -156, 52, -168], [64, -136, 76, -146]].map(([x, y, a, b]) => line(`M${s * x} ${y}L${s * a} ${b}`, "#6a5f70", 4)).join("")),
    shine: false,
  })),

  // ---- Lacoste ----
  "lacoste-l1212-blanc-edt": known(() => polo("#fbfbf8", "#d3d8d8")),
  "lacoste-l1212-noir-edt": known(() => polo("#1f1e23", "#4a4852")),

  // ---- Lancôme ----
  "lancome-hypnose-edp": known(() => twisted(curved([[40, -200], [46, -176], [38, -120], [36, -96], [48, -40], [56, 0]]), 56, -200, "#b79ad6", solid(box(22, -212, -196, 1), STEEL, 22) + solid(polygon([[-32, -236, 4], [30, -246, 4], [36, -208, 2], [-36, -208, 2]]), STEEL, 34))),
  "lancome-hypnose-homme-edt": guess("The twisted blue glass is known; the cap is from memory.", () => twisted(mirrored([[40, -196, 4], [48, 0, 5]]), 48, -196, "#4c74aa", solid(box(22, -210, -192, 1), STEEL, 22) + solid(box(38, -246, -206, 4, 1), STEEL, 38))),
  "lancome-idole-edp": guess("The very thin rose-gold rimmed slab is known; the cap is from memory.", () => ({
    body: box(62, -208, 0, 18), half: 62, top: -208, inner: box(50, -196, -12, 10), glass: "#e8ad97", opacity: 1, liquid: "#f9d5c8", fill: -178,
    behind: solid(box(26, -238, -204, 5, 1), ROSE_GOLD, 26), front: line(box(50, -196, -12, 10), ROSE_GOLD.shade, 2) + shape("M-50 -110L20 -196H46L-50 -72Z", "#ffffff", 0.4) + print(-104, [28], "#a35c48", 6) + print(-90, [16], "#a35c48", 3.5), shine: "M-56 -176V-100",
  })),
  "lancome-la-nuit-tresor-edp": known(() => nightTresor("#8a6a9c", "#4a2450", BLACK)),
  "lancome-tresor-midnight-rose-edp": known(() => nightTresor("#e2c2e6", "#a85cae", paint("#4a2560"))),
  "lancome-la-vie-est-belle-intensement-edp": known(() => smiling("#fadcd8", "#dd5f5c", paint("#b04a50"))),
  "lancome-la-vie-est-belle-leclat-edp": known(() => smiling("#fdf0e6", "#f7c7a4", paint("#e9c9b8"))),

  // ---- Loewe ----
  "loewe-001-woman-edp": known(() => loewe("#faf3ea", "#f6d6c2", INK)),
  "loewe-001-man-edp": known(() => loewe("#f6f1e6", "#eddcaa", INK)),
  "loewe-solo-loewe-edt": guess("The wooden cap and plain block are the current house bottle; the glass tint is from memory.", () => loewe("#edcfa8", "#c47a36", INK)),
  "loewe-loewe-7-edt": guess("The wooden cap and plain block are the current house bottle; the dark glass is from memory.", () => loewe("#55505a", "#2b2620", "#f3ead8", 1)),
};
