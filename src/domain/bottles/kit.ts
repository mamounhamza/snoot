import { hash } from "../hash";

/**
 * The drawing kit for bottles that resemble the real ones. Every bottle is drawn from
 * scratch out of these pieces, so 200 different shapes still share one style: flat paper
 * shapes, hard edges, and one light that always comes from the upper left.
 *
 * Coordinates: x = 0 is the middle of the bottle, y = 0 is the floor, and up is negative.
 * The picture is 208 wide and 270 tall, so stay within x -104 to 104 and y -268 to 0.
 *
 * No logos and no brand lettering: print on labels is drawn as plain bars.
 */
export const WIDTH = 208;
export const HEIGHT = 270;
export const INK = "#1d1226";
export const PAPER = "#fffaf0";

/** A corner on the right side of a shape: how far right, how high, how round. */
export type Corner = readonly [x: number, y: number, radius: number];
export interface Material { base: string; lit: string; shade: string }

export const DARK: Material = { base: "#2b1c37", lit: "#6a5878", shade: "#150b1d" };
export const BLACK: Material = { base: "#211a26", lit: "#5d5566", shade: "#0f0a13" };
export const IVORY: Material = { base: "#fffaf0", lit: "#ffffff", shade: "#d8ccc0" };
export const GOLD: Material = { base: "#dba53a", lit: "#ffe5a0", shade: "#8f5a12" };
export const ROSE_GOLD: Material = { base: "#dc9a83", lit: "#ffd9ca", shade: "#99533f" };
export const STEEL: Material = { base: "#c3c8d6", lit: "#ffffff", shade: "#747b93" };
export const WOOD: Material = { base: "#a8693b", lit: "#d69a66", shade: "#6b3b1c" };
export const CRYSTAL: Material = { base: "#dfe9f2", lit: "#ffffff", shade: "#a9bccd" };

export const n = (value: number) => Math.round(value * 10) / 10;

/** Mixes two #rrggbb colors. `share` is how much of the second one to use. */
export function mix(first: string, second: string, share: number): string {
  const channel = (color: string, at: number) => parseInt(color.slice(at, at + 2), 16);
  return `#${[1, 3, 5].map((at) => Math.round(channel(first, at) * (1 - share) + channel(second, at) * share).toString(16).padStart(2, "0")).join("")}`;
}

/** A material in any color, with its light and shadow worked out. */
export const paint = (color: string): Material => ({ base: color, lit: mix(color, "#ffffff", 0.5), shade: mix(color, INK, 0.45) });

/** Joins corners into a closed shape, rounding each one. */
export function polygon(corners: readonly Corner[]): string {
  const towards = (from: Corner, to: Corner) => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    const step = Math.min(from[2], length / 2) / length;
    return `${n(from[0] + (to[0] - from[0]) * step)} ${n(from[1] + (to[1] - from[1]) * step)}`;
  };
  return corners.map((corner, i) => {
    const before = corners[(i + corners.length - 1) % corners.length];
    const after = corners[(i + 1) % corners.length];
    return `${i ? "L" : "M"}${towards(corner, before)}Q${n(corner[0])} ${n(corner[1])} ${towards(corner, after)}`;
  }).join("") + "Z";
}

/** A symmetric shape from its right-hand corners, listed top to bottom. */
export const mirrored = (right: readonly Corner[]) =>
  polygon([...right, ...right.map(([x, y, r]) => [-x, y, r] as const).reverse()]);

/** A rectangle around the middle line. */
export const box = (half: number, top: number, bottom: number, radius = 3, footRadius = radius) =>
  mirrored([[half, top, radius], [half, bottom, footRadius]]);

export const circle = (x: number, y: number, r: number) =>
  `M${n(x - r)} ${n(y)}A${n(r)} ${n(r)} 0 1 1 ${n(x + r)} ${n(y)}A${n(r)} ${n(r)} 0 1 1 ${n(x - r)} ${n(y)}Z`;

export const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${n(x - rx)} ${n(y)}A${n(rx)} ${n(ry)} 0 1 1 ${n(x + rx)} ${n(y)}A${n(rx)} ${n(ry)} 0 1 1 ${n(x - rx)} ${n(y)}Z`;

export const shape = (path: string, fill: string, opacity = 1) =>
  `<path d="${path}" fill="${fill}"${opacity < 1 ? ` fill-opacity="${opacity}"` : ""}/>`;

export const line = (path: string, stroke: string, width = 2, opacity = 1) =>
  `<path d="${path}" fill="none" stroke="${stroke}" stroke-width="${width}"${opacity < 1 ? ` stroke-opacity="${opacity}"` : ""}/>`;

export const rect = (x: number, y: number, width: number, height: number, fill: string, opacity = 1) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(height)}" fill="${fill}"${opacity < 1 ? ` fill-opacity="${opacity}"` : ""}/>`;

/** Moves or turns a drawn piece. */
export const place = (drawing: string, x: number, y: number, turn = 0) =>
  `<g transform="translate(${n(x)} ${n(y)})${turn ? ` rotate(${turn})` : ""}">${drawing}</g>`;

/** Cuts a drawing to a shape. */
export function clipped(path: string, drawing: string): string {
  const id = `k${hash(path + drawing).toString(36)}`;
  return `<clipPath id="${id}"><path d="${path}"/></clipPath><g clip-path="url(#${id})">${drawing}</g>`;
}

/**
 * A solid part such as a cap, collar or stopper: base color, a dark band on the right and a
 * bright one on the left, like a cut-paper cylinder. `half` is the part's half width.
 */
