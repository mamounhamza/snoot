import { hash } from "./hash";
import { GROUP_COLORS, groupsOf } from "./palette";

/**
 * Abstract bottles for scents nobody has drawn, such as ones people add themselves. The
 * drawn ones are in ./bottles. The same slug always gives the same bottle. Returned as an SVG string so the pages and the shared
 * images (which can't render React components) use the same drawing.
 *
 * Coordinates: x = 0 is the middle of the bottle and y = 0 is the floor, so up is negative.
 * Flat shapes with hard edges, and one light that always comes from the upper left.
 */

const WIDTH = 208;
const HEIGHT = 270;

/** Width divided by height. The drawing is cropped so every bottle stands exactly on its bottom edge. */
export const BOTTLE_ASPECT = WIDTH / HEIGHT;
export { WIDTH as BOTTLE_WIDTH, HEIGHT as BOTTLE_HEIGHT };

const INK = "#1d1226";

/** A small seeded generator, so each feature of the bottle is picked independently. */
function picker(seed: number) {
  let state = seed;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
  return {
    from: <T>(options: readonly T[]): T => options[Math.floor(next() * options.length)],
    between: ([low, high]: Range) => Math.round(low + next() * (high - low)),
  };
}

type Range = readonly [low: number, high: number];
/** A corner on the right side of a shape: how far right, how high, how round. */
type Corner = readonly [x: number, y: number, radius: number];

/** The same color with ink mixed in. */
function darker(color: string): string {
  const channel = (from: string, at: number) => parseInt(from.slice(at, at + 2), 16);
  return `#${[1, 3, 5].map((at) => Math.round(channel(color, at) * 0.6 + channel(INK, at) * 0.4).toString(16).padStart(2, "0")).join("")}`;
}

const n = (value: number) => Math.round(value * 10) / 10;

/** Draws a symmetric shape from its right-hand corners, listed top to bottom. */
function mirrored(right: readonly Corner[]): string {
  const corners = [...right, ...right.map(([x, y, r]) => [-x, y, r] as const).reverse()];
  const towards = (from: Corner, to: Corner) => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const step = Math.min(from[2], length / 2) / length;
    return `${n(from[0] + (to[0] - from[0]) * step)} ${n(from[1] + (to[1] - from[1]) * step)}`;
  };
  return corners.map((corner, i) => {
    const before = corners[(i + corners.length - 1) % corners.length];
    const after = corners[(i + 1) % corners.length];
    return `${i ? "L" : "M"}${towards(corner, before)}Q${n(corner[0])} ${n(corner[1])} ${towards(corner, after)}`;
  }).join("") + "Z";
}

/**
 * Each body is a function of its half width, top and foot. Calling it again with smaller
 * numbers gives the hollow inside, and the gap between the two is the thick glass.
 */
interface Body {
  draw: (half: number, top: number, foot: number) => string;
  half: Range;
  tall: Range;
  /** Half the width of the flat part on top, as a share of half the body. A cap never overhangs it by much. */
  shoulder: number;
  /** Where the label sits, as a share of the height from the top. */
  label: number;
  /** Straight sides can carry fluted glass. */
  straight?: boolean;
  /** How far down the reflection starts, as a share of the height. */
  shine?: number;
}

