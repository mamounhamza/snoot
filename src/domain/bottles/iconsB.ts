import { adamTorso, crownedScandal, curved, designerB, eveTorso, facet, pair, sailorTorso, scandal, sides, smile } from "./designerB";
import { designerC, lantern, terre } from "./designerC";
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

/** The King's block: tall clear walls, a small printed crown and a jeweled crown for a cap. `crown` is its metal. */
const crowned = (glass: string, juice: string, ink: string, crown: Material, gem: string, half = 58, top = -186): Portrait => ({
  body: box(half, top, 0, 5), half, top, inner: mirrored([[half - 8, top + 9, 3], [half - 10, -20, 9]]), glass, opacity: 0.95, liquid: juice, fill: top + 18,
  behind: place(solid(box(19, -14, 4, 1), crown, 19) + shape("M-30 -44Q-26 -66 0 -68Q26 -66 30 -44Z", gem) + solid("M-31 -12L-36 -56L-24 -44L-17 -62L-8 -46L0 -66L8 -46L17 -62L24 -44L36 -56L31 -12Z", crown, 34)
    + [[-35, -58], [-17, -63], [0, -67], [17, -63], [35, -58]].map(([x, y]) => shape(circle(x, y, 4), x < 0 ? crown.lit : crown.base)).join("") + rect(-32, -19, 64, 7, crown.shade) + [-20, 0, 20].map((x) => shape(oval(x, -31, 4.5, 6), gem)).join(""), 0, top),
  front: shape("M-14 -112L-17 -126L-8 -120L0 -130L8 -120L17 -126L14 -112Z", ink) + rect(-13, -105, 26, 26, ink) + print(-68, [34], ink, 5) + rect(-half, -14, 2 * half, 3, "#ffffff", 0.6),
});

/** A wide block with a rounded bowl of juice, a gold neck and a long flat gold bar for a cap. */
const theOne = (glass: string, juice: string, ink: string, cap: Material = GOLD): Portrait => ({
  body: box(90, -138, 0, 9, 6), half: 90, top: -138, inner: mirrored([[79, -128, 6], [76, -80, 30], [50, -44, 20]]), glass, opacity: 0.94, liquid: juice, fill: -114,
  behind: solid(box(33, -172, -134, 2), GOLD, 33) + rect(-33, -146, 66, 3, GOLD.shade) + solid(box(78, -204, -170, 3), cap, 78),
  front: shape("M76 -114V-80Q70 -50 50 -44H20Z", mix(juice, INK, 0.3), 0.3) + rect(-90, -6, 180, 3, "#ffffff", 0.8) + print(-32, [66], ink, 8) + print(-18, [18], ink, 3.5, 5, 48),
  shine: "M-68 -108V-82",
});

/** Glass wrung around its own axis, so that one wide facet sweeps from shoulder to foot. */
const twisted = (body: string, half: number, top: number, juice: string, cap: string): Portrait => ({
  body, half, top, glass: juice, opacity: 0.97, behind: cap,
  front: shape(`M${-half} ${top}C${half * 0.1} ${top * 0.8} ${-half * 0.5} ${top * 0.3} ${half * 0.5} 0H${-half}Z`, mix(juice, "#ffffff", 0.45))
    + shape(`M${half} ${top}C${half * 0.1} ${top * 0.75} ${half * 1.1} ${top * 0.4} ${half * 0.5} 0H${half + 2}Z`, mix(juice, INK, 0.28))
    + line(`M${-half * 0.4} ${top}C${half * 0.6} ${top * 0.8} ${-half * 0.1} ${top * 0.3} ${half * 0.5} 0`, "#ffffff", 2.5, 0.8) + rect(-half, -9, 2 * half, 9, "#ffffff", 0.5),
  shine: false,
});

/** A round-cornered slab in two halves: glass above, polished metal below, with a ring where they meet. */
const guilty = (upper: string, metal: Material, cap: Material, ink: string): Portrait => ({
  body: mirrored([[62, -196, 14], [66, -100, 40], [62, 0, 14]]), half: 65, top: -196, glass: upper, opacity: 0.97,
  behind: solid(box(18, -216, -192, 1), cap, 18) + solid(box(25, -250, -212, 3, 1), cap, 25),
  front: rect(-70, -184, 140, 3, mix(upper, INK, 0.25), 0.7) + rect(-70, -130, 140, 130, metal.base) + facet([[-70, -130], [-26, -130], [-60, 0], [-70, 0]], metal.lit, 0.6) + rect(42, -130, 28, 130, metal.shade, 0.55) + rect(-70, -132, 140, 3, metal.lit)
    + shape(oval(0, -106, 31, 24), metal.base) + line(oval(0, -106, 30, 23), metal.shade, 6) + line(oval(-1, -107, 30, 23), metal.lit, 2.5) + shape(oval(0, -106, 17, 11), metal.shade, 0.5) + print(-70, [36], ink, 5) + print(-26, [26, 20], ink, 3, 4),
  shine: "M-51 -174V-142",
});

/** A small flower as one shape and a heart, for busy patterns. */
const bloom = (x: number, y: number, r: number, petal: string) =>
  shape(steps(5).map((i) => circle(x + r * 0.55 * Math.sin(i * 1.257), y - r * 0.55 * Math.cos(i * 1.257), r * 0.42)).join(""), petal) + shape(circle(x, y, r * 0.28), GOLD.base);

