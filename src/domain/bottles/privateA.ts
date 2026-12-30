import {
  BLACK, box, circle, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  type Portrait, print, rect, shape, solid, STEEL, WOOD,
} from "./kit";

/** Scents of one private line share a bottle, so only the color of the juice changes. No shop picture was found for any of them. */
const shared = (note: string, draw: (juice: string) => Portrait, juices: Record<string, string>): Drawings =>
  Object.fromEntries(Object.entries(juices).map(([slug, juice]): [string, Drawing] => [slug, { sure: false, note, draw: () => draw(juice) }]));

const dark = (color: string) => parseInt(color.slice(1, 3), 16) + parseInt(color.slice(3, 5), 16) + parseInt(color.slice(5, 7), 16) < 345;

/** Dior, La Collection Privée: a plain clear cylinder with a thick base, a paper label and a glossy black cap. */
const dior = (juice: string): Portrait => ({
  body: box(46, -184, 0, 8, 5), half: 46, top: -184, inner: box(39, -176, -15, 5, 3), glass: "#f4f7f8", liquid: juice, fill: -160,
  behind: solid(box(15, -196, -180, 1), STEEL, 15) + solid(box(29, -252, -193, 4, 2), BLACK, 29) + rect(-29, -199, 58, 1.5, STEEL.base),
  front: rect(-29, -118, 58, 50, PAPER) + line("M-26 -115H26V-71H-26Z", "#b9b3ae", 1) + print(-105, [21, 13], INK, 5, 6) + rect(-9, -80, 18, 2, INK),
});

/** Dior, Esprit de Parfum: the same lines, but slimmer, darker and shinier. */
const esprit = (juice: string): Portrait => {
  const glass = mix(juice, "#1b1418", 0.62);
  return {
    body: box(36, -186, 0, 7, 4), half: 36, top: -186, glass,
    behind: solid(box(13, -198, -182, 1), STEEL, 13) + solid(box(25, -256, -195, 4, 2), BLACK, 25) + rect(-25, -201, 50, 1.5, GOLD.base),
    front: rect(-36, -150, 72, 136, mix(juice, glass, 0.45), 0.7) + rect(-14, -186, 6, 186, "#ffffff", 0.12) + print(-104, [23, 15, 19], "#f1e6d6", 5, 6),
  };
};

/** Chanel, Les Exclusifs: a broad slab of clear glass, a white label framed in black and a square black cap. */
const chanel = (juice: string): Portrait => ({
  body: box(56, -176, 0, 4, 4), half: 56, top: -176, inner: box(48, -168, -14, 2, 2), glass: "#f3f6f7", liquid: juice, fill: -156,
  behind: solid(box(16, -188, -172, 1), STEEL, 16) + solid(box(29, -238, -185, 2, 1), BLACK, 29),
  front: rect(-31, -112, 62, 54, INK) + rect(-29.5, -110.5, 59, 51, PAPER) + print(-98, [22, 14, 18], INK, 4.5, 6) + rect(-8, -65, 16, 1.5, INK),
});

