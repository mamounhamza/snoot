import { hash } from "../hash";
import { box, clipped, type Corner, CRYSTAL, INK, line, type Material, mirrored, mix, n, oval, paint, PAPER, polygon, type Portrait, print, rect, shape, solid, STEEL } from "./kit";

/** The facts that make a bottle recognizable, for scents that don't have their own drawing. */
export const BODIES = ["slab", "block", "column", "round", "oval", "taper", "tumbler", "facet", "shoulder", "square", "flask", "drop", "arch"] as const;
export const CAPS = ["block", "slab", "ball", "dome", "cylinder", "stick", "stone", "flat"] as const;
export const LABELS = ["none", "paper", "paper-tall", "plate", "band", "print", "oval", "medallion"] as const;

export interface BottleFacts {
  body: (typeof BODIES)[number];
  /** Height divided by width, without the cap. */
  tall: number;
  glass: string;
  /** True when the juice can't be seen. */
  opaque: boolean;
  juice: string;
  cap: (typeof CAPS)[number];
  capColor: string;
  label: (typeof LABELS)[number];
  labelColor: string;
  /** False when the facts are a guess. DATA_REVIEW.md lists those. */
  sure: boolean;
}

const luminance = (color: string) => [1, 3, 5].reduce((sum, at, i) => sum + parseInt(color.slice(at, at + 2), 16) * [0.3, 0.59, 0.11][i], 0);
const inkOn = (color: string) => (luminance(color) < 120 ? PAPER : INK);

/** Outlines around the middle line. Called again with smaller numbers, each gives its own hollow inside. */
const OUTLINES: Record<BottleFacts["body"], (w: number, top: number, foot: number) => readonly Corner[] | string> = {
  slab: (w, t, f) => [[w, t, 7], [w, f, 6]],
  block: (w, t, f) => [[w, t, 14], [w, f, 10]],
  square: (w, t, f) => [[w, t, 9], [w, f, 7]],
  column: (w, t, f) => [[w, t, 12], [w, f, 7]],
  taper: (w, t, f) => [[w * 0.68, t, 10], [w, f, 11]],
  tumbler: (w, t, f) => [[w, t, 14], [w * 0.74, f, 9]],
  facet: (w, t, f) => [[w * 0.66, t, 2], [w, t + (f - t) * 0.2, 2], [w, f - (f - t) * 0.14, 2], [w * 0.76, f, 2]],
  shoulder: (w, t, f) => [[w * 0.38, t, 3], [w * 0.42, t + (f - t) * 0.1, 10], [w, t + (f - t) * 0.28, 22], [w, f, 9]],
  flask: (w, t, f) => [[w * 0.34, t, 2], [w * 0.36, t + (f - t) * 0.08, 12], [w * 0.92, t + (f - t) * 0.18, 26], [w, f - (f - t) * 0.1, 55], [w * 0.94, f, 11]],
  arch: (w, t, f) => `M${n(-w)} ${n(f)}V${n(t + w)}A${n(w)} ${n(w)} 0 0 1 ${n(w)} ${n(t + w)}V${n(f)}Z`,
  oval: (w, t, f) => {
    const [middle, tall] = [(t + f) / 2, ((f - t) / 2) * 1.04];
    const cut = w * Math.sqrt(Math.max(0, 1 - ((f - middle) / tall) ** 2));
    return `M${n(-cut)} ${n(f)}A${n(w)} ${n(tall)} 0 1 1 ${n(cut)} ${n(f)}Z`;
  },
  round: (w, t, f) => {
    const cut = Math.sqrt(Math.max(0, w * w - Math.min(w, f - t - w) ** 2));
    return `M${n(-cut)} ${n(f)}A${n(w)} ${n(w)} 0 1 1 ${n(cut)} ${n(f)}Z`;
  },
  drop: (w, t, f) => {
    const h = f - t;
    return `M${n(-w * 0.24)} ${n(t)}H${n(w * 0.24)}C${n(w * 0.26)} ${n(t + h * 0.3)} ${n(w)} ${n(t + h * 0.4)} ${n(w)} ${n(t + h * 0.7)}C${n(w)} ${n(t + h * 0.92)} ${n(w * 0.84)} ${n(f)} ${n(w * 0.6)} ${n(f)}H${n(-w * 0.6)}C${n(-w * 0.84)} ${n(f)} ${n(-w)} ${n(t + h * 0.92)} ${n(-w)} ${n(t + h * 0.7)}C${n(-w)} ${n(t + h * 0.4)} ${n(-w * 0.26)} ${n(t + h * 0.3)} ${n(-w * 0.24)} ${n(t)}Z`;
  },
};