/** A lacquered bottle with sloping shoulders, a gold cylinder for a cap and an arched label full of flowers. */
const flora = (color: string): Portrait => ({
  body: mirrored([[20, -190, 2], [52, -164, 7], [52, 0, 6]]), half: 52, top: -190, glass: color,
  behind: solid(box(20, -262, -188, 3, 1), GOLD, 20) + rect(-20, -194, 40, 3, GOLD.shade),
  front: shape("M52 -170V0H42V-180Z", mix(color, INK, 0.3), 0.6) + shape("M-38 -8V-148Q-34 -174 0 -176Q34 -174 38 -148V-8Z", INK) + shape("M-34 -12V-147Q-30 -170 0 -172Q30 -170 34 -147V-12Z", "#fbf1dc")
    + line("M0 -14Q-6 -60 0 -100M-16 -14Q-26 -50 -18 -92M16 -14Q26 -50 18 -92", "#4f8f5c", 2.5) + [[-22, -40, -50], [22, -40, 50], [-10, -62, -30], [11, -62, 30], [-8, -26, -40], [9, -26, 40]].map(([x, y, turn]) => leaf(x, y, 16, turn, "#4f8f5c", "#2f6b3a")).join("")
    + [[0, -104, 12, "#d8405e"], [-20, -92, 11, "#e4607a"], [20, -92, 11, "#d8405e"], [-23, -60, 10, "#d8405e"], [23, -62, 10, "#e4607a"], [0, -76, 9, "#e4607a"], [-14, -24, 9, "#e8a33c"], [14, -24, 9, "#e8a33c"], [-22, -152, 9, "#f0c04a"], [22, -152, 9, "#6f8fd0"], [0, -162, 8, "#e8a33c"]].map(([x, y, r, petal]) => bloom(x as number, y as number, r as number, petal as string)).join("")
    + print(-142, [20, 14], INK, 6, 5),
  shine: "M-46 -150V-90",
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

/** The garden lantern in the tint of its own garden. */
const garden = (tint: string, juice: string) => known(() => lantern(tint, juice));

/** A flat rectangular column whose cap is as wide as the glass. */
const isseyMan = (glass: string, juice: string, cap: Material, ink = "#5b5f72"): Portrait => ({
  body: box(52, -166, 0, 3, 5), half: 52, top: -166, inner: box(45, -160, -14, 4), glass, opacity: 0.95, liquid: juice, fill: -154,
  behind: solid(box(51, -260, -168, 2, 1), cap, 51) + rect(-49, -169, 98, 4, mix(juice, INK, 0.3)),
  front: rect(-60, -11, 120, 3, "#ffffff", 0.8) + print(-126, [28, 24], ink, 4, 5) + print(-28, [24], ink, 3),
  shine: "M-40 -146V-86",
});

/** Adam: the bare torso wearing one vine leaf. */
const adam = (juice: string, foliage: Material, ring = false) => adamTorso(juice, [-64, 64, -32, 32, 0].map((turn) => leaf(0, -22, turn ? 34 : 42, turn, turn > 0 ? foliage.shade : foliage.base, foliage.lit)).join("") + leaf(0, -24, 18, 180, foliage.base, foliage.lit), ring);

/** Eve: thick waisted glass with a collar of golden roses. */
const eve = (glass: string, juice: string) => eveTorso(glass, juice, GOLD, [[-34, -190, 9], [34, -190, 9], [-22, -198, 9], [22, -198, 9], [-25, -180, 10], [25, -180, 10], [-9, -186, 11], [11, -186, 10], [0, -172, 11]].map(([x, y, r], i) => shape(circle(x, y, r), i % 2 ? GOLD.base : "#c08a2a") + line(`M${x - r * 0.5} ${y}a${n(r * 0.5)} ${n(r * 0.5)} 0 1 1 ${n(r * 0.6)} ${n(r * 0.45)}`, i % 2 ? GOLD.lit : GOLD.base, 2.2)).join(""));

/** A glass orb dimpled all over, on a metal collar with a square black cap. */
const choo = (juice: string, lit: string, cap: Material, collar: Material): Portrait => {
  const { body, top, half } = globe(82, 30, 36);
  const dimple = [[-112, 5, 27], [-82, 5, 30], [-54, 5, 28]].flatMap(([y, many, gap], row) => steps(many).map((i) => [(i - (many - 1) / 2) * gap, y, row] as const));
  return {
    body, half, top, glass: juice, opacity: 0.96,
    behind: solid(mirrored([[14, top - 18, 2], [36, top + 8, 3]]), collar, 30) + solid(box(29, top - 72, top - 14, 3), collar, 29) + shape(box(24, top - 68, top - 19, 2), cap.base) + facet([[-24, top - 68], [8, top - 68], [-24, top - 34]], cap.lit, 0.6),
    front: sides((s) => [10, 30, 50].map((x) => line(`M${s * x * 0.6} ${top}Q${s * x * 1.1} ${top + 16} ${s * x * 1.15} -128`, s < 0 ? lit : mix(juice, INK, 0.35), 4, 0.8) + line(`M${s * x * 1.15} -36L${s * x * 0.6} 0`, s < 0 ? lit : mix(juice, INK, 0.35), 4, 0.8)).join(""))
      + dimple.map(([x, y]) => shape(oval(x, y, 11.5, 12), mix(juice, INK, 0.28), 0.7) + shape(oval(x - 1.5, y - 2, 9.5, 9.5), x > 40 ? juice : lit)).join(""),
    shine: false,
  };
};

/** A bell-shaped flask with a waisted neck, a gold ball for a stopper and a gold charm on the front. */
const wantChoo = (glass: string, juice: string, foot: string): Portrait => ({
  body: mirrored([[24, -186, 3], [21, -168, 12], [30, -146, 24], [66, -92, 34], [68, -14, 5], [64, 0, 6]]), half: 67, top: -186, glass, opacity: 0.95, inner: mirrored([[17, -160, 8], [24, -138, 22], [55, -88, 30], [56, -20, 8]]), liquid: juice, fill: -148,
  behind: solid(box(26, -208, -184, 3), GOLD, 26) + rect(-26, -199, 52, 3, GOLD.shade) + shape(circle(0, -236, 29), GOLD.base) + shape("M10 -263A29 29 0 0 1 10 -209Q26 -236 10 -263Z", GOLD.shade) + line("M-19 -230Q-19 -250 -6 -256", GOLD.lit, 5),
  front: rect(-70, -44, 140, 44, foot, 0.45) + rect(-70, -20, 140, 20, foot, 0.6) + line(circle(0, -72, 22), GOLD.shade, 8) + line(circle(-1, -73, 22), GOLD.base, 4.5) + shape(polygon([[0, -84, 1], [8, -72, 1], [0, -60, 1], [-8, -72, 1]]), GOLD.base),
  shine: "M-45 -92V-60",
});

/** A clear-walled slab under a steel shoulder plate, with a steel neck and a crocodile-skin cap. */
const chooMan = (upper: string, lower: string, ink: string, cap: Material = BLACK, plate: Material = STEEL): Portrait => ({
  body: box(68, -184, 0, 3, 5), half: 68, top: -184, glass: mix(lower, "#ffffff", 0.35), inner: mirrored([[60, -178, 2], [57, -22, 9]]), opacity: 0.95, liquid: lower, fill: -178,
  behind: solid(mirrored([[24, -204, 1], [27, -192, 4], [66, -186, 1], [66, -180, 1]]), plate, 50) + solid(box(23, -258, -202, 4, 1), cap, 23) + clipped(box(23, -258, -204, 4, 1), scales(23, -258, -204, 11, cap.lit)),
  front: rect(-68, -184, 136, 8, plate.shade) + rect(-60, -176, 120, 74, upper, 0.55) + rect(-60, -176, 120, 44, upper, 0.75) + print(-88, [40], ink, 7) + print(-73, [18], ink, 4) + rect(-68, -14, 136, 3, "#ffffff", 0.6),
  shine: "M-49 -160V-98",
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

/** An upturned black diamond: a dark crown, a glowing point, a cut black cap and a rose tied at the neck. */
const nightTresor = (glass: string, juice: string, flower: Material): Portrait => ({
  body: mirrored([[30, -158, 3], [98, -128, 5], [92, -108, 4], [12, 0, 7]]), half: 97, top: -158, glass,
  behind: facet([[-42, -240], [42, -240], [56, -228], [54, -208], [38, -196], [-38, -196], [-54, -208], [-56, -228]], "#4a4552") + facet([[-42, -240], [42, -240], [30, -226], [-30, -226]], "#a59cad") + pair([[42, -240], [56, -228], [54, -208], [30, -212], [30, -226]], "#837a8c", "#211a26") + solid(box(23, -198, -154, 3), BLACK, 23),
  front: facet([[-30, -160], [30, -160], [44, -124], [-44, -124]], mix(juice, "#ffffff", 0.25), 0.7) + pair([[30, -160], [100, -128], [44, -124]], mix(glass, "#ffffff", 0.4), mix(glass, INK, 0.3)) + rect(-100, -126, 200, 18, mix(glass, INK, 0.45)) + rect(-100, -126, 200, 3, mix(glass, "#ffffff", 0.4))
    + facet([[-40, -108], [40, -108], [0, 2]], juice) + pair([[40, -108], [94, -108], [8, 2], [0, 2]], mix(juice, glass, 0.3), mix(juice, INK, 0.5)) + facet([[-30, -108], [-6, -108], [0, -10]], "#ffffff", 0.25),
  over: rect(-24, -176, 48, 7, flower.base) + rose(16, -168, 14, flower), shine: false,
});

const SCROLLS = designerB["guerlain-mitsouko-edp"];
/** The men's Light Blue: frosted glass with round shoulders, a steel collar and a tinted cap. */
const lightBlueMan = (glass: string, juice: string, cap: string, ink: string): Portrait => ({
  body: mirrored([[34, -178, 3], [70, -164, 34], [70, 0, 9]]), half: 70, top: -178, inner: mirrored([[62, -156, 28], [62, -12, 6]]), glass, opacity: 0.97, liquid: juice, fill: -150,
  behind: solid(box(34, -218, -174, 1), STEEL, 34) + solid(box(38, -222, -213, 3), STEEL, 38) + solid(mirrored([[30, -258, 8], [36, -248, 3], [34, -220, 1]]), paint(cap), 35) + rect(-30, -256, 60, 5, mix(cap, "#ffffff", 0.6)),
  front: print(-104, [44], "#4a5a6c", 6) + print(-91, [24], ink, 5) + print(-36, [28, 22], ink, 2.5, 5),
  shine: "M-52 -130V-74",
});
/** A square block with bevelled edges and a wide engraved black cap. */
const ideal = (juice: string): Portrait => ({
  body: mirrored([[62, -170, 6], [74, -156, 4], [74, 0, 5]]), half: 74, top: -170, inner: mirrored([[52, -148, 2], [52, -24, 2]]), glass: "#f3ece4", opacity: 0.95, liquid: juice, fill: -138,
  behind: solid(box(20, -186, -166, 1), STEEL, 20) + solid(box(37, -240, -182, 3, 2), BLACK, 37) + clipped(box(37, -240, -190, 3, 0), steps(9).map((i) => line(`M${-72 + i * 18} -190l50 -50M${72 - i * 18} -190l-50 -50`, "#6a5f70", 1.8, 0.75)).join("")) + rect(-37, -190, 74, 3, "#8a8294"),
  front: pair([[76, -160], [52, -148], [52, -24], [76, 0]], "#ffffff", mix(juice, INK, 0.4), 0.8) + facet([[-52, -148], [52, -148], [64, -172], [-64, -172]], "#ffffff", 0.75) + facet([[-52, -24], [52, -24], [76, 0], [-76, 0]], mix(juice, INK, 0.2), 0.8) + line("M-52 -148H52V-24H-52Z", mix(juice, INK, 0.5), 1.8) + print(-92, [30, 20], "#f3ead0", 6, 6),
  shine: "M-43 -138V-120",
});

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
  "dolce-and-gabbana-devotion-edp": guess("The gold sacred heart is known; the block and ribbed cap follow the men's Devotion.", () => ({
    body: box(62, -182, 0, 5), half: 62, top: -182, inner: box(53, -172, -20, 6), glass: "#fbf0d8", opacity: 0.94, liquid: "#efbf62", fill: -154,
    behind: solid(box(12, -198, -178, 1), GOLD, 12) + solid(box(27, -258, -194, 3, 2), GOLD, 27) + ribs(27, -256, -196, 11, GOLD.shade, 0.6),
    front: rect(-62, -14, 124, 4, "#ffffff", 0.8) + steps(16).map((i) => place(facet([[-4, -30], [4, -30], [0, i % 2 ? -44 : -52]], i % 2 ? GOLD.shade : GOLD.base), 0, -88, i * 22.5)).join("")
      + shape("M0 -52C-44 -78 -42 -120 -18 -120Q-4 -120 0 -106Q4 -120 18 -120C42 -120 44 -78 0 -52Z", GOLD.shade) + shape("M0 -57C-38 -80 -37 -116 -18 -116Q-5 -116 0 -101Q5 -116 18 -116C37 -116 38 -80 0 -57Z", GOLD.base) + line("M-27 -100Q-26 -110 -17 -110", GOLD.lit, 4) + line("M-14 -84Q0 -72 14 -84M0 -98V-70", GOLD.shade, 2.5),
  })),
  "dolce-and-gabbana-dolce-edp": guess("The white flower and black bow are known; the outline follows Dolce Shine.", () => ({
    body: mirrored([[24, -186, 6], [64, -172, 34], [70, -80, 60], [58, 0, 16]]), half: 69, top: -186, inner: mirrored([[20, -174, 5], [54, -160, 28], [59, -80, 50], [50, -14, 12]]), glass: "#fbf7ee", opacity: 0.97, liquid: "#f6ead0", fill: -142,
    behind: solid(box(18, -202, -182, 2), IVORY, 18) + steps(6).map((i) => place(shape(oval(0, -20, 12, 21), i % 2 ? "#ffffff" : "#e4dccf") + line("M0 -7V-30", "#cfc4b4", 1.6), 0, -224, i * 60 + 30)).join("") + shape(circle(0, -224, 7), "#f0cf6a"),
    front: print(-104, [36, 22], INK, 6, 6), over: rect(-23, -194, 46, 10, BLACK.base) + bow(-189, 36, BLACK, 0.9),
  })),
  "dolce-and-gabbana-k-edt": known(() => crowned("#eaf1f8", "#a9c9e8", INK, paint("#a5763a"), "#26417e")),
  "dolce-and-gabbana-k-edp": known(() => crowned("#5f8fc4", "#1f5a9c", INK, STEEL, "#26417e")),
  "dolce-and-gabbana-q-edp": guess("The crown and rosy juice are known; the proportions are from memory.", () => crowned("#fbdfe2", "#ea7c8c", "#8a1f3a", GOLD, "#c0203c", 66, -160)),
  // Frosted lavender-blue glass, a wine-red neck and a small clear blue cap.
  "dolce-and-gabbana-light-blue-eau-intense-edp": known(() => ({
    body: box(56, -196, 0, 4), half: 56, top: -196, glass: "#c3cdf4", inner: box(47, -184, -18, 3), liquid: "#aebcf0", opacity: 0.97, fill: -184,
    behind: solid(box(31, -217, -194, 1), paint("#8e4660"), 31) + solid(box(32, -248, -216, 4, 1), paint("#a9cdec"), 32) + solid(box(9, -244, -217, 2), STEEL, 9),
    front: print(-160, [34], "#43528e", 5) + print(-148, [20], "#43528e", 4) + print(-32, [20], "#43528e", 3), shine: "M-38 -170V-104",
  })),
  "dolce-and-gabbana-light-blue-pour-homme-edt": known(() => lightBlueMan("#eaf0ee", "#f3f5e6", "#6a7cc0", "#5b7fa8")),
  "dolce-and-gabbana-light-blue-eau-intense-pour-homme-edp": known(() => lightBlueMan("#b3c1ec", "#9db0e8", "#7fb0d8", "#2c3f7a")),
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
  // A slim twisted column, hot pink fading to clear, with a clear cap on a white collar.
  "givenchy-very-irresistible-edt": known(() => ({
    ...twisted(mirrored([[27, -204, 2], [42, 0, 5]]), 42, -204, "#ee5a94", solid(box(26, -214, -202, 2), paint("#e6e8ee"), 26) + shape(box(21, -264, -212, 2), CRYSTAL.base, 0.75) + line(box(21, -264, -212, 2), CRYSTAL.shade, 2) + solid(box(9, -246, -213, 2), STEEL, 9)),
    over: "",
  })),
  "givenchy-linterdit-rouge-edp": known(() => recolor(designerC["givenchy-linterdit-edp"], { "#faf3f3": "#e9707a", "#f7c9c6": "#c01f30", "#1d1226": "#ffffff" })),
  // A clear square column with a waisted amber column inside it, under a gold cap with two curled horns.
  "givenchy-organza-edp": known(() => ({
    body: box(46, -204, 0, 4), half: 46, top: -204, glass: "#f7e6bf", opacity: 0.96,
    behind: solid(box(27, -216, -200, 2), GOLD, 27) + shape("M-28 -214Q-32 -248 0 -250Q32 -248 28 -214Z", GOLD.base) + shape("M10 -249Q32 -244 28 -214H14Q22 -234 10 -249Z", GOLD.shade) + line("M-16 -224Q-16 -240 -4 -243", GOLD.lit, 4)
      + line("M-20 -238Q-44 -258 -54 -240Q-56 -222 -42 -222Q-32 -226 -38 -236Q-44 -238 -45 -232", GOLD.shade, 6) + line("M22 -238Q38 -256 42 -240Q42 -226 32 -226", GOLD.shade, 5),
    front: shape("M-34 -192H34Q36 -160 20 -122Q12 -96 24 -64Q34 -36 34 -14H-34Q-34 -36 -24 -64Q-12 -96 -20 -122Q-36 -160 -34 -192Z", "#eda22e") + shape("M34 -192Q36 -160 20 -122Q12 -96 24 -64Q34 -36 34 -14H12Q14 -50 2 -96Q18 -150 16 -192Z", "#b5701a", 0.6) + line("M-22 -190Q-22 -150 -8 -112Q-6 -70 -20 -16", "#ffdf9a", 3.5) + rect(36, -204, 10, 204, "#d9b87a", 0.7),
    shine: "M-41 -180V-100",
  })),

  // ---- Gucci ----
  "gucci-guilty-edt": known(() => guilty("#fbeee8", paint("#f0c49a"), paint("#d9b49c"), "#8a5a3c")),
  "gucci-guilty-pour-homme-edt": known(() => guilty("#ece4ec", paint("#8d8b7a"), STEEL, INK)),
  "gucci-guilty-pour-homme-edp": known(() => guilty("#1b1a1e", { base: "#1f1e23", lit: "#4d4a55", shade: "#0f0e12" }, BLACK, "#c3c8d6")),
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
  "gucci-flora-gorgeous-gardenia-edp": known(() => flora("#ee93b0")),
  "gucci-flora-gorgeous-jasmine-edp": known(() => flora("#74bfa4")),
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
  "hermes-un-jardin-en-mediterranee-edt": { ...garden("#3f93b0", "#eef0d6"), sure: false, note: "The lantern and cap were checked on other Jardin bottles; the blue is from memory." },
  "hermes-un-jardin-apres-la-mousson-edt": { ...garden("#3d9a86", "#e6eedd"), sure: false, note: "The lantern and cap were checked on other Jardin bottles; the green is from memory." },
  "hermes-un-jardin-sur-le-toit-edt": garden("#3fae2c", "#ece8c8"),
  "hermes-le-jardin-de-monsieur-li-edt": garden("#c4a81c", "#ece6b8"),
  "hermes-terre-dhermes-parfum": known(() => terre("#e3c832")),
  "hermes-terre-dhermes-eau-intense-vetiver-edp": known(() => terre("#dfe08c")),
  // A square lantern jar with a round label, wearing a black bowler hat and a silk ribbon.
  "hermes-twilly-dhermes-edp": known(() => ({
    body: mirrored([[34, -158, 3], [36, -148, 5], [72, -140, 18], [72, 0, 7]]), half: 72, top: -158, glass: "#f8e0d6", inner: mirrored([[64, -132, 13], [64, -20, 5]]), opacity: 0.95, liquid: "#efa891", fill: -128,
    behind: solid(box(34, -178, -152, 1), paint("#c2407c"), 34) + solid("M-50 -188Q-54 -252 0 -254Q54 -252 50 -188Z", BLACK, 50) + solid(box(67, -194, -180, 7), BLACK, 67) + line("M-34 -212Q-30 -238 -10 -243", BLACK.lit, 5),
    front: shape(circle(0, -76, 46), "#ffffff", 0.35) + line(circle(0, -76, 40), "#ffffff", 2.5, 0.8) + shape(circle(0, -76, 32), PAPER) + line(circle(0, -76, 29), INK, 1.5) + print(-86, [17, 21], INK, 7, 6) + rect(-72, -13, 144, 4, "#ffffff", 0.8),
    over: [[-34, "#3b74c4"], [-22, "#f0642f"], [-10, "#c2407c"], [4, "#e8b83c"], [18, "#3b74c4"]].map(([x, c]) => facet([[x as number, -178], [x as number + 9, -178], [x as number + 14, -156], [x as number + 5, -156]], c as string)).join("") + line("M30 -166Q60 -196 78 -186Q80 -172 32 -164", "#f0642f", 6) + line("M30 -166Q60 -190 72 -184", "#e8b83c", 2) + line("M32 -164Q62 -152 74 -118", "#3b74c4", 6) + line("M32 -162Q70 -146 94 -112", "#c2407c", 6) + shape(circle(31, -165, 6), "#e8b83c"),
    shine: "M-54 -114V-66",
  })),

  // ---- Issey Miyake ----
  "issey-miyake-leau-dissey-pour-homme-edt": known(() => isseyMan("#f2f4ea", "#eceebc", { base: "#a9adaf", lit: "#e2e5e6", shade: "#6d7276" })),
  "issey-miyake-leau-dissey-pour-homme-intense-edt": known(() => isseyMan("#ece4da", "#f3e6d0", BLACK, INK)),
  "issey-miyake-nuit-dissey-edt": known(() => ({
    body: box(52, -160, 0, 2, 5), half: 52, top: -160, glass: "#20242f", behind: solid(box(51, -260, -162, 2, 1), BLACK, 51),
    front: rect(-60, -160, 120, 64, "#5a6680", 0.45) + rect(-60, -160, 120, 30, "#5a6680", 0.4) + rect(-52, -160, 104, 3, "#8a94aa") + print(-112, [38], "#e6e8ef", 6) + print(-24, [22], "#8a94aa", 3), shine: "M-41 -148V-116",
  })),
  "issey-miyake-a-drop-dissey-edp": guess("The drop shape and milky tint are known; how the cap sits in the tip is from memory.", () => ({
    body: "M-26 0C-62 -6 -84 -40 -84 -80C-84 -138 -26 -168 -12 -212H12C26 -168 84 -138 84 -80C84 -40 62 -6 26 0Z", half: 84, top: -212, inner: "M-22 -14C-52 -18 -70 -48 -70 -80C-70 -126 -20 -156 -8 -196H8C20 -156 70 -126 70 -80C70 -48 52 -18 22 -14Z", glass: "#fbf3ee", opacity: 0.95, liquid: "#f3d6c6", fill: -128,
    behind: solid("M-12 -210Q-6 -236 0 -258Q6 -236 12 -210Z", paint("#e6ddd8"), 11), front: shape("M84 -110V0H20Q70 -30 62 -116Z", "#d9b3a2", 0.4) + print(-70, [22, 14], "#9a7768", 3.5, 5), shine: "M-62 -98Q-66 -76 -58 -56",
  })),

  // ---- Jean Paul Gaultier ----
  "jean-paul-gaultier-le-male-le-parfum-edp": known(() => sailorTorso("#211f25", "#4d4a54", "#131116", GOLD)),
  "jean-paul-gaultier-le-male-elixir-parfum": known(() => sailorTorso("#c08a48", "#2b1c12", "#a06c30", GOLD, true)),
  "jean-paul-gaultier-ultra-male-edt": known(() => sailorTorso("#1c2b44", "#4a7fae", "#1c3f86", paint("#c9c2a8"))),
  "jean-paul-gaultier-le-beau-edt": known(() => adam("#2c8f98", GOLD)),
  "jean-paul-gaultier-le-beau-le-parfum-edp": guess("The dark torso and gold ring were seen only from the chest up; the leaf follows Le Beau.", () => adam("#25242a", GOLD, true)),
  "jean-paul-gaultier-le-beau-paradise-garden-edp": known(() => adamTorso("#7fa05e", [-64, 64, -32, 32, 0].map((turn, i) => leaf(0, -22, turn ? 34 : 42, turn, ["#2f9fc0", "#f0a050", "#2f9fc0", "#3f7f4a", "#5fc0c8"][i], "#f6e0a0")).join(""))),
  "jean-paul-gaultier-la-belle-edp": known(() => eve("#f0c9cb", "#b81f34")),
  "jean-paul-gaultier-la-belle-le-parfum-edp": guess("The rose-collared torso was checked on La Belle; this darker red is from memory.", () => eve("#d9a0a4", "#7a1424")),
  // Golden juice behind a pleated gold corset that narrows to a point.
  "jean-paul-gaultier-gaultier-divine-edp": known(() => eveTorso("#fbe8bd", "#efb64a", GOLD,
    shape("M-46 -168Q-26 -188 0 -172Q26 -188 46 -168Q46 -146 32 -128Q18 -92 0 -52Q-18 -92 -32 -128Q-46 -146 -46 -168Z", GOLD.base) + shape("M46 -168Q46 -146 32 -128Q18 -92 0 -52Q8 -100 10 -140Q28 -140 46 -168Z", GOLD.shade, 0.75)
      + sides((s) => [18, 12, 6].map((r) => line(circle(s * 23, -156, r), s < 0 ? GOLD.lit : GOLD.shade, 2)).join("") + [5, 12, 20].map((x) => line(`M${s * x} -134L0 -56`, s < 0 ? GOLD.lit : GOLD.shade, 1.8)).join("")) + line("M0 -170V-54", GOLD.shade, 2), true)),
  "jean-paul-gaultier-scandal-le-parfum-edp": guess("The bottle and legs were checked on Scandal; this one's red and gold are from memory.", () => scandal("#eaa892", "#b2412c", GOLD, "#3a1d14", "#ffe5a0")),
  "jean-paul-gaultier-so-scandal-edp": guess("The bottle and legs were checked on Scandal; this one's pink and gold are from memory.", () => scandal("#fbb4c6", "#ea4f7a", GOLD, "#6f1238", "#ffe5a0")),
  "jean-paul-gaultier-scandal-pour-homme-edt": known(() => crownedScandal("#dfe3ea", "#5a5f70", "#a81a22")),
  "jean-paul-gaultier-scandal-pour-homme-le-parfum-edp": known(() => crownedScandal("#d9dbe0", "#1b191e", "#2a242e")),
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
  "jimmy-choo-jimmy-choo-edp": known(() => choo("#d3b09c", "#f7e8dc", BLACK, STEEL)),
  // A squat round-shouldered jar, clear above and raspberry below, under a wide clear disc.
  "jimmy-choo-blossom-edp": known(() => ({
    body: mirrored([[34, -164, 5], [72, -154, 22], [78, -80, 40], [66, 0, 18]]), half: 76, top: -164, glass: "#fbdbe2", opacity: 0.96,
    behind: solid(box(26, -180, -160, 2), STEEL, 26) + shape(oval(0, -200, 74, 24), CRYSTAL.shade) + shape(oval(0, -205, 74, 22), CRYSTAL.base) + line("M-60 -210Q-30 -224 8 -224", "#ffffff", 5) + shape(oval(0, -206, 24, 9), "#e0284f", 0.75),
    front: rect(-90, -112, 180, 112, "#f27a94", 0.55) + rect(-90, -66, 180, 66, "#e0284f", 0.75) + rect(-90, -26, 180, 26, "#b81238", 0.7) + [-120, -100, -80].map((y) => steps(6).map((i) => shape(circle(-46 + i * 18.4, y, 5), "#ffffff", 0.45)).join("")).join(""),
    shine: "M-58 -128V-96",
  })),
  "jimmy-choo-fever-edp": known(() => choo("#5e2c52", "#b48a8e", paint("#5a2a50"), GOLD)),
  "jimmy-choo-i-want-choo-edp": known(() => wantChoo("#fdf1e2", "#f8dcb8", "#f3c793")),
  "jimmy-choo-i-want-choo-forever-edp": known(() => wantChoo("#eceaea", "#dcd6d2", "#1a161c")),
  "jimmy-choo-man-edt": known(() => chooMan("#8b8c90", "#a4a5a8", "#e8e9ec")),
  "jimmy-choo-man-blue-edt": known(() => chooMan("#101a78", "#c3d0f4", "#1c2350", paint("#232a4a"))),
  "jimmy-choo-man-ice-edt": known(() => chooMan("#a9b8d2", "#dfe6ef", "#33405a", paint("#c6d2e4"))),
  "jimmy-choo-man-intense-edt": guess("The slab and croc cap were checked on the other Man bottles; this one's color is from memory.", () => chooMan("#2a2c38", "#5b5f70", "#e8e9ec")),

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
  // A crimson vase with a long swaying neck, all one color, with only a seam where the cap begins.
  "kenzo-kenzo-amour-edp": known(() => ({
    body: "M-46 -4C-58 -40 -34 -66 -24 -96C-12 -140 -14 -200 -36 -248Q-20 -264 10 -256C6 -200 12 -140 28 -98C40 -64 62 -40 48 -4Q46 0 40 0H-38Q-44 0 -46 -4Z", half: 54, top: -260, glass: "#b5143a",
    front: shape("M10 -256C6 -200 12 -140 28 -98C40 -64 62 -40 48 0H18C34 -44 8 -84 2 -116C-6 -160 -6 -210 -10 -262Z", "#7a0c28", 0.7) + line("M-40 -88Q0 -80 44 -88", "#6a0a22", 2.5) + line("M-22 -238C-8 -196 -8 -140 -18 -104", "#f08aa0", 4), shine: "M-38 -34Q-36 -52 -26 -66",
  })),
  // A broad wave of blue glass with a dark cap that carries on the curve, and bamboo leaves in relief.
  "kenzo-kenzo-homme-edt": known(() => ({
    body: "M-54 -4C-60 -60 -30 -120 -50 -190L-32 -258Q-30 -262 -24 -262H62Q68 -262 66 -256L48 -190C66 -130 34 -60 42 -4Q42 0 36 0H-50Q-54 0 -54 -4Z", half: 62, top: -262, glass: "#2f7299",
    front: rect(-104, -268, 208, 78, "#172a4c") + shape("M66 -262L48 -190H28L44 -262Z", "#0c1830") + rect(-104, -192, 208, 4, "#6fa9c6") + shape("M48 -188C66 -130 34 -60 42 0H22C16 -60 46 -130 28 -188Z", "#173f60", 0.6) + leaf(-8, -34, 70, 24, "#4f93b6", "#1f5474") + leaf(-14, -26, 54, -20, "#5f9fc0", "#1f5474") + rect(-104, -14, 208, 3, "#8fc3da", 0.7),
    shine: "M-37 -164Q-30 -130 -36 -96",
  })),
  "kenzo-leau-par-kenzo-edt": known(() => kenzoWater("#d3ebe6", "#b9d8d2")),
  "kenzo-leau-par-kenzo-pour-homme-edt": known(() => kenzoWater("#7ab2d0", "#5a94b8")),
  // A broad block of yellow-green glass with a pale gold elephant and leaves on the lid.
  "kenzo-kenzo-jungle-lelephant-edp": known(() => ({
    body: box(88, -136, 0, 5), half: 88, top: -136, inner: box(78, -126, -16, 6), glass: "#e6e2a4", opacity: 0.95, liquid: "#d3c878", fill: -112,
    behind: solid(box(40, -148, -132, 3), GOLD, 40) + leaf(-36, -146, 72, -34, GOLD.base, GOLD.shade) + leaf(-28, -146, 88, -14, GOLD.lit, GOLD.shade),
    front: line("M-74 -20Q-40 -44 0 -30Q40 -16 74 -36", "#f3efc4", 3, 0.8) + print(-26, [20], "#8a8238", 3, 5, 48),
    over: place(rect(-28, -26, 12, 26, GOLD.shade) + rect(4, -26, 12, 26, GOLD.shade) + rect(-36, -28, 13, 28, GOLD.base) + rect(12, -28, 13, 28, GOLD.base) + shape(oval(-8, -40, 32, 23), GOLD.base) + shape(circle(28, -52, 18), GOLD.base) + line("M40 -46Q58 -44 56 -62Q55 -74 64 -78", GOLD.base, 9) + shape(oval(17, -50, 11, 15), GOLD.shade) + line("M36 -38Q46 -32 54 -38", PAPER, 4) + shape(circle(34, -57, 2.5), INK) + line("M-28 -54Q-16 -62 -2 -60", GOLD.lit, 4) + line("M-39 -44Q-48 -36 -45 -24", GOLD.shade, 3.5), 0, -146),
    shine: "M-66 -104V-60",
  })),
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
  "lancome-hypnose-edp": known(() => twisted(curved([[36, -196], [38, -170], [33, -120], [34, -96], [46, -40], [56, 0]]), 56, -196, "#a79ae6", solid(box(9, -238, -196, 2), STEEL, 9) + facet([[-46, -258], [-14, -264], [48, -256], [35, -196], [-35, -196]], CRYSTAL.base, 0.7) + facet([[-46, -258], [-14, -264], [-20, -196], [-35, -196]], "#ffffff", 0.7) + facet([[24, -260], [48, -256], [35, -196], [18, -196]], CRYSTAL.shade, 0.8) + rect(-36, -200, 72, 5, CRYSTAL.shade))),
  "lancome-hypnose-homme-edt": guess("The twisted blue glass is known; the cap is from memory.", () => twisted(mirrored([[40, -196, 4], [48, 0, 5]]), 48, -196, "#4c74aa", solid(box(22, -210, -192, 1), STEEL, 22) + solid(box(38, -246, -206, 4, 1), STEEL, 38))),
  // A very thin rosy slab with sharp corners and a T-shaped rose-gold sprayer.
  "lancome-idole-edp": known(() => ({
    body: box(58, -218, 0, 3), half: 58, top: -218, inner: box(47, -204, -14, 2), glass: "#f3c9c0", opacity: 0.96, liquid: "#f8c0b4", fill: -204,
    behind: solid(box(14, -256, -214, 1), ROSE_GOLD, 14) + solid(box(36, -262, -255, 2), ROSE_GOLD, 36), front: line(box(54, -214, -4, 2), "#ffffff", 2.5, 0.9) + facet([[-47, -204], [47, -204], [30, -192], [-30, -192]], "#d98f80", 0.5) + shape(oval(0, -118, 26, 20), "#ffffff", 0.35) + print(-122, [18], "#d98f80", 5), shine: "M-38 -178V-104",
  })),
  "lancome-la-nuit-tresor-edp": known(() => nightTresor("#3a2f3c", "#a8566a", BLACK)),
  // A slim column that darkens from clear to deep plum, with a purple rose at the neck.
  "lancome-tresor-midnight-rose-edp": known(() => ({
    body: mirrored([[42, -196, 5], [38, 0, 5]]), half: 42, top: -196, inner: mirrored([[34, -188, 3], [29, -20, 14]]), glass: "#efe0ea", opacity: 0.96, liquid: "#e6cfe0", fill: -176,
    behind: solid(box(13, -222, -192, 1), BLACK, 13) + facet([[-30, -256], [30, -256], [39, -244], [37, -228], [26, -218], [-26, -218], [-37, -228], [-39, -244]], "#dfe5ee") + facet([[-30, -256], [30, -256], [20, -244], [-20, -244]], "#ffffff") + pair([[30, -256], [39, -244], [37, -228], [20, -232], [20, -244]], "#f3f6fa", "#a9b3c4"),
    front: rect(-50, -124, 100, 124, "#b06aa4", 0.4) + rect(-50, -86, 100, 86, "#8a3480", 0.55) + rect(-50, -48, 100, 48, "#4f1650", 0.75) + print(-160, [22, 16], INK, 4, 6), over: rect(-16, -204, 32, 7, "#3a1e56") + rose(26, -204, 15, paint("#4a2560")), shine: "M-27 -162V-112",
  })),
  "lancome-la-vie-est-belle-intensement-edp": guess("The smile bottle was checked on its sisters; this one's red is from memory.", () => smile("#fadcd8", "#dd5f5c", paint("#b04a50"))),
  "lancome-la-vie-est-belle-leclat-edp": known(() => smile("#f3f4f7", "#f08a70", paint("#d9d9e2"), clipped("M-64 -158H64Q64 -62 0 -58Q-64 -62 -64 -158Z", [-134, -122, -110, -98, -86, -74].map((y) => line(`M-64 ${y}${"q8 7 16 0".repeat(8)}`, "#c8503c", 2, 0.55)).join("")))),

  // ---- Loewe ----
  "loewe-001-woman-edp": known(() => loewe("#faf3ea", "#f6d6c2", INK)),
  "loewe-001-man-edp": known(() => loewe("#f6f1e6", "#eddcaa", INK)),
  "loewe-solo-loewe-edt": guess("The wooden cap and plain block are the current house bottle; the glass tint is from memory.", () => loewe("#edcfa8", "#c47a36", INK)),
  "loewe-loewe-7-edt": guess("The wooden cap and plain block are the current house bottle; the dark glass is from memory.", () => loewe("#55505a", "#2b2620", "#f3ead8", 1)),
};