const BODIES: readonly Body[] = [
  // Slab
  { draw: (w, t, f) => mirrored([[w, t, 12], [w, f, 9]]), half: [58, 68], tall: [158, 184], shoulder: 0.8, label: 0.56, straight: true },
  // Block, wide and low
  { draw: (w, t, f) => mirrored([[w, t, 16], [w, f, 12]]), half: [82, 92], tall: [122, 142], shoulder: 0.8, label: 0.54, straight: true },
  // Column
  { draw: (w, t, f) => mirrored([[w, t, w * 0.55], [w, f, 10]]), half: [44, 50], tall: [180, 200], shoulder: 0.55, label: 0.56, straight: true },
  // Arch
  { draw: (w, t, f) => `M${n(-w)} ${n(f - 8)}V${n(t + w)}A${n(w)} ${n(w)} 0 0 1 ${n(w)} ${n(t + w)}V${n(f - 8)}Q${n(w)} ${f} ${n(w - 8)} ${f}H${n(8 - w)}Q${n(-w)} ${f} ${n(-w)} ${n(f - 8)}Z`, half: [62, 74], tall: [168, 188], shoulder: 0.35, label: 0.6, straight: true },
  // Disc, cut flat at the floor
  { draw: disc, half: [86, 95], tall: [148, 164], shoulder: 0.3, label: 0.52 },
  // Pebble
  { draw: (w, t, f) => { const h = f - t; return `M0 ${n(t)}C${n(w * 0.78)} ${n(t)} ${n(w)} ${n(t + h * 0.22)} ${n(w)} ${n(t + h * 0.55)}C${n(w)} ${n(t + h * 0.86)} ${n(w * 0.86)} ${f} ${n(w * 0.52)} ${f}H${n(-w * 0.52)}C${n(-w * 0.86)} ${f} ${n(-w)} ${n(t + h * 0.86)} ${n(-w)} ${n(t + h * 0.55)}C${n(-w)} ${n(t + h * 0.22)} ${n(-w * 0.78)} ${n(t)} 0 ${n(t)}Z`; }, half: [76, 88], tall: [146, 166], shoulder: 0.32, label: 0.56 },
  // Taper, wide at the floor
  { draw: (w, t, f) => mirrored([[w * 0.56, t, 10], [w, f, 14]]), half: [72, 84], tall: [164, 184], shoulder: 0.5, label: 0.62 },
  // Tumbler, wide at the shoulder
  { draw: (w, t, f) => mirrored([[w, t, 22], [w * 0.68, f, 12]]), half: [70, 80], tall: [160, 180], shoulder: 0.7, label: 0.46, straight: true },
  // Facet
  { draw: (w, t, f) => { const h = f - t; return mirrored([[w * 0.6, t, 3], [w, t + h * 0.2, 3], [w, f - h * 0.16, 3], [w * 0.7, f, 3]]); }, half: [66, 78], tall: [160, 182], shoulder: 0.55, label: 0.52 },
  // Apothecary, with sloping shoulders
  { draw: (w, t, f) => { const h = f - t; return mirrored([[w * 0.38, t, 4], [w * 0.42, t + h * 0.14, 12], [w, t + h * 0.36, 26], [w, f, 12]]); }, half: [64, 74], tall: [176, 194], shoulder: 0.38, label: 0.66 },
  // Two steps
  { draw: (w, t, f) => { const h = f - t; return mirrored([[w * 0.62, t, 8], [w * 0.62, t + h * 0.26, 5], [w, t + h * 0.26, 12], [w, f, 10]]); }, half: [68, 80], tall: [156, 178], shoulder: 0.58, label: 0.62, shine: 0.4 },
  // Lantern, a pointed onion dome
  { draw: (w, t, f) => { const h = f - t; return `M0 ${n(t)}C${n(w * 0.16)} ${n(t + h * 0.2)} ${n(w)} ${n(t + h * 0.2)} ${n(w)} ${n(t + h * 0.52)}C${n(w)} ${n(t + h * 0.76)} ${n(w * 0.66)} ${n(t + h * 0.84)} ${n(w * 0.66)} ${f}H${n(-w * 0.66)}C${n(-w * 0.66)} ${n(t + h * 0.84)} ${n(-w)} ${n(t + h * 0.76)} ${n(-w)} ${n(t + h * 0.52)}C${n(-w)} ${n(t + h * 0.2)} ${n(-w * 0.16)} ${n(t + h * 0.2)} 0 ${n(t)}Z`; }, half: [72, 84], tall: [176, 192], shoulder: 0.2, label: 0.55 },
  // Drop
  { draw: (w, t, f) => { const h = f - t; return `M${n(-w * 0.24)} ${n(t)}H${n(w * 0.24)}C${n(w * 0.26)} ${n(t + h * 0.3)} ${n(w)} ${n(t + h * 0.42)} ${n(w)} ${n(t + h * 0.72)}C${n(w)} ${n(t + h * 0.92)} ${n(w * 0.84)} ${f} ${n(w * 0.6)} ${f}H${n(-w * 0.6)}C${n(-w * 0.84)} ${f} ${n(-w)} ${n(t + h * 0.92)} ${n(-w)} ${n(t + h * 0.72)}C${n(-w)} ${n(t + h * 0.42)} ${n(-w * 0.26)} ${n(t + h * 0.3)} ${n(-w * 0.24)} ${n(t)}Z`; }, half: [70, 82], tall: [176, 196], shoulder: 0.24, label: 0.7 },
  // Kite, widest at the middle
  { draw: (w, t, f) => { const h = f - t; return mirrored([[w * 0.44, t, 5], [w, t + h * 0.5, 10], [w * 0.52, f, 5]]); }, half: [80, 92], tall: [160, 180], shoulder: 0.42, label: 0.5 },
];