const outline = (body: BottleFacts["body"], w: number, top: number, foot: number) => {
  const drawn = OUTLINES[body](w, top, foot);
  return typeof drawn === "string" ? drawn : mirrored(drawn);
};

/** How wide the flat part on top is, as a share of the body, so no cap overhangs its bottle. */
const TOP: Partial<Record<BottleFacts["body"], number>> = { taper: 0.68, facet: 0.66, shoulder: 0.42, flask: 0.38, drop: 0.3, round: 0.36, oval: 0.4, arch: 0.4 };

/** Half width and height of each cap on a bottle of ordinary size. */
const CAP_SIZE: Record<BottleFacts["cap"], readonly [half: number, tall: number]> = {
  block: [28, 48], slab: [44, 32], ball: [27, 52], dome: [29, 46], cylinder: [24, 46], stick: [14, 60], stone: [34, 48], flat: [36, 20],
};

function drawCap(cap: BottleFacts["cap"], metal: Material, half: number, tall: number, foot: number): string {
  const top = foot - tall;
  const path = {
    block: () => box(half, top, foot, 3, 2), slab: () => box(half, top, foot, 4, 2), flat: () => box(half, top, foot, 3, 2),
    cylinder: () => box(half, top, foot, 6, 2), stick: () => box(half, top, foot, 4, 2),
    ball: () => `M${n(-half * 0.45)} ${foot}A${n(half)} ${n(tall / 1.9)} 0 1 1 ${n(half * 0.45)} ${foot}Z`,
    dome: () => `M${-half} ${foot}V${n(top + half)}A${half} ${half} 0 0 1 ${half} ${n(top + half)}V${foot}Z`,
    stone: () => mirrored([[half * 0.6, top, 2], [half, top + tall * 0.36, 2], [half * 0.52, foot, 2]]),
  }[cap]();
  const detail = {
    block: () => line(`M${-half} ${foot - 7}H${half}`, metal.shade, 2, 0.6), slab: () => "", flat: () => "", ball: () => "", dome: () => line(`M${-half} ${foot - 9}H${half}`, metal.shade, 2, 0.6),
    cylinder: () => rect(-half, foot - 9, 2 * half, 3, metal.lit, 0.7), stick: () => rect(-half, foot - 10, 2 * half, 3, metal.lit, 0.7),
    stone: () => shape(polygon([[-half * 0.6, top, 0], [half * 0.6, top, 0], [half * 0.36, top + tall * 0.36, 0], [-half * 0.36, top + tall * 0.36, 0]]), metal.lit, 0.8)
      + shape(polygon([[-half * 0.36, top + tall * 0.36, 0], [half * 0.36, top + tall * 0.36, 0], [0, foot, 0]]), metal.shade, 0.35),
  }[cap]();
  return solid(path, metal, half) + clipped(path, detail);
}

/** The name on a bottle, reduced to bars. Every name gives its own lengths, so no two bottles are the same. */
function nameBars(slug: string): [number, number, number] {
  const seed = hash(slug);
  return [0.62 + (seed % 97) / 260, 0.34 + ((seed >>> 8) % 89) / 260, 0.16 + ((seed >>> 16) % 83) / 460];
}

