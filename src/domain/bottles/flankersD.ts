import { BLACK, box, circle, CRYSTAL, type Drawing, type Drawings, GOLD, INK, line, mirrored, mix, polygon, type Portrait, print, rect, ROSE_GOLD, shape, solid, STEEL } from "./kit";
import { vuitton } from "./nicheA";
import { bottle } from "./velixir";

const velixir = (upper: string, lower: string, metal = GOLD): Drawing => ({ sure: true, draw: () => bottle(upper, lower, metal) });

/** Tall amber glass with cuts that fan out from a pale diamond label, under a big clear cut cap. */
function royalBlend(): Portrait {
  const juice = "#d9832a", deep = "#8f4310";
  const cuts = Array.from({ length: 20 }, (_, i) => {
    const angle = (i * Math.PI) / 10 + 0.08, x = Math.cos(angle), y = Math.sin(angle);
    return shape(polygon([[x * 30, -86 + y * 36, 1], [x * 58 - y * 5, -86 + y * 66 + x * 5, 2], [x * 84, -86 + y * 100, 1], [x * 58 + y * 5, -86 + y * 66 - x * 5, 2]]), i % 2 ? deep : "#ffd48a", i % 2 ? 0.55 : 0.75);
  }).join("");
  const cap = box(48, -262, -178, 4, 3);
  return {
    body: box(52, -178, 0, 7, 9), half: 52, top: -178, inner: box(46, -172, -14, 6), glass: "#f4e3cf", liquid: juice, fill: -166,
    front: cuts + shape(polygon([[0, -128, 2], [33, -86, 2], [0, -44, 2], [-33, -86, 2]]), "#fffaf0") + print(-94, [15, 13], "#5c3a1c", 4, 5),
    over: solid(cap, CRYSTAL, 48) + [-32, -12, 12, 32].map((x) => shape(polygon([[x, -258, 0], [x + 8, -220, 0], [x, -182, 0], [x - 8, -220, 0]]), x % 24 ? "#ffffff" : CRYSTAL.shade, 0.7)).join("") + rect(-48, -183, 96, 5, GOLD.base),
    shine: "M-45 -150V-110",
  };
}

/** A tall black slab with rounded shoulders, big gold blocks on the front and a domed black cap. */
function affection(): Portrait {
  const block = (x: number, y: number) => rect(x, y, 22, 34, GOLD.base) + rect(x, y, 5, 34, GOLD.lit) + rect(x + 9, y + 10, 5, 14, "#15131a");
  return {
    body: box(50, -198, 0, 12, 6), half: 50, top: -198, glass: "#15131a",
    behind: solid(box(33, -206, -194, 2), GOLD, 33) + solid("M-36 -204V-226C-36 -250 -18 -262 0 -262C18 -262 36 -250 36 -226V-204Z", BLACK, 36),
    front: print(-176, [24], GOLD.lit, 5) + block(-27, -148) + block(5, -148) + block(-27, -104) + block(5, -104) + print(-46, [18, 12], GOLD.base, 3, 5),
  };
}

/** A plain cream block with a black label and a short black cap. */
function navaSol(): Portrait {
  const cream = "#eee6d3";
  return {
    body: box(74, -154, 0, 5, 6), half: 74, top: -154, glass: cream,
    behind: solid(box(21, -166, -150, 1), GOLD, 21) + solid(box(29, -228, -162, 3, 2), BLACK, 29),
    front: line(box(67, -147, -8, 4), mix(cream, "#7c6a4a", 0.3), 1.5) + rect(-41, -120, 82, 84, "#19161c") + print(-98, [22, 16], GOLD.lit, 7, 6) + print(-52, [17], GOLD.base, 3),
  };
}

/** A slim smoked column. Two silver wings fold around it from the sides to a round black badge. */
function itqanNoir(): Portrait {
  const wing = (side: number) => Array.from({ length: 7 }, (_, i) => shape(polygon([
    [side * 44, -132 + i * 14, 2], [side * (36 - i * 1.5), -112 + i * 13, 5], [side * (9 + i), -40 + i * 3, 4], [side * 44, -92 + i * 14, 2],
  ]), i % 2 ? STEEL.base : "#eef0f5") + line(`M${side * 42} ${-126 + i * 14}L${side * (12 + i)} ${-40 + i * 3}`, STEEL.shade, 1, 0.7)).join("");
  return {
    body: mirrored([[33, -204, 3], [42, -140, 14], [38, 0, 5]]), half: 42, top: -204, glass: "#37343d",
    behind: solid(mirrored([[27, -264, 5], [32, -202, 2]]), STEEL, 31),
    front: rect(-20, -204, 40, 130, "#211e27") + line("M-20 -204V-90M20 -204V-90", "#8b8894", 1.5, 0.6) + wing(-1) + wing(1) + rect(-44, -24, 88, 24, "#19161d")
      + shape(circle(0, -52, 19), STEEL.shade) + shape(circle(0, -52, 16.5), "#19161d") + print(-55, [11], STEEL.lit, 5) + print(-18, [15, 9], STEEL.lit, 4, 3),
    shine: "M-28 -186V-150",
  };
}

export const flankersD: Drawings = {
  "french-avenue-royal-blend-extrait": { sure: true, draw: royalBlend },
  "lattafa-affection-edp": { sure: true, note: "The big gold letters are drawn as plain blocks.", draw: affection },
  ...Object.fromEntries(Object.entries({ "coeur-battant": "#f7d3c4", "ink-mark": "#d9c9a6", "moon-tale": "#f6c9d3" }).map(([name, liquid]): [string, Drawing] =>
    [`louis-vuitton-${name}-edp`, { sure: false, note: "The house bottle is known; the color of the juice is a guess.", draw: () => vuitton({ glass: "#ffffff", liquid }, INK) }])),
  "rayhaan-nava-sol-edp": { sure: true, draw: navaSol },
  "velixir-ares-edp": velixir("#e9ecef", "#c9ced4"),
  "velixir-comus-extrait": velixir("#f1f1ec", "#dcd6a0", ROSE_GOLD),
  "velixir-ether-extrait": velixir("#eef0f2", "#b9bdc4", ROSE_GOLD),
  "velixir-narcisus-edp": velixir("#17161a", "#2c2a30"),
  "velixir-orpheus-extrait": velixir("#f1efec", "#cf9f86", ROSE_GOLD),
  "velixir-panacea-extrait": velixir("#f0ecec", "#a8405c", ROSE_GOLD),
  "zimaya-itqan-noir-edp": { sure: true, draw: itqanNoir },
};