interface Slab { cap: Material; plate: Material; cord: string; half?: number; glass?: string }
/** Guerlain, L'Art & La Matière: tall straight glass, a block of a cap with a plate on top, and a cord with a seal at the neck. */
const slab = (juice: string, { cap, plate, cord, half = 43, glass = "#f5f5f0" }: Slab): Portrait => ({
  body: box(half, -180, 0, 4, 4), half, top: -180, inner: box(half - 7, -172, -18, 2, 2), glass, liquid: juice, fill: -160,
  behind: solid(box(16, -198, -176, 1), GOLD, 16) + solid(box(27, -246, -195, 2, 1), cap, 27) + solid(box(28, -253, -245, 2, 1), plate, 28),
  front: print(-66, [half * 0.6, half * 0.36], dark(juice) ? PAPER : INK, 4, 5) + shape(circle(0, -92, 7), GOLD.base) + shape(circle(0, -92, 4), GOLD.lit),
  over: rect(-17, -192, 34, 4, cord) + rect(-17, -187, 34, 2.5, mix(cord, INK, 0.3)) + line("M10 -188L18 -163", cord, 2.5) + shape(circle(19, -159, 7), mix(cord, INK, 0.15)) + shape(circle(19, -159, 3.5), mix(cord, "#ffffff", 0.35)),
});
const matter = (juice: string) => slab(juice, { cap: BLACK, plate: paint(mix(juice, "#8a6a3a", 0.35)), cord: mix(juice, INK, 0.35) });
const extract = (juice: string) => slab(juice, { cap: GOLD, plate: paint(mix(juice, INK, 0.25)), cord: INK, half: 34 });
const water = (juice: string) => slab(juice, { cap: IVORY, plate: paint(mix(juice, "#b9a58c", 0.4)), cord: mix(juice, "#a08a74", 0.5), glass: "#fbfaf6" });

/** Guerlain, Les Absolus d'Orient: tinted glass, with the cap, the label and the pattern around it in gold. */
const absolu = (juice: string): Portrait => {
  const tile = (x: number, y: number) => line(`M${x} ${y - 11}L${x + 11} ${y}L${x} ${y + 11}L${x - 11} ${y}Z`, GOLD.base, 1.5, 0.85);
  const row = (y: number) => [-44, -22, 0, 22, 44].map((x) => tile(x, y)).join("");
  return {
    body: mirrored([[20, -186, 2], [47, -178, 12], [47, 0, 5]]), half: 47, top: -186, glass: juice, opacity: 0.96,
    behind: solid(box(17, -198, -182, 1), GOLD, 17) + solid(box(26, -250, -195, 5, 2), GOLD, 26) + rect(-26, -206, 52, 2, GOLD.shade),
    front: rect(-47, -186, 94, 60, mix(juice, INK, 0.25), 0.55) + row(-150) + row(-128) + row(-18)
      + rect(-30, -104, 60, 58, GOLD.shade) + rect(-28, -102, 56, 54, "#f0cf83") + print(-90, [20, 13, 17], INK, 4.5, 6),
  };
};

/** Guerlain, Les Déserts d'Orient: a slim clear bottle with a wide gold band down one side. */
const desert = (juice: string): Portrait => ({
  body: box(39, -190, 0, 4, 4), half: 39, top: -190, inner: box(32, -182, -15, 2, 2), glass: "#f6f1ea", liquid: juice, fill: -168,
  behind: solid(box(14, -202, -186, 1), GOLD, 14) + solid(box(24, -252, -199, 3, 2), GOLD, 24),
  front: rect(12, -190, 17, 190, GOLD.base) + rect(12, -190, 3, 190, GOLD.lit) + [-160, -132, -104, -76, -48, -20].map((y) => shape(circle(20.5, y, 4), GOLD.shade)).join("") + print(-104, [15, 10], PAPER, 4, 5, -13),
});

/** Guerlain, Les Élixirs Charnels: a rounded bottle with a gold collar and a ball stopper. */
const charnel = (juice: string): Portrait => ({
  body: mirrored([[17, -168, 3], [22, -150, 10], [54, -128, 28], [50, 0, 14]]), half: 54, top: -168, inner: mirrored([[12, -150, 3], [45, -121, 24], [42, -14, 9]]), glass: "#faf4f1", liquid: juice, fill: -122,
  behind: solid(circle(0, -207, 24), GOLD, 24) + solid(box(18, -186, -162, 2), GOLD, 18),
  front: shape(oval(0, -66, 28, 24), PAPER) + line(oval(0, -66, 25, 21), GOLD.base, 1.5) + print(-75, [17, 11], INK, 4.5, 6),
  shine: "M-37 -100V-52",
});