function drawLabel({ label, labelColor: color }: BottleFacts, slug: string, half: number, top: number, ground: string): string {
  const ink = inkOn(color);
  const [long, middle, short] = nameBars(slug);
  const w = Math.min(40, half * 0.62);
  const y = top * 0.46;
  const frame = (wide: number, tall: number) => rect(-wide, y - tall, 2 * wide, 2 * tall, color);
  const printed = (wide: number, tint = ink) => print(y - 9, [wide * long * 0.8, wide * middle * 0.8, wide * short], tint, 4.5, 4.5);
  switch (label) {
    // Even a bare bottle has its name in small letters near the foot.
    case "none": { const tint = inkOn(ground); return rect(-w * long * 0.6, -31, w * long * 1.2, 2.5, tint, 0.75) + rect(-w * middle * 0.6, -25, w * middle * 1.2, 1.5, tint, 0.75); }
    case "paper": return frame(w, 23) + line(`M${n(-w + 4)} ${n(y - 19)}H${n(w - 4)}V${n(y + 19)}H${n(-w + 4)}Z`, ink, 1, 0.45) + printed(w);
    case "paper-tall": return frame(w * 0.8, 34) + line(`M${n(-w * 0.8 + 4)} ${n(y - 30)}H${n(w * 0.8 - 4)}V${n(y + 30)}H${n(-w * 0.8 + 4)}Z`, ink, 1, 0.45) + rect(-5, y - 23, 10, 6, ink) + printed(w * 0.8) + rect(-w * 0.3, y + 22, w * 0.6, 1.5, ink);
    case "plate": return solid(box(w, y - 16, y + 16, 2), paint(color), w) + printed(w * 0.94);
    case "band": return rect(-104, y - 17, 208, 34, color) + printed(w);
    // Letters straight on the glass need to stand out from the glass, whatever color was noted.
    case "print": { const tint = Math.abs(luminance(color) - luminance(ground)) < 60 ? inkOn(ground) : color; return print(y - 7, [w * long, w * middle], tint, 6, 6) + rect(-w * short, -20, w * short * 2, 2, tint); }
    case "oval": return shape(oval(0, y, w, w * 0.7), color) + line(oval(0, y, w - 4, w * 0.7 - 4), ink, 1, 0.45) + printed(w * 0.8);
    case "medallion": { const metal = paint(color); return shape(oval(0, y, 24, 24), metal.shade) + shape(oval(-1, y - 1, 21, 21), color) + line(oval(-1, y - 1, 16, 16), metal.lit, 2) + rect(-9, y - 3, 16, 4, ink) + rect(-5, y + 4, 8, 2, ink) + print(y + 34, [w * long * 0.8], inkOn(ground), 3); }
  }
}

/** Draws a bottle from its facts, with the same light, glass and edges as the hand-drawn ones. */
export function drawFacts(facts: BottleFacts, slug: string): Portrait {
  const { body, glass, opaque, juice, cap } = facts;
  // A full circle has no flat side to stand on, so a round bottle is always cut a little at the floor.
  const ratio = body === "round" ? Math.min(facts.tall, 0.95) : facts.tall;
  const [capHalf, capTall] = CAP_SIZE[cap];
  const neck = 9;
  // As big as fits: under the ceiling with its cap on, and inside the side walls.
  const tall = Math.min(262 - neck - capTall, 178 * ratio, 196);
  const half = Math.max(38, Math.min(90, tall / ratio / 2));
  const top = -tall;
  const metal = luminance(facts.capColor) > 238 ? CRYSTAL : paint(facts.capColor);
  const w = Math.min(capHalf, Math.max(16, half * (TOP[body] ?? 0.9)));
  const neckHalf = Math.max(9, Math.min(15, w * 0.62));
  // A bottle of dark glass or lacquer still catches light along its inner edge.
  const rim = outline(body, half - 7, top + 7, -7);
  const clear = !opaque;
  return {
    body: outline(body, half, top, 0), half, top, glass, opacity: clear ? (luminance(glass) > 200 ? 0.78 : 0.92) : 1,
    inner: clear ? outline(body, half - 10, top + 10, -18) : undefined, liquid: clear ? juice : undefined, fill: top * 0.84,
    behind: solid(box(neckHalf, top - neck - 2, top + 6, 1), STEEL, neckHalf),
    front: (clear
      ? clipped(outline(body, half - 10, top + 10, -18), shape(`M${n(-half * 0.7)} 0L${n(-half * 0.1)} ${n(top)}H${n(half * 0.42)}L${n(-half * 0.16)} 0Z`, "#ffffff", 0.13))
      : line(rim, mix(glass, "#ffffff", 0.55), 1.5, 0.5)) + drawLabel(facts, slug, half, top, clear ? juice : glass),
    over: drawCap(cap, metal, w, capTall, top - neck),
    shine: body === "round" || body === "drop" || body === "oval" ? `M${n(-half * 0.7)} ${n(top * 0.62)}V${n(top * 0.4)}` : body === "shoulder" || body === "flask" ? `M${n(-half * 0.76)} ${n(top * 0.66)}V${n(top * 0.36)}` : undefined,
  };
}