export function solid(path: string, { base, lit, shade }: Material, half: number, x = 0): string {
  return clipped(path, rect(-WIDTH, -HEIGHT, 2 * WIDTH, HEIGHT, base)
    + rect(x + half * 0.38, -HEIGHT, half * 0.7, HEIGHT, shade)
    + rect(x - half * 0.68, -HEIGHT, half * 0.2, HEIGHT, lit));
}

/** Upright grooves across a part, for ribbed caps and fluted glass. */
export function ribs(half: number, top: number, bottom: number, count: number, color: string, opacity = 0.5, x = 0): string {
  const step = (2 * half) / count;
  return Array.from({ length: count - 1 }, (_, i) => rect(x - half + (i + 1) * step - 1, top, 2, bottom - top, color, opacity)).join("");
}

/**
 * Many bottles of one house differ only in the name on the label. So while a bottle is being drawn,
 * its name sets how long the printed bars are. They only ever get shorter, so they stay on the label.
 */
let nameSeed = 0;

export function drawNamed(slug: string, draw: () => Portrait): string {
  nameSeed = hash(slug);
  try {
    return drawPortrait(draw());
  } finally {
    nameSeed = 0;
  }
}

const nameLength = (line: number) => (nameSeed === 0 ? 1 : 1 - ((nameSeed >>> (line * 7)) % 101) / 480);

/** Bars that stand in for the print on a label. `widths` are half widths, from top to bottom. */
export function print(y: number, widths: readonly number[], color = INK, thick = 4, gap = 5, x = 0): string {
  return widths.map((width, i) => [width * nameLength(i), i]).map(([half, i]) => rect(x - half, y + i * (thick + gap), 2 * half, i ? Math.max(2, thick - 1.5) : thick, color)).join("");
}

export interface Portrait {
  /** The outline of the bottle, without the cap. It should stand on y = 0. */
  body: string;
  /** Half the width of the body at its widest. The shadow and shine are sized from it. */
  half: number;
  /** Top of the body. */
  top: number;
  /** The hollow inside, for see-through glass. Leave it out when the bottle is opaque. */
  inner?: string;
  /** Color of the glass, or of the whole bottle when it is opaque. */
  glass: string;
  /** Clear glass is about 0.78; colored or lacquered glass is 0.94 to 1. */
  opacity?: number;
  /** The juice, and how high it reaches. */
  liquid?: string;
  fill?: number;
  /** Drawn behind the body: necks, collars, caps, bows, charms. */
  behind?: string;
  /** Drawn on the body and cut to its outline: labels, facets, plates, patterns. */
  front?: string;
  /** Drawn last and never cut: caps that overlap the body, ribbons, chains. */
  over?: string;
  /** Where the reflected window runs. Turn it off for matte or metal bottles. */
  shine?: string | false;
}

export function drawPortrait(p: Portrait): string {
  const stage = `x="${-WIDTH / 2}" y="${-HEIGHT}" width="${WIDTH}" height="${HEIGHT}"`;
  const surface = p.fill ?? p.top * 0.82;
  const shine = p.shine ?? `M${n(-p.half * 0.74)} ${n(p.top * 0.84)}V${n(p.top * 0.42)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-WIDTH / 2} ${-HEIGHT} ${WIDTH} ${HEIGHT}" width="${n((320 * WIDTH) / HEIGHT)}" height="320">
<defs><clipPath id="o"><path d="${p.body}"/></clipPath>${p.inner ? `<clipPath id="i"><path d="${p.inner}"/></clipPath>` : ""}
<mask id="s" maskUnits="userSpaceOnUse" ${stage}><path d="${p.body}" fill="#fff"/><path d="${p.body}" transform="translate(${-n(p.half * 0.3)} -4)" fill="#000"/></mask>
<mask id="r" maskUnits="userSpaceOnUse" ${stage}><path d="${p.body}" fill="#fff"/><path d="${p.body}" transform="translate(2.5 2.5)" fill="#000"/></mask></defs>
${p.behind ?? ""}
${shape(p.body, p.glass, p.opacity ?? (p.inner ? 0.78 : 1))}
${p.inner ? shape(p.inner, "#ffffff", 0.55) : ""}
${p.inner && p.liquid ? `<g clip-path="url(#i)"><rect x="${-WIDTH / 2}" y="${n(surface)}" width="${WIDTH}" height="${HEIGHT}" fill="${p.liquid}"/><rect x="${-WIDTH / 2}" y="${n(surface)}" width="${WIDTH}" height="4" fill="${mix(p.liquid, "#ffffff", 0.45)}"/></g>` : ""}
${p.front ? `<g clip-path="url(#o)">${p.front}</g>` : ""}
<rect ${stage} fill="${INK}" fill-opacity=".2" mask="url(#s)"/>
<rect ${stage} fill="#fff" fill-opacity="${p.inner ? 0.8 : 0.35}" mask="url(#r)"/>
<g clip-path="url(#o)"><rect x="${-WIDTH / 2}" y="-5" width="${WIDTH}" height="5" fill="${INK}" fill-opacity=".18"/></g>
${shine ? line(shine, "#ffffff", 6, 0.8) : ""}
${p.over ?? ""}
</svg>`;
}

/**
 * One drawn bottle. `sure` says whether the artist found the real bottle described well enough.
 * When it is false the drawing is only a fair guess, and DATA_REVIEW.md lists it.
 */
export interface Drawing { sure: boolean; note?: string; draw: () => Portrait }
export type Drawings = Record<string, Drawing>;