/** Guerlain, Les Parisiens: a glass flask held in a wooden frame. */
const parisien = (juice: string): Portrait => ({
  body: box(56, -184, 0, 4, 3), half: 56, top: -184, glass: WOOD.base, shine: "M-34 -140V-80",
  behind: solid(box(15, -198, -180, 1), GOLD, 15) + solid(box(25, -246, -195, 3, 2), WOOD, 25),
  front: rect(-56, -184, 6, 184, WOOD.lit) + rect(46, -184, 10, 184, WOOD.shade) + rect(-42, -170, 84, 156, "#f4f1e6") + rect(-38, -152, 76, 134, juice) + rect(-38, -152, 76, 4, mix(juice, "#ffffff", 0.45))
    + rect(-24, -106, 48, 42, PAPER) + print(-95, [17, 11, 14], INK, 4, 5),
});

const bee = shape(oval(0, 0, 2.6, 4.2), GOLD.base) + shape(oval(-4, -2, 3.2, 1.8), GOLD.shade) + shape(oval(4, -2, 3.2, 1.8), GOLD.shade);
/** Guerlain, Les Parisiennes: the round-shouldered bee bottle, with its rows of tiles and small bees. */
const parisienne = (juice: string): Portrait => ({
  body: mirrored([[16, -176, 2], [20, -160, 8], [52, -122, 40], [52, 0, 9]]), half: 52, top: -176, inner: mirrored([[11, -160, 3], [44, -116, 34], [44, -14, 6]]), glass: "#f7f7f2", liquid: juice, fill: -130,
  behind: solid(box(18, -186, -168, 2), GOLD, 18) + solid(mirrored([[14, -232, 10], [25, -212, 12], [18, -184, 4]]), GOLD, 25),
  front: [-104, -84, -34, -14].map((y, i) => line(`M-52 ${y + 9}H52`, "#ffffff", 1.5, 0.7) + [-34, -11, 11, 34].map((x) => place(bee, x + (i % 2 ? 4 : 0), y)).join("")).join("")
    + rect(-24, -72, 48, 28, PAPER) + print(-64, [17, 11], INK, 4, 5),
  shine: "M-38 -98V-60",
});

/** Lancôme, Les Grands Crus: a clear block with a gold cap and a drawn emblem over the name. */
const cru = (juice: string): Portrait => {
  const leaf = dark(juice) ? "#f3dfc4" : mix(juice, INK, 0.5);
  const petal = shape(oval(0, -10, 6, 10), leaf);
  return {
    body: box(49, -172, 0, 9, 7), half: 49, top: -172, inner: box(41, -163, -16, 5, 4), glass: "#f8f6f3", liquid: juice, fill: -148,
    behind: solid(box(15, -184, -168, 1), GOLD, 15) + solid(box(26, -240, -181, 4, 2), GOLD, 26),
    front: [0, 60, 120, 180, 240, 300].map((turn) => place(petal, 0, -108, turn)).join("") + shape(circle(0, -108, 5), GOLD.base) + line("M-34 -108H-23M23 -108H34", leaf, 2) + print(-72, [27, 17, 21], dark(juice) ? PAPER : INK, 4.5, 6),
  };
};

/** Lancôme, Absolue Les Parfums: a sleek cylinder with a gold name plate and a rose blown into its base. */
const absolue = (juice: string): Portrait => ({
  body: box(41, -186, 0, 7, 9), half: 41, top: -186, inner: box(35, -179, -32, 5, 5), glass: mix(juice, "#ffffff", 0.7), liquid: juice, fill: -164,
  behind: solid(box(14, -198, -182, 1), GOLD, 14) + solid(box(30, -248, -195, 4, 2), GOLD, 30) + shape(circle(0, -222, 7), GOLD.shade) + shape(circle(-1, -223, 4), GOLD.lit),
  front: rect(-23, -120, 46, 42, GOLD.shade) + rect(-22, -119, 43, 39, GOLD.base) + print(-109, [15, 10, 13], INK, 4, 5)
    + shape(circle(0, -17, 12), mix(juice, "#ffffff", 0.35)) + line("M-8 -17A8 8 0 0 1 8 -17A6 6 0 0 1 -4 -15A4 4 0 0 1 4 -17", mix(juice, INK, 0.3), 2),
});

