/**
 * Original abstract bottles, drawn from a fragrance's slug. The same slug always
 * gives the same bottle. Returned as an SVG string so the pages and the shared
 * images (which can't render React components) use the same drawing.
 */

/** Width divided by height. The drawing is cropped so every bottle stands exactly on its bottom edge. */
export const BOTTLE_ASPECT = 104 / 135;

/** FNV-1a: small, fast, and spreads similar slugs far apart. */
function hash(text: string): number {
  let value = 0x811c9dc5;
  for (const char of text) {
    value ^= char.codePointAt(0)!;
    value = Math.imul(value, 0x01000193);
  }
  return value >>> 0;
}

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
    between: (low: number, high: number) => Math.round(low + next() * (high - low)),
  };
}


/** Each body is drawn around x = 60 and stands on y = 152. */
const BODIES: readonly ((width: number, top: number) => string)[] = [
  // Slab
  (w, t) => `M${60 - w} ${t + 5}q0-5 5-5h${2 * w - 10}q5 0 5 5V147q0 5-5 5H${65 - w}q-5 0-5-5Z`,
  // Dome
  (w, t) => `M${60 - w} ${t + w}a${w} ${w} 0 0 1 ${2 * w} 0V147q0 5-5 5H${65 - w}q-5 0-5-5Z`,
  // Pebble
  (w, t) => `M60 ${t}C${60 + w * 1.25} ${t} ${60 + w * 1.25} 152 ${60 + w * 0.55} 152H${60 - w * 0.55}C${60 - w * 1.25} 152 ${60 - w * 1.25} ${t} 60 ${t}Z`,
  // Taper, wide at the foot
  (w, t) => `M${60 - w * 0.55} ${t}H${60 + w * 0.55}L${60 + w} 146q1 6-5 6H${65 - w}q-6 0-5-6Z`,
  // Facet
  (w, t) => `M${60 - w * 0.6} ${t}H${60 + w * 0.6}L${60 + w} ${t + 18}V138L${60 + w * 0.75} 152H${60 - w * 0.75}L${60 - w} 138V${t + 18}Z`,
  // Waist
  (w, t) => `M${60 - w * 0.8} ${t}H${60 + w * 0.8}C${60 + w * 1.05} ${t + 30} ${60 + w * 0.6} ${t + 38} ${60 + w} 146q0 6-6 6H${66 - w}q-6 0-6-6C${60 - w * 0.6} ${t + 38} ${60 - w * 1.05} ${t + 30} ${60 - w * 0.8} ${t}Z`,
];

const LIQUIDS = [
  ["#ffcf7a", "#c9731f"], ["#ffb089", "#a83f2b"], ["#f3e2b0", "#b89545"], ["#b9dccb", "#3f7f6d"],
  ["#f2b8c0", "#9c4358"], ["#c6d3ef", "#4b5f94"], ["#e0a35c", "#6b2f14"], ["#d9c2e6", "#6d4a86"],
] as const;

const CAPS = [
  ["#e9c98d", "#8a5a26"], ["#8d7a72", "#43332d"], ["#efe5d6", "#a8957e"], ["#a9674a", "#4f2415"],
] as const;

type CapDrawer = (y: number, width: number) => string;
const CAP_SHAPES: readonly CapDrawer[] = [
  (y, w) => `<rect x="${60 - w}" y="${y - 24}" width="${2 * w}" height="24" rx="2"/>`,
  (y, w) => `<circle cx="60" cy="${y - w}" r="${w}"/>`,
  (y, w) => `<path d="M${60 - w} ${y}L${60 - w * 0.6} ${y - 26}H${60 + w * 0.6}L${60 + w} ${y}Z"/>`,
  (y, w) => `<path d="M${60 - w} ${y}V${y - 10}a${w} ${w * 1.1} 0 0 1 ${2 * w} 0V${y}Z"/>`,
  (y, w) => `<rect x="${60 - w * 1.4}" y="${y - 12}" width="${w * 2.8}" height="12" rx="2"/><rect x="${60 - w * 0.6}" y="${y - 24}" width="${w * 1.2}" height="13" rx="2"/>`,
];

export function bottleSvg(slug: string): string {
  const pick = picker(hash(slug));
  const top = pick.between(56, 82);
  const width = pick.between(27, 41);
  const body = pick.from(BODIES)(width, top);
  const [light, deep] = pick.from(LIQUIDS);
  const [capLight, capDeep] = pick.from(CAPS);
  const fill = pick.between(top + 14, top + 34);
  const neckY = top - 7;
  const cap = pick.from(CAP_SHAPES)(neckY, pick.between(10, 15));
  const mark = pick.from([
    "",
    `<rect x="48" y="112" width="24" height="16" fill="#fff6e6" opacity=".55"/>`,
    `<circle cx="60" cy="118" r="10" fill="none" stroke="#fff6e6" stroke-width="1.5" opacity=".6"/>`,
    `<path d="M46 116h28M46 121h28" stroke="#fff6e6" stroke-width="1.5" opacity=".55"/>`,
  ]);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 18 104 135" width="${Math.round(320 * BOTTLE_ASPECT)}" height="320">
<defs>
<linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
<linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${capLight}"/><stop offset="1" stop-color="${capDeep}"/></linearGradient>
<clipPath id="b"><path d="${body}"/></clipPath>
</defs>
<rect x="53" y="${neckY - 1}" width="14" height="10" fill="${capDeep}"/>
<g fill="url(#c)">${cap}</g>
<path d="${body}" fill="#fff1dc" fill-opacity=".2"/>
<g clip-path="url(#b)">
<rect x="0" y="${fill}" width="120" height="${152 - fill}" fill="url(#l)"/>
<rect x="0" y="${fill}" width="120" height="2" fill="#fff6e6" opacity=".5"/>
<rect x="${60 - width + 6}" y="0" width="5" height="160" fill="#fff" opacity=".28"/>
<rect x="0" y="147" width="120" height="5" fill="#000" opacity=".18"/>
</g>
${mark}
<path d="${body}" fill="none" stroke="#fff1dc" stroke-opacity=".5" stroke-width="1.5"/>
</svg>`;
}

export function bottleDataUri(slug: string): string {
  return `data:image/svg+xml,${encodeURIComponent(bottleSvg(slug))}`;
}