/** A circle standing on a flat cut. The wider the gap between height and width, the bigger the cut. */
function disc(w: number, t: number, f: number): string {
  const cut = Math.sqrt(Math.max(0, w * w - (f - t - w) ** 2));
  return `M${n(-cut)} ${n(f)}A${n(w)} ${n(w)} 0 1 1 ${n(cut)} ${n(f)}Z`;
}

/** Caps stand on y = 0 here and are moved up onto the neck. */
interface Cap { draw: (half: number, tall: number) => string; half: Range; tall: Range; lines?: "ribs" | "ring"; round?: boolean }

const box = (w: number, top: number, bottom: number, radius = 3) => mirrored([[w, top, radius], [w, bottom, Math.min(radius, 2)]]);

const CAPS: readonly Cap[] = [
  // Block
  { draw: (w, h) => box(w, -h, 0), half: [27, 38], tall: [44, 58] },
  // Slab, wide and low
  { draw: (w, h) => box(w, -h, 0, 4), half: [46, 62], tall: [26, 36] },
  // Ball
  { draw: (w) => `M${n(-w * 0.45)} 0A${w} ${w} 0 1 1 ${n(w * 0.45)} 0Z`, half: [27, 35], tall: [50, 62], round: true },
  // Dome
  { draw: (w, h) => `M${-w} 0V${n(-h + w)}A${w} ${w} 0 0 1 ${w} ${n(-h + w)}V0Z`, half: [24, 32], tall: [44, 56] },
  // Ribbed barrel
  { draw: (w, h) => box(w, -h, 0, 5), half: [26, 36], tall: [42, 54], lines: "ribs" },
  // Cone
  { draw: (w, h) => mirrored([[w * 0.6, -h, 3], [w, 0, 2]]), half: [30, 40], tall: [46, 60] },
  // Cut stone
  { draw: (w, h) => mirrored([[w * 0.55, -h, 2], [w, -h * 0.62, 2], [w * 0.5, 0, 2]]), half: [32, 42], tall: [44, 54] },
  // Tall stick
  { draw: (w, h) => box(w, -h, 0, 4), half: [16, 20], tall: [62, 74], lines: "ring" },
  // Stopper, wider at the top
  { draw: (w, h) => mirrored([[w, -h, 4], [w * 0.6, 0, 2]]), half: [30, 42], tall: [38, 50] },
  // Flame
  { draw: (w, h) => `M0 ${-h}C${n(w * 0.2)} ${n(-h * 0.72)} ${w} ${n(-h * 0.62)} ${w} ${n(-h * 0.32)}C${w} ${n(-h * 0.12)} ${n(w * 0.7)} 0 ${n(w * 0.45)} 0H${n(-w * 0.45)}C${n(-w * 0.7)} 0 ${-w} ${n(-h * 0.12)} ${-w} ${n(-h * 0.32)}C${-w} ${n(-h * 0.62)} ${n(-w * 0.2)} ${n(-h * 0.72)} 0 ${-h}Z`, half: [24, 32], tall: [58, 70] },
];

interface Material { base: string; lit: string; shade: string }
const DARK: Material = { base: "#2b1c37", lit: "#6a5878", shade: "#150b1d" };
const IVORY: Material = { base: "#fffaf0", lit: "#ffffff", shade: "#d8ccc0" };
const GOLD: Material = { base: "#dba53a", lit: "#ffe5a0", shade: "#8f5a12" };
const STEEL: Material = { base: "#c3c8d6", lit: "#ffffff", shade: "#747b93" };