export const privateA: Drawings = {
  ...shared("The cylinder, the label and the black cap are from general knowledge, and the juice color is a guess.", dior, {
    "dior-balade-sauvage-edp": "#e6edcf",
    "dior-belle-de-jour-edp": "#f6d3cf",
    "dior-bois-talisman-edp": "#e9c27c",
    "dior-cologne-blanche-edp": "#f4f0dc",
    "dior-cologne-royale-edc": "#eef0c4",
    "dior-cuir-cannage-edp": "#c98a4a",
    "dior-cuir-saddle-edp": "#cf9d68",
    "dior-dior-paradise-edp": "#f7dfa0",
    "dior-dioriviera-edp": "#f3b7b4",
    "dior-eau-noire-edp": "#d9b05e",
    "dior-eden-roc-edp": "#cfe6e4",
    "dior-feve-delicieuse-edp": "#d99a4e",
    "dior-grand-bal-edp": "#f3e3a6",
    "dior-granville-edp": "#dfe8b6",
    "dior-happy-hour-edp": "#f2a39c",
    "dior-holy-peony-edp": "#f5b3c3",
    "dior-jasmin-des-anges-edp": "#f8dc94",
    "dior-la-colle-noire-edp": "#f1a9a0",
    "dior-leather-oud-edp": "#a8622f",
    "dior-lucky-edp": "#e4efd2",
    "dior-milly-la-foret-edp": "#f5edd2",
    "dior-mitzah-edp": "#cb7f36",
    "dior-new-look-edp": "#eccf98",
    "dior-new-look-1947-edp": "#f4cfa9",
    "dior-oud-rosewood-edp": "#bf7348",
    "dior-patchouli-imperial-edp": "#b8803d",
    "dior-purple-oud-edp": "#a4577a",
    "dior-rose-gipsy-edp": "#f08f9f",
    "dior-rose-kabuki-edp": "#f9d5da",
    "dior-rose-star-edp": "#f6a8b8",
    "dior-rouge-trafalgar-edp": "#e2374b",
    "dior-sakura-edp": "#fbe0e2",
    "dior-santal-noir-edp": "#dcae7c",
    "dior-souffle-de-soie-edp": "#faeac6",
    "dior-spice-blend-edp": "#c4743b",
    "dior-the-cachemire-edp": "#e9e2b8",
    "dior-tobacolor-edp": "#b5662b",
    "dior-vanilla-diorama-edp": "#efd38c",
    "dior-vetiver-edp": "#d3d79a",
  }),
  ...shared("The house describes a slimmer, darker, shinier version of its private line bottle. The colors and the label are guesses.", esprit, {
    "dior-ambre-nuit-esprit-de-parfum-extrait": "#b5662a",
    "dior-bois-dargent-esprit-de-parfum-extrait": "#c9a25a",
    "dior-gris-dior-esprit-de-parfum-extrait": "#a58a78",
    "dior-jasmin-des-anges-esprit-de-parfum-extrait": "#d6a044",
    "dior-lucky-esprit-de-parfum-extrait": "#93a06a",
    "dior-oud-ispahan-esprit-de-parfum-extrait": "#8a3d22",
    "dior-rouge-trafalgar-esprit-de-parfum-extrait": "#a31a30",
  }),
  ...shared("The slab, the white label and the black cap are from general knowledge, and the juice color is a guess.", chanel, {
    "chanel-1932-edp": "#f3e2a8",
    "chanel-1957-edp": "#f7ecc8",
    "chanel-31-rue-cambon-edp": "#efd596",
    "chanel-28-la-pausa-edp": "#f1ead0",
    "chanel-beige-edp": "#f2d9a0",
    "chanel-bel-respiro-edp": "#dfe5ae",
    "chanel-bois-des-iles-edp": "#e8bd72",
    "chanel-boy-edp": "#ece3bd",
    "chanel-comete-edp": "#f6dfc8",
    "chanel-cuir-de-russie-edp": "#d99c4e",
    "chanel-eau-de-cologne-edt": "#f0f2cb",
    "chanel-gardenia-edp": "#f5f0c0",
    "chanel-jersey-edp": "#e6dfcf",
    "chanel-le-lion-edp": "#dfa03e",
    "chanel-misia-edp": "#f2cdb8",
    "chanel-no-18-edp": "#f0dcb4",
    "chanel-no-22-edp": "#ebcf83",
  }),
  ...shared("The plate on the cap and the cord with its seal are described by the house. The proportions, their colors and the juice are guesses.", matter, {
    "guerlain-angelique-noire-edp": "#d8c27a",
    "guerlain-bois-darmenie-edp": "#d6a566",
    "guerlain-cherry-oud-edp": "#b02a35",
    "guerlain-cruel-gardenia-edp": "#f4e6bd",
    "guerlain-cuir-beluga-edp": "#f3dfb6",
    "guerlain-embruns-dylang-edp": "#f1d169",
    "guerlain-epices-volees-edp": "#c98540",
    "guerlain-feve-gourmande-edp": "#9c5226",
    "guerlain-frenchy-lavande-edp": "#dfe3c2",
    "guerlain-herbes-troublantes-edp": "#d5e2a5",
    "guerlain-iris-ganache-edp": "#ead3a8",
    "guerlain-iris-torrefie-edp": "#ad7a4a",
    "guerlain-jasmin-bonheur-edp": "#f8b48a",
    "guerlain-joyeuse-tubereuse-edp": "#eee9b2",
    "guerlain-musc-outreblanc-edp": "#f8f3e6",
    "guerlain-myrrhe-and-delires-edp": "#e0a860",
    "guerlain-neroli-outrenoir-edp": "#dcc792",
    "guerlain-neroli-plein-sud-edp": "#f3b84c",
    "guerlain-oeillet-pourpre-edp": "#b9545a",
    "guerlain-oud-khol-edp": "#6b4a3c",
    "guerlain-oud-nude-edp": "#e3a98d",
    "guerlain-patchouli-paris-edp": "#c79a5a",
    "guerlain-peche-mirage-edp": "#f59a62",
    "guerlain-rose-barbare-edp": "#efb09a",
    "guerlain-rose-cherie-edp": "#f7b9c4",
    "guerlain-santal-pao-rosa-edp": "#d58d6a",
  }),
  ...shared("Drawn as a smaller version of the line's bottle. The gold cap, the cord and the juice color are guesses.", extract, {
    "guerlain-bergamote-fantastico-extrait-11-extrait": "#dfc95a",
    "guerlain-iris-pallida-extrait-6-extrait": "#d9cfe0",
    "guerlain-jasmin-grandiflorum-extrait-30-extrait": "#f0c56a",
    "guerlain-rose-centifolia-extrait-1-extrait": "#e06f7c",
    "guerlain-tonka-sarrapia-extrait-75-extrait": "#a8602c",
    "guerlain-vanille-planifolia-extrait-21-extrait": "#c98c3c",
  }),
  ...shared("Drawn on the line's usual bottle. The pale cap, the cord and the juice color are guesses.", water, {
    "guerlain-eau-de-cashmere-edt": "#e8d8c4",
    "guerlain-eau-de-coton-edt": "#f7f4ea",
    "guerlain-eau-de-lingerie-edt": "#f6dcd8",
    "guerlain-eau-de-popeline-edt": "#f8e2ac",
    "guerlain-eau-de-tulle-edp": "#f9e6e6",
  }),
  ...shared("A colored bottle with a gold cap and label is described for this line. The pattern, the shape and most colors are guesses.", absolu, {
    "guerlain-ambre-eternel-edp": "#c8742a",
    "guerlain-bois-mysterieux-edp": "#4f6b4c",
    "guerlain-cuir-intense-edp": "#6e2f22",
    "guerlain-encens-mythique-edp": "#777a80",
    "guerlain-epices-exquises-edp": "#a5642f",
    "guerlain-musc-noble-edp": "#e4cdbd",
    "guerlain-oud-essentiel-edp": "#3b2a26",
    "guerlain-patchouli-ardent-edp": "#7d3d4a",
    "guerlain-santal-royal-edp": "#d9a13c",
  }),
  ...shared("The whole bottle is a guess.", desert, {
    "guerlain-rose-nacree-du-desert-edp": "#c9606a",
  }),
  ...shared("The whole bottle is a guess.", charnel, {
    "guerlain-boise-torride-edp": "#e2a47c",
    "guerlain-chypre-fatal-edp": "#f0b8a0",
    "guerlain-floral-romantique-edp": "#f7dfa8",
    "guerlain-french-kiss-edp": "#f49fb4",
    "guerlain-oriental-brulant-edp": "#e6a24e",
  }),
  ...shared("The wooden frame is from general knowledge. The proportions and the juice color are guesses.", parisien, {
    "guerlain-arsene-lupin-dandy-edp": "#c7a05a",
    "guerlain-derby-edt": "#cfae55",
    "guerlain-lame-dun-heros-edt": "#dcd38a",
  }),
  ...shared("The bee bottle is known, but which edition this scent came in, and its colors, are guesses.", parisienne, {
    "guerlain-quand-vient-la-pluie-edp": "#d9d3ea",
    "guerlain-sous-le-vent-edt": "#d6d98c",
    "guerlain-vega-edt": "#f1d58c",
  }),
  ...shared("The gold cap is described by the house. The emblem, the shape and the juice color are guesses.", cru, {
    "lancome-figues-and-agrumes-edp": "#cfe0a4",
    "lancome-iris-dragees-edp": "#e3d2e6",
    "lancome-jasmins-marzipane-edp": "#f7e2ae",
    "lancome-lautre-oud-edp": "#8e4a26",
    "lancome-lavandes-trianon-edp": "#c9bfe4",
    "lancome-magnolia-rosae-edp": "#f8d6d2",
    "lancome-oranges-bigarades-edp": "#f6a94a",
    "lancome-oud-ambroisie-edp": "#c8822e",
    "lancome-oud-bouquet-edp": "#a4483a",
    "lancome-parfait-de-roses-edp": "#f29aa8",
    "lancome-patchouli-aromatique-edp": "#a9a062",
    "lancome-peut-etre-edp": "#f4c6b4",
    "lancome-pivoines-printemps-edp": "#f7a9bd",
    "lancome-roses-berberanza-edp": "#d9566a",
    "lancome-santal-kardamon-edp": "#d8a46c",
    "lancome-tubereuses-castane-edp": "#e9cf9e",
  }),
  ...shared("The cylinder, the gold plate, the gold cap and the rose in the base are described in the trade press. The colors are guesses.", absolue, {
    "lancome-1001-roses-edp": "#f6b3c0",
    "lancome-6am-rose-edp": "#f9d9dc",
    "lancome-absolue-le-parfum-edp": "#f3a3a6",
    "lancome-absolue-oud-bouquet-edp": "#8f2f3a",
    "lancome-forbidden-rose-edp": "#c22a5a",
    "lancome-hell-of-a-rose-edp": "#b7776a",
    "lancome-hidden-by-a-rose-edp": "#a9455e",
    "lancome-hot-as-rose-edp": "#f0776c",
    "lancome-i-flamed-a-rose-edp": "#d8502f",
    "lancome-not-your-rose-edp": "#d5c4d6",
    "lancome-rose-from-the-dark-edp": "#6e1f33",
    "lancome-rose-on-the-moon-edp": "#e8c3b2",
    "lancome-rose-or-die-edp": "#8b4a48",
    "lancome-storm-and-roses-edp": "#a96a94",
  }),
};
