import { hash } from "./hash";
import { GROUP_COLORS, groupsOf } from "./palette";

/**
 * Original abstract bottles, drawn from a fragrance's slug. The same slug always
 * gives the same bottle. Returned as an SVG string so the pages and the shared
 * images (which can't render React components) use the same drawing.
 */

/** Width divided by height. The drawing is cropped so every bottle stands exactly on its bottom edge. */
export const BOTTLE_ASPECT = 104 / 135;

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

const CAPS = [
  ["#43344f", "#1d1226"], ["#ffe3a1", "#c08a2c"], ["#ffffff", "#c9c2d4"], ["#d9dbe6", "#8b8ca3"],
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
  const top = pick.between(56, 78);
  const width = pick.between(31, 43);
  const body = pick.from(BODIES)(width, top);
  const [capLight, capDeep] = pick.from(CAPS);
  const fill = pick.between(top + 10, top + 24);
  const neckY = top - 7;
  const cap = pick.from(CAP_SHAPES)(neckY, pick.between(11, 16));
  // The bottle stands on its first color, so the liquid takes the second to stay visible.
  const [first, second] = groupsOf(slug);
  const { light, deep } = GROUP_COLORS[second === first ? first : second];
  const label = pick.from([
    "",
    `<rect x="44" y="104" width="32" height="24" rx="1.5" fill="#fff"/><path d="M50 113h20M54 119h12" stroke="#1d1226" stroke-width="2"/>`,
    `<circle cx="60" cy="116" r="13" fill="#fff"/><circle cx="60" cy="116" r="5" fill="#1d1226"/>`,
    `<rect x="52" y="98" width="16" height="36" rx="8" fill="#1d1226"/><path d="M60 106v20" stroke="#fff" stroke-width="2"/>`,
    `<path d="M46 112h28M46 118h28M46 124h16" stroke="#fff" stroke-width="2.4"/>`,
  ]);

  // Light comes from the upper left: bright streak on the left, shade on the right, thick glass at the foot.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 18 104 135" width="${Math.round(320 * BOTTLE_ASPECT)}" height="320">
<defs>
<linearGradient id="l" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
<linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${capLight}"/><stop offset="1" stop-color="${capDeep}"/></linearGradient>
<linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="${deep}" stop-opacity="0"/><stop offset="1" stop-color="${deep}" stop-opacity=".55"/></linearGradient>
<clipPath id="b"><path d="${body}"/></clipPath>
<clipPath id="i"><path d="${body}" transform="translate(60 100) scale(.86 .9) translate(-60 -100)"/></clipPath>
</defs>
<rect x="53" y="${neckY - 1}" width="14" height="10" fill="${capDeep}"/>
<g fill="url(#c)">${cap}</g>
<path d="${body}" fill="#fff" fill-opacity=".62"/>
<g clip-path="url(#i)">
<rect x="0" y="${fill}" width="120" height="${152 - fill}" fill="url(#l)"/>
<ellipse cx="60" cy="${fill}" rx="${width}" ry="3" fill="${light}"/>
</g>
<g clip-path="url(#b)">
<rect x="${60 - width}" y="0" width="${2 * width}" height="160" fill="url(#s)"/>
<rect x="${60 - width + 7}" y="${top + 8}" width="5" height="${128 - top}" rx="2.5" fill="#fff" opacity=".75"/>
<rect x="${60 - width + 15}" y="${top + 8}" width="2" height="${100 - top}" rx="1" fill="#fff" opacity=".5"/>
</g>
${label}
<path d="${body}" fill="none" stroke="${deep}" stroke-opacity=".45" stroke-width="1.2"/>
</svg>`;
}

export function bottleDataUri(slug: string): string {
  return `data:image/svg+xml,${encodeURIComponent(bottleSvg(slug))}`;
}