export function abstractBottle(slug: string): string {
  const pick = picker(hash(slug));
  const [first, second] = groupsOf(slug);
  // The bottle stands on its first color, so the liquid takes the second to stay visible.
  const { light, deep } = GROUP_COLORS[second];

  const body = pick.from(BODIES);
  const half = pick.between(body.half);
  const capShape = pick.from(CAPS);
  const capHalf = Math.min(pick.between(capShape.half), Math.max(20, Math.round(half * body.shoulder * 1.1)));
  const capTall = capShape.round ? Math.round(capHalf * 1.9) : pick.between(capShape.tall);
  const neck = pick.between([8, 13]);
  // The whole bottle has to fit under the top of the picture.
  const top = -Math.min(pick.between(body.tall), HEIGHT - 4 - neck - capTall);
  const wall = pick.between([8, 12]);
  const base = pick.between([20, 30]);
  const outer = body.draw(half, top, 0);
  const inner = body.draw(half - wall, top + wall, -base);
  const fill = n(top + wall + (-top - wall - base) * pick.between([10, 26]) / 100);

  // Gold would vanish on the yellow and brown colors.
  const golden = [first, second].some((group) => ["citrus", "warm", "sweet", "woody"].includes(group));
  const cap = pick.from([DARK, DARK, IVORY, STEEL, golden ? DARK : GOLD, { base: deep, lit: light, shade: darker(deep) }]);
  const collar = golden ? STEEL : GOLD;
  const glass = pick.from(["clear", "clear", "clear", "tinted", "smoked"] as const);
  const [glassColor, glassOpacity] = { clear: ["#ffffff", 0.78], tinted: [light, 0.94], smoked: [INK, 0.86] }[glass];

  const neckHalf = Math.min(17, Math.round(capHalf * 0.7));
  const fluted = body.straight && pick.from([true, false, false]);
  const labelY = n(top * (1 - body.label));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-WIDTH / 2} ${-HEIGHT} ${WIDTH} ${HEIGHT}" width="${Math.round(320 * BOTTLE_ASPECT)}" height="320">
<defs>
<clipPath id="o"><path d="${outer}"/></clipPath><clipPath id="i"><path d="${inner}"/></clipPath>
<clipPath id="c"><path d="${capShape.draw(capHalf, capTall)}"/></clipPath>
<mask id="s" maskUnits="userSpaceOnUse" x="-104" y="-270" width="208" height="270"><path d="${outer}" fill="#fff"/><path d="${outer}" transform="translate(${-n(half * 0.34)} -4)" fill="#000"/></mask>
<mask id="r" maskUnits="userSpaceOnUse" x="-104" y="-270" width="208" height="270"><path d="${outer}" fill="#fff"/><path d="${outer}" transform="translate(2.5 2.5)" fill="#000"/></mask>
</defs>
<rect x="${-neckHalf}" y="${top - neck - 1}" width="${2 * neckHalf}" height="${neck + 4}" fill="${collar.base}"/><rect x="${n(neckHalf * 0.3)}" y="${top - neck - 1}" width="${n(neckHalf * 0.7)}" height="${neck + 4}" fill="${collar.shade}"/>
<g transform="translate(0 ${top - neck})" clip-path="url(#c)">${paintCap(cap, capShape, capHalf, capTall)}</g>
<path d="${outer}" fill="${glassColor}" fill-opacity="${glassOpacity}"/>
<path d="${inner}" fill="${glass === "smoked" ? "#4b3a58" : "#ffffff"}" fill-opacity=".7"/>
<g clip-path="url(#i)"><rect x="-104" y="${fill}" width="208" height="270" fill="${deep}"/><rect x="-104" y="${fill}" width="208" height="5" fill="${light}"/></g>
<path d="M0 ${top}V${-base - 8}" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
<g clip-path="url(#i)">${fluted ? flutes(half) : beam(top)}</g>
<g clip-path="url(#o)">${footLight(half, base, glass === "smoked" ? deep : light)}</g>
${drawLabel(pick, labelY, half, deep)}
<rect x="-104" y="-270" width="208" height="270" fill="${INK}" fill-opacity=".2" mask="url(#s)"/>
<rect x="-104" y="-270" width="208" height="270" fill="#fff" fill-opacity="${glass === "smoked" ? 0.35 : 0.8}" mask="url(#r)"/>
<g clip-path="url(#o)"><rect x="-104" y="-5" width="208" height="5" fill="${INK}" fill-opacity=".18"/></g>
${shine(body, half, top, wall)}
</svg>`;
}

/** Hard bands of light and shade, like a cut-paper cylinder. */
function paintCap({ base, lit, shade }: Material, { lines }: Cap, half: number, tall: number): string {
  const band = (x: number, width: number, color: string, opacity = 1) =>
    `<rect x="${n(x)}" y="${-tall - 6}" width="${n(width)}" height="${tall + 6}" fill="${color}" fill-opacity="${opacity}"/>`;
  const ribs = lines === "ribs" ? [-0.6, -0.2, 0.2, 0.6].map((at) => band(at * half - 1, 2, shade, 0.7)).join("") : "";
  const ring = lines === "ring" ? `<rect x="${-half}" y="-12" width="${2 * half}" height="4" fill="${lit}"/>` : "";
  return band(-half, 2 * half, base) + band(half * 0.38, half * 0.62, shade) + band(-half * 0.68, half * 0.2, lit) + ribs + ring;
}

/** Light falling through the liquid in one slanted sheet. */
const beam = (top: number) => `<path d="M-60 0L-10 ${top}H34L-16 0Z" fill="#fff" fill-opacity=".13"/>`;

const flutes = (half: number) => {
  const step = (2 * half) / 9;
  return [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${n(-half + i * step)}" y="-270" width="${n(step * 0.42)}" height="270" fill="#fff" fill-opacity=".2"/>`).join("");
};

/** The heavy glass foot bends the color of the liquid down into itself. */
const footLight = (half: number, base: number, color: string) => {
  const [side, y] = [n(half * 0.52), n(-base * 0.66)];
  return `<path d="M${-side} ${y}H${side}Q${n(side * 0.6)} ${n(-base * 0.24)} 0 ${n(-base * 0.24)}Q${n(-side * 0.6)} ${n(-base * 0.24)} ${-side} ${y}Z" fill="${color}"/>`;
};

/** The window reflected in the glass: a broad stripe and a thin one that follow the left side. */
function shine(body: Body, half: number, top: number, wall: number): string {
  const start = body.shine ?? 0.14;
  const edge = body.draw(half - wall - 9, top + wall + 9, -30);
  return `<clipPath id="w"><rect x="-104" y="${n(top * (1 - start))}" width="${n(104 - half * 0.45)}" height="${n(-top * Math.min(0.5, 0.72 - start))}"/></clipPath>
<path d="${edge}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="7" clip-path="url(#w)"/>`;
}

function drawLabel(pick: ReturnType<typeof picker>, y: number, half: number, color: string): string {
  const w = n(Math.min(32, half * 0.44));
  const paper = "#fffaf0";
  const line = (at: number, width: number, fill: string, thick: number) =>
    `<rect x="${n(-width)}" y="${n(y + at)}" width="${n(2 * width)}" height="${thick}" fill="${fill}"/>`;
  return pick.from([
    () => "",
    // Wide paper, two lines of print
    () => line(-19, w, paper, 38) + line(-7, w * 0.62, INK, 5) + line(5, w * 0.36, INK, 2.5),
    // Tall paper with a spot of color
    () => line(-30, w * 0.72, paper, 56) + `<circle cy="${n(y - 11)}" r="${n(w * 0.4)}" fill="${color}"/>` + line(10, w * 0.44, INK, 3.5) + line(17, w * 0.26, INK, 2),
    // Dark plate
    () => line(-13, w, INK, 27) + line(-4.5, w * 0.6, paper, 4) + line(4, w * 0.34, paper, 2),
    // A band around the whole bottle
    () => `<g clip-path="url(#o)">${line(-15, 104, paper, 30)}${line(-5, w * 0.75, INK, 5)}${line(5, w * 0.4, INK, 2.5)}</g>`,
    // Printed straight on the glass
    () => line(-9, w, paper, 6) + line(3, w * 0.6, paper, 3),
    // Oval paper
    () => `<ellipse cy="${y}" rx="${w}" ry="${n(w * 0.7)}" fill="${paper}"/>${line(-4, w * 0.55, INK, 4.5)}${line(5, w * 0.3, INK, 2.5)}`,
    // Half a sun
    () => `<path d="M${-w} ${n(y + 4)}A${w} ${w} 0 0 1 ${w} ${n(y + 4)}Z" fill="${paper}"/>${line(9, w, paper, 3)}`,
  ])();
}
