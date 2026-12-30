import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, oval, paint, PAPER, place, polygon,
  type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL, WOOD,
} from "./kit";

/** Scents of one line share a bottle, so only colors and small parts change. None of these was compared with a picture. */
const family = <Facts>(house: string, end: string, note: string, draw: (facts: Facts) => Portrait, scents: Record<string, Facts>): Drawings =>
  Object.fromEntries(Object.entries(scents).map(([scent, facts]) => [`${house}-${scent}-${end}`, { sure: false, note, draw: () => draw(facts) }]));

const dark = (color: string) => parseInt(color.slice(1, 3), 16) + parseInt(color.slice(3, 5), 16) + parseInt(color.slice(5, 7), 16) < 345;
const inkOn = (color: string) => (dark(color) ? PAPER : INK);
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
/** Woven leather strips, cut into the glass as short slanted strokes. */
const weave = (half: number, top: number, bottom: number, color: string, opacity: number) =>
  range(Math.floor((bottom - top) / 14)).map((row) => {
    const y = top + row * 14;
    return line(range(Math.floor((2 * half) / 14)).map((i) => (row % 2 ? `M${-half + i * 14} ${y}l12 12` : `M${-half + i * 14 + 12} ${y}l-12 12`)).join(""), color, 4, opacity);
  }).join("");

/** Dolce & Gabbana, Velvet Collection: heavy square glass, a gold plate and a tall stopper wrapped in velvet. */
const velvet = ([juice, cloth]: readonly [string, string]): Portrait => ({
  body: box(48, -168, 0, 5, 4), half: 48, top: -168, inner: box(40, -160, -18, 3, 3), glass: "#f5f4f1", liquid: juice, fill: -146,
  behind: solid(box(17, -182, -164, 1), GOLD, 17) + shape(box(33, -246, -180, 3, 2), cloth) + rect(-33, -246, 8, 66, "#ffffff", 0.14) + rect(16, -246, 17, 66, INK, 0.22)
    + rect(-33, -186, 66, 5, GOLD.base),
  front: rect(-27, -108, 54, 48, GOLD.shade) + rect(-25.5, -106.5, 51, 45, "#eac268") + print(-95, [17, 12, 15], INK, 4, 6),
});

/** Atelier Versace: couture pleats in the glass and a heavy gold cap with a round medal. Deep scents come in black glass. */
const atelier = ([juice, black]: readonly [string, boolean]): Portrait => {
  const pleat = black ? "#6b6472" : "#b9c4cb";
  return {
    body: mirrored([[34, -180, 8], [52, -150, 14], [46, -80, 40], [54, 0, 5]]), half: 53, top: -180, glass: black ? mix(juice, "#151017", 0.85) : "#f3f6f7",
    ...(black ? {} : { inner: mirrored([[28, -170, 6], [44, -146, 12], [39, -80, 40], [46, -15, 4]]), liquid: juice, fill: -148 }),
    behind: solid(box(18, -194, -176, 1), GOLD, 18) + solid(box(32, -240, -190, 6, 3), GOLD, 32) + solid(oval(0, -241, 27, 9), GOLD, 27),
    front: [-40, -28, -16, 16, 28, 40].map((x) => line(`M${x * 0.6} -182Q${x * 1.1} -120 ${x * 0.85} -80T${x * 1.15} 0`, pleat, 2.5, 0.7)).join("") + print(-92, [22, 15], black ? GOLD.base : GOLD.shade, 4.5, 6),
    over: shape(circle(0, -215, 15), GOLD.shade) + shape(circle(0, -215, 12.5), GOLD.lit) + shape(circle(0, -215, 8), GOLD.base),
    shine: "M-37 -145V-105",
  };
};

/** Burberry Signatures: a plain upright bottle, a leather knot at the neck and a smooth round-edged cap. */
const signature = ([juice, knot, cap = BLACK]: readonly [string, string, Material?]): Portrait => ({
  body: box(45, -176, 0, 14, 6), half: 45, top: -176, inner: box(38, -168, -15, 10, 4), glass: "#f4f3ef", liquid: juice, fill: -150,
  behind: solid(box(15, -194, -172, 1), GOLD, 15) + solid(box(26, -244, -190, 7, 3), cap, 26),
  front: rect(-27, -106, 54, 56, PAPER) + print(-94, [19, 13, 16], INK, 4.5, 6) + rect(-27, -56, 54, 2, "#c9a77a"),
  over: rect(-18, -188, 36, 6, knot) + place(shape(box(4, -30, 0, 2), knot), -3, -156, 14) + place(shape(box(4, -26, 0, 2), mix(knot, INK, 0.25)), 5, -160, -16) + shape(oval(0, -185, 8, 6.5), mix(knot, "#ffffff", 0.18)),
});

/** Balenciaga: the ridged flacon of the 1947 Le Dix, with a round glass stopper tied with a ribbon. */
const leDix = ([juice, bow]: readonly [string, string]): Portrait => ({
  body: mirrored([[24, -170, 6], [54, -156, 14], [54, 0, 7]]), half: 54, top: -170, inner: mirrored([[20, -162, 5], [47, -149, 11], [47, -14, 5]]), glass: "#eef2f3", liquid: juice, fill: -142,
  behind: solid(box(14, -192, -166, 1), CRYSTAL, 14) + solid(circle(0, -218, 29), CRYSTAL, 29) + shape(circle(-9, -227, 7), "#ffffff", 0.85),
  front: ribs(54, -170, 0, 12, "#8d99a3", 0.42) + rect(-30, -100, 60, 40, PAPER) + print(-89, [20, 13], INK, 4.5, 7),
  over: rect(-16, -188, 32, 6, bow) + shape("M-2 -185L-27 -197Q-31 -185 -27 -173Z", bow) + shape("M2 -185L27 -197Q31 -185 27 -173Z", mix(bow, INK, 0.2))
    + line("M-2 -184L-12 -158M2 -184L13 -156", bow, 4) + shape(circle(0, -185, 5), mix(bow, "#ffffff", 0.22)),
});

const MARBLE = { green: ["#23493b", "#7fa892"], black: ["#1d1a20", "#d9d3cc"] } as const;
/** Bottega Veneta, 2024: uneven blown glass with bubbles, a turned wooden cap and a slab of marble under it. */
const murano = ([juice, stone]: readonly [string, keyof typeof MARBLE]): Portrait => {
  const [slab, vein] = MARBLE[stone];
  return {
    body: polygon([[-26, -190, 14], [22, -192, 14], [44, -152, 26], [40, -104, 30], [50, -52, 26], [40, -20, 12], [-42, -20, 12], [-50, -62, 28], [-38, -110, 30], [-46, -150, 24]]),
    half: 48, top: -192, glass: mix(juice, "#ffffff", 0.35), opacity: 0.92,
    behind: solid(box(13, -204, -186, 1), GOLD, 13) + solid(mirrored([[17, -252, 9], [24, -228, 12], [19, -200, 3]]), WOOD, 23) + solid(box(58, -22, 0, 3, 2), paint(slab), 58)
      + line("M-52 -5L-30 -14L-12 -7M6 -16L30 -5L50 -13", vein, 1.5, 0.8),
    front: shape("M-60 -120Q0 -140 60 -112V-20H-60Z", juice, 0.8) + [[-22, -150, 4], [14, -164, 3], [24, -128, 5], [-8, -118, 3], [-28, -84, 5], [18, -78, 3.5], [30, -46, 4], [-6, -44, 4.5]].map(([x, y, r]) => shape(circle(x, y, r), "#ffffff", 0.55)).join("")
      + line("M-46 -60Q0 -84 50 -52", "#ffffff", 2, 0.4),
    shine: "M-32 -152Q-34 -140 -27 -126",
  };
};

/** Bottega Veneta, Alta: glass pressed with the house's leather weave, a gold ring and a tapered wooden cap. */
const alta = ([juice, wood]: readonly [string, string]): Portrait => ({
  body: mirrored([[24, -184, 10], [47, -140, 30], [50, 0, 12]]), half: 50, top: -184, glass: mix(juice, "#ffffff", 0.22), opacity: 0.95,
  behind: solid(box(16, -198, -180, 1), GOLD, 16) + solid(mirrored([[15, -256, 5], [22, -196, 3]]), paint(wood), 20) + rect(-21, -201, 42, 4, GOLD.base),
  front: weave(56, -108, 4, mix(juice, INK, 0.3), 0.45) + weave(55, -106, 4, "#ffffff", 0.22) + rect(-60, -112, 120, 2, "#ffffff", 0.35),
  shine: "M-27 -152L-36 -126",
});

/** Bottega Veneta, Parco Palladiano: a rounded carafe with a woven pattern low in the glass and a soft leather-colored cap. */
const parco = ([juice, cap]: readonly [string, string]): Portrait => ({
  body: mirrored([[19, -186, 5], [23, -158, 14], [56, -122, 34], [56, 0, 22]]), half: 56, top: -186, inner: mirrored([[14, -180, 4], [17, -154, 14], [49, -118, 30], [49, -11, 17]]),
  glass: "#f1f4f0", liquid: juice, fill: -126,
  behind: solid(box(15, -198, -182, 1), STEEL, 15) + solid(box(23, -244, -195, 6, 3), paint(cap), 23),
  front: weave(56, -50, 6, mix(juice, INK, 0.35), 0.35) + print(-92, [20, 13], inkOn(juice), 4, 6),
  shine: "M-42 -104V-72",
});

/** Valentino, Anatomy of Dreams: a heavy clear block, a studded glass cap, a fabric label and one stud at the foot in the juice's color. */
const dreams = ([juice, stud]: readonly [string, string]): Portrait => {
  const point = (x: number, y: number, r: number, color: string) => shape(`M${x - r} ${y}L${x} ${y - r}L${x + r} ${y}L${x} ${y + r}Z`, color) + shape(`M${x - r} ${y}L${x} ${y - r}V${y}Z`, "#ffffff", 0.6) + shape(`M${x + r} ${y}L${x} ${y + r}V${y}Z`, INK, 0.2);
  return {
    body: box(50, -166, 0, 4, 4), half: 50, top: -166, inner: box(41, -157, -34, 3, 3), glass: "#f3f6f8", liquid: juice, fill: -140,
    behind: solid(box(16, -180, -162, 1), GOLD, 16) + solid(box(34, -234, -177, 3, 2), CRYSTAL, 34) + [-220, -204, -188].map((y) => [-22, 0, 22].map((x) => point(x, y, 8, "#c4d3df")).join("")).join(""),
    front: rect(-26, -118, 52, 42, "#fbf6ea") + line("M-24 -116H24V-78H-24Z", "#cdbfa6", 1.2) + print(-106, [18, 12], INK, 4.5, 7) + point(0, -17, 10, stud),
  };
};

/** Fendi: an arch cut deep into the glass and a black cap on a brass ring. */
const arch = ([juice, deep]: readonly [string, string]): Portrait => ({
  body: box(47, -178, 0, 5, 4), half: 47, top: -178, inner: box(40, -170, -14, 3, 3), glass: "#f5f3ee", liquid: juice, fill: -158,
  behind: solid(box(17, -190, -174, 1), GOLD, 17) + solid(box(30, -240, -188, 5, 2), BLACK, 30) + rect(-30, -196, 60, 7, GOLD.base) + rect(12, -196, 18, 7, GOLD.shade) + shape(circle(0, -218, 8), "#4a4152"),
  front: shape("M-27 0V-108A27 27 0 0 1 27 -108V0Z", deep, 0.55) + shape("M-20 0V-107A20 20 0 0 1 20 -107V0Z", mix(juice, "#ffffff", 0.35), 0.85) + line("M-27 0V-108A27 27 0 0 1 27 -108V0", "#ffffff", 2, 0.7)
    + print(-84, [13, 9], INK, 4, 6),
});

interface Facet { glass: string; label?: string; clear?: boolean }
/** Balmain, Les Éternels: a diamond-like block from 1946 with the label folded over its middle edge, in black and gold. */
const eternal = ({ glass, label = "#e6bd5c", clear }: Facet): Portrait => ({
  body: mirrored([[30, -178, 3], [54, -142, 4], [54, -26, 4], [40, 0, 3]]), half: 54, top: -178, glass, opacity: clear ? 0.8 : 1,
  behind: solid(box(15, -192, -174, 1), GOLD, 15) + solid(mirrored([[22, -246, 3], [30, -226, 2], [24, -189, 2]]), BLACK, 28) + rect(-24, -194, 48, 5, GOLD.base),
  front: shape("M0 -178H-60V0H0Z", "#ffffff", 0.12) + shape("M0 -178H30L54 -142L0 -128Z", INK, 0.14) + shape("M0 -178H-30L-54 -142L0 -128Z", "#ffffff", 0.16) + line("M0 -178V0M-54 -142L0 -128L54 -142M-54 -26L0 -14L54 -26", clear ? "#a9b6bf" : GOLD.base, 1.5, 0.8)
    + shape("M-34 -108L0 -100L34 -108V-54L0 -46L-34 -54Z", label) + shape("M0 -100L34 -108V-54L0 -46Z", INK, 0.16) + print(-86, [21, 14, 18], inkOn(label), 4, 6),
});

/** Herrera Confidential: cut lacquered glass in one jewel color with gold trim. */
const confidential = ([glass, cap = BLACK]: readonly [string, Material?]): Portrait => ({
  body: mirrored([[34, -180, 3], [48, -162, 3], [48, -18, 3], [36, 0, 3]]), half: 48, top: -180, glass,
  behind: solid(box(17, -194, -176, 1), GOLD, 17) + solid(mirrored([[23, -246, 3], [29, -236, 2], [29, -190, 2]]), cap, 29) + rect(-29, -197, 58, 5, GOLD.base),
  front: shape("M-48 -162L-34 -146V-34L-48 -18Z", "#ffffff", 0.2) + shape("M48 -162L34 -146V-34L48 -18Z", INK, 0.28) + shape("M-34 -180H34L48 -162L34 -146H-34L-48 -162Z", "#ffffff", 0.13) + shape("M-34 -34H34L48 -18L36 0H-36L-48 -18Z", INK, 0.16)
    + line("M-34 -146H34V-34H-34Z", GOLD.base, 1.8) + print(-104, [22, 15], dark(glass) ? GOLD.lit : INK, 5, 7) + rect(-9, -70, 18, 2, GOLD.base),
  shine: "M-27 -138V-114",
});
/** The Herrera eaux de toilette: the same cut shape in clear glass. */
const confidentialWater = ([juice, cap]: readonly [string, string]): Portrait => ({
  ...confidential([juice, paint(cap)]), inner: mirrored([[29, -172, 3], [41, -158, 3], [41, -23, 3], [31, -12, 3]]), glass: "#f4f6f5", liquid: juice, fill: -152,
});

/** Ralph Lauren Collection: a squared decanter with a silver collar, a silver cap and a small framed label. */
const collection = (juice: string): Portrait => ({
  body: mirrored([[28, -168, 3], [52, -158, 6], [52, 0, 4]]), half: 52, top: -168, inner: mirrored([[24, -160, 3], [45, -151, 4], [45, -17, 3]]), glass: "#f3f6f8", liquid: juice, fill: -140,
  behind: solid(box(17, -186, -164, 1), STEEL, 17) + solid(box(27, -232, -183, 3, 2), STEEL, 27) + rect(-27, -224, 54, 1.8, STEEL.shade) + rect(-27, -192, 54, 1.8, STEEL.shade),
  front: rect(-25, -104, 50, 42, STEEL.shade) + rect(-23.5, -102.5, 47, 39, PAPER) + print(-92, [16, 11], INK, 4, 7) + line("M-45 -10H45", "#a9bccd", 2, 0.8),
});

/** Boss The Collection: straight tailored glass, with a label and a cap band colored after the fabric or scent. */
const tailored = ([juice, cloth]: readonly [string, string]): Portrait => ({
  body: box(40, -186, 0, 3, 3), half: 40, top: -186, inner: box(33, -178, -20, 2, 2), glass: "#f2f3f4", liquid: juice, fill: -160,
  behind: solid(box(16, -198, -182, 1), STEEL, 16) + solid(box(40, -246, -195, 2, 1), BLACK, 40) + rect(-40, -204, 80, 6, cloth),
  front: rect(-40, -120, 80, 62, cloth) + ribs(40, -120, -58, 16, mix(cloth, "#ffffff", 0.35), 0.35) + rect(-24, -107, 48, 36, PAPER) + print(-98, [17, 11], INK, 4.5, 7),
});
const weaveBand = ([juice, cloth]: readonly [string, string]): Portrait => {
  const bottle = tailored([juice, cloth]);
  return { ...bottle, body: box(44, -168, 0, 3, 3), half: 44, top: -168, inner: box(37, -160, -18, 2, 2), fill: -144,
    behind: solid(box(16, -182, -164, 1), STEEL, 16) + solid(box(30, -230, -179, 2, 1), STEEL, 30) + rect(-30, -190, 60, 6, cloth),
    front: rect(-44, -108, 88, 52, cloth) + range(5).map((i) => rect(-44, -103 + i * 10, 88, 1.5, mix(cloth, "#ffffff", 0.4), 0.6)).join("") + rect(-26, -98, 52, 32, PAPER) + print(-90, [18, 12], INK, 4, 6) };
};

/** Jimmy Choo, Seduction: glass cut in many facets under a sparkling glitter cap. */
const seduction = ([juice, glitter]: readonly [string, string]): Portrait => ({
  body: mirrored([[26, -170, 3], [52, -138, 4], [56, -58, 4], [36, 0, 4]]), half: 56, top: -170, glass: mix(juice, "#ffffff", 0.2), opacity: 0.95,
  behind: solid(box(15, -184, -166, 1), GOLD, 15) + solid(box(29, -238, -181, 5, 2), paint(glitter), 29)
    + range(26).map((i) => shape(circle(-25 + ((i * 17) % 51), -233 + ((i * 11) % 49), 1.3 + (i % 3) * 0.4), i % 4 ? "#ffffff" : GOLD.lit, 0.8)).join(""),
  front: shape("M-26 -170L0 -112L-52 -138Z", "#ffffff", 0.35) + shape("M26 -170L0 -112L52 -138Z", INK, 0.12) + shape("M-52 -138L0 -112L-56 -58Z", juice, 0.6) + shape("M52 -138L0 -112L56 -58Z", mix(juice, INK, 0.3), 0.5)
    + shape("M-56 -58L0 -36L-36 0Z", mix(juice, INK, 0.2), 0.45) + shape("M56 -58L0 -36L36 0Z", mix(juice, INK, 0.4), 0.45) + shape("M-36 0L0 -36L36 0Z", "#ffffff", 0.25)
    + print(-88, [22, 14], inkOn(juice), 4.5, 7),
  shine: "M-42 -130L-46 -92",
});

interface Well { glass: string; clear?: boolean }
/** Montblanc Collection: a ribbed glass inkwell with a metal strip like a pen's clip and a black lacquer cap with a plain white dot for the emblem. */
const inkwell = ({ glass, clear }: Well): Portrait => ({
  body: mirrored([[36, -160, 6], [56, -144, 10], [56, 0, 6]]), half: 56, top: -160, glass: clear ? "#f1f5f7" : glass,
  ...(clear ? { inner: mirrored([[32, -152, 5], [49, -138, 8], [49, -16, 4]]), liquid: glass, fill: -128 } : {}),
  behind: solid(box(26, -174, -156, 1), STEEL, 26) + solid(box(37, -222, -171, 7, 3), BLACK, 37) + shape(circle(0, -198, 8), "#ffffff"),
  front: ribs(56, -160, 0, 16, clear ? "#8fa0ab" : mix(glass, "#ffffff", 0.4), 0.45) + rect(-5, -160, 10, 118, STEEL.base) + rect(-5, -160, 3, 118, "#ffffff", 0.7) + shape(circle(0, -42, 5), STEEL.base) + rect(12, -96, 32, 34, clear ? PAPER : mix(glass, INK, 0.35)) + print(-86, [11, 8], clear ? INK : STEEL.lit, 3.5, 6, 28),
  shine: "M-42 -132V-90",
});

/** Ferragamo, Tuscan Creations: one clear flacon, a leather-covered cap with double stitching and a satin gold plate. */
const tuscan = ([juice, leather]: readonly [string, string]): Portrait => {
  const thread = mix(leather, "#ffffff", 0.5);
  return {
    body: box(50, -170, 0, 9, 7), half: 50, top: -170, inner: box(42, -162, -18, 6, 5), glass: "#f7f5ef", liquid: juice, fill: -146,
    behind: solid(box(18, -184, -166, 1), GOLD, 18) + solid(box(33, -240, -181, 5, 3), paint(leather), 33) + line("M-31 -234H31M-31 -230H31M-31 -191H31M-31 -187H31", thread, 1.3, 0.9),
    front: rect(-24, -106, 48, 36, "#dfb964") + rect(-24, -106, 48, 3, GOLD.lit) + print(-97, [17, 11], INK, 4, 6),
  };
};

/** Ferragamo, Storie di Seta: a clear bottle wrapped in a printed silk pattern, with a cap in the same color. */
const silk = ([juice, print1, print2]: readonly [string, string, string]): Portrait => ({
  body: box(46, -174, 0, 16, 8), half: 46, top: -174, glass: juice,
  behind: solid(box(16, -188, -170, 1), GOLD, 16) + solid(box(27, -240, -185, 9, 3), paint(print1), 27) + rect(-27, -194, 54, 4, GOLD.base),
  front: [[-34, -152], [20, -160], [38, -122], [-24, -112], [-40, -66], [-20, -26], [30, -34]].map(([x, y], i) =>
    range(5).map((leaf) => place(shape(oval(0, -10, 4.5, 9), i % 2 ? print1 : print2, 0.85), x, y, leaf * 72 + i * 20)).join("") + shape(circle(x, y, 3.5), GOLD.lit)).join("")
    + rect(-27, -104, 54, 44, PAPER) + print(-92, [19, 12], INK, 4.5, 7),
  shine: false,
});

/** Zegna, Memorie: glass that fades from deep color at the foot to almost clear at the neck, and a dark ash-wood cap with a silver crest. */
const memorie = (color: string): Portrait => ({
  body: box(44, -180, 0, 7, 6), half: 44, top: -180, glass: mix(color, "#ffffff", 0.82),
  behind: solid(box(16, -194, -176, 1), STEEL, 16) + solid(box(29, -248, -191, 4, 2), paint("#4d3122"), 29) + line("M-14 -246V-193M-3 -246V-193M8 -246V-193", "#2f1c13", 1.4, 0.7) + shape(circle(0, -220, 7), STEEL.base) + shape(circle(0, -220, 4), STEEL.lit),
  front: range(8).map((i) => rect(-44, -152 + i * 19, 88, 160, color, 0.24)).join("") + print(-84, [22, 14, 18], PAPER, 4, 6),
});

/** Zegna, Essenze: weighty smoked glass on a deep base, with a square black cap. */
const essenze = ([juice, plate = STEEL]: readonly [string, Material?]): Portrait => ({
  body: box(42, -182, 0, 3, 3), half: 42, top: -182, inner: box(35, -174, -32, 2, 2), glass: "#77737a", opacity: 0.82, liquid: juice, fill: -154,
  behind: solid(box(18, -194, -178, 1), plate, 18) + solid(box(33, -248, -191, 2, 1), BLACK, 33) + rect(-33, -197, 66, 3, plate.base),
  front: solid(box(25, -112, -74, 1), plate, 25) + print(-102, [18, 12], INK, 4, 6) + rect(-42, -30, 84, 30, "#2e2933", 0.55),
});

/** Estée Lauder, Luxury Collection: a softly curved refillable flacon in a tint of its own, with a fluted gold cap. */
const lauder = ([tint, juice]: readonly [string, string]): Portrait => ({
  body: mirrored([[30, -172, 14], [50, -120, 40], [46, 0, 14]]), half: 48, top: -172, inner: mirrored([[24, -164, 11], [43, -118, 36], [39, -14, 10]]), glass: tint, opacity: 0.9, liquid: juice, fill: -136,
  behind: solid(box(18, -186, -168, 1), GOLD, 18) + solid(box(26, -240, -183, 8, 2), GOLD, 26) + ribs(26, -232, -184, 9, GOLD.shade, 0.6),
  front: print(-92, [21, 13], inkOn(juice), 4.5, 7) + rect(-50, -8, 100, 3, GOLD.base),
  shine: "M-33 -136V-90",
});

/** Mugler, Les Exceptions: Art Deco glass in steps, held by a metal stirrup that clips over the cap. */
const stirrup = ([juice, metal]: readonly [string, Material]): Portrait => ({
  body: mirrored([[24, -178, 2], [36, -178, 2], [36, -160, 2], [48, -160, 2], [48, 0, 3]]), half: 48, top: -178, inner: mirrored([[29, -170, 2], [29, -152, 2], [41, -152, 2], [41, -14, 2]]), glass: "#eef2f6", liquid: juice, fill: -146,
  behind: solid(box(15, -192, -174, 1), metal, 15) + solid(box(22, -230, -189, 2, 1), BLACK, 22),
  front: shape("M-48 0L-22 -160H-36L-48 -120Z", "#ffffff", 0.3) + shape("M48 0L22 -160H36L48 -120Z", INK, 0.12) + line("M-22 -160L-48 0M22 -160L48 0", "#ffffff", 1.5, 0.7) + print(-86, [19, 12], inkOn(juice), 4.5, 7),
  over: line("M-52 -76V-206Q-52 -246 0 -246Q52 -246 52 -206V-76", metal.shade, 8) + line("M-53 -76V-206Q-53 -247 0 -247Q51 -247 51 -206V-76", metal.base, 4.5) + shape(circle(-52, -74, 7), metal.base) + shape(circle(52, -74, 7), metal.shade) + solid(box(10, -252, -229, 2), metal, 10),
});

/** Rabanne, La Collection: glass framed in metal like the 1969 bottle, with a chain link on the front and a stamped metal cap. */
const framed = ([juice, metal]: readonly [string, Material]): Portrait => {
  const ring = (x: number) => line(oval(x, -108, 13, 9), metal.shade, 6) + line(oval(x - 0.7, -108.7, 13, 9), metal.base, 3.5);
  return {
    body: box(46, -180, 0, 4, 4), half: 46, top: -180, glass: mix(juice, "#ffffff", 0.18), opacity: 0.96,
    behind: solid(box(16, -194, -176, 1), metal, 16) + solid(box(34, -236, -191, 3, 2), metal, 34) + rect(-34, -220, 68, 2, metal.shade) + rect(-34, -208, 68, 2, metal.shade),
    front: rect(-34, -168, 68, 156, "#ffffff", 0.16) + line("M-42 -176H42V-4H-42Z", metal.base, 8) + line("M-37 -171H37V-9H-37Z", metal.shade, 1.5) + ring(-21) + ring(21) + ring(0) + print(-56, [20, 13], inkOn(juice), 4, 6),
    shine: "M-28 -158V-128",
  };
};

/** Rabanne, Pacollection: a soft crinkled pouch of silver film with one bright color, and a small screw cap. */
const pouch = ([silver, accent]: readonly [string, string]): Portrait => ({
  body: polygon([[-34, -196, 10], [-14, -200, 6], [14, -200, 6], [36, -194, 10], [48, -168, 14], [44, -104, 40], [50, -28, 16], [42, 0, 8], [-44, 0, 8], [-49, -30, 16], [-44, -104, 40], [-47, -170, 14]]),
  half: 48, top: -200, glass: silver,
  behind: solid(box(13, -212, -196, 1), STEEL, 13) + solid(box(17, -238, -209, 4, 2), paint(accent), 17),
  front: shape("M-50 -178L-14 -128L-46 -84Z", "#ffffff", 0.5) + shape("M50 -186L8 -140L46 -98Z", INK, 0.16) + shape("M-48 0L-18 -58L8 0Z", "#ffffff", 0.4) + shape("M48 0L20 -62L50 -84Z", INK, 0.18) + line("M-34 -192L-8 -146L-30 -100M30 -188L10 -150", "#ffffff", 2, 0.7)
    + rect(-50, -112, 100, 34, accent) + print(-102, [24, 15], inkOn(accent), 5, 6) + rect(-50, -7, 100, 1.5, INK, 0.3),
  shine: false,
});

type Skin = "plain" | "python" | "mesh" | "stripes" | "velvet";
/** Jean Paul Gaultier, Les Ateliers: a clean old-fashioned bottle with a gold collar and plate and a squeeze bulb in a material of its own. */
const bulb = ([juice, color, skin]: readonly [string, string, Skin]): Portrait => {
  const stripes = "M-41 -236H41M-41 -226H41M-41 -216H41M-41 -206H41", mesh = range(9).map((i) => `M${-44 + i * 10} -252l44 60M${44 - i * 10} -252l-44 60`).join("");
  const scales = range(24).map((i) => shape(oval(-26 + (i % 6) * 10 + (Math.floor(i / 6) % 2) * 4, -238 + Math.floor(i / 6) * 11, 4, 3.4), mix(color, INK, 0.45), 0.7)).join("");
  const cover = { plain: "", python: scales, mesh: line(mesh, "#fff1bf", 1.2, 0.8), stripes: line(stripes, PAPER, 4), velvet: shape(oval(-9, -230, 13, 8), "#ffffff", 0.22) }[skin];
  const outline = oval(0, -221, 34, 27);
  return {
    body: box(48, -166, 0, 10, 6), half: 48, top: -166, inner: box(41, -158, -16, 7, 4), glass: "#f5f6f3", liquid: juice, fill: -138,
    behind: solid(box(19, -196, -162, 2), GOLD, 19) + solid(outline, paint(color), 34) + (cover && clipped(outline, cover)) + rect(-22, -198, 44, 5, GOLD.shade),
    front: solid(box(26, -104, -68, 2), GOLD, 26) + print(-95, [18, 12], INK, 4, 6),
  };
};

/** Elie Saab, La Collection: cut crystal corners, a thick foot and a square cap. The leathers have a leather-colored cap. */
const couture = ([juice, cap]: readonly [string, Material]): Portrait => ({
  body: mirrored([[38, -176, 2], [48, -166, 2], [48, -10, 2], [40, 0, 2]]), half: 48, top: -176, inner: box(36, -164, -26, 2, 2), glass: "#edf2f5", liquid: juice, fill: -144,
  behind: solid(box(16, -190, -172, 1), GOLD, 16) + solid(mirrored([[23, -236, 2], [28, -231, 2], [28, -187, 2]]), cap, 28) + rect(-28, -193, 56, 3, GOLD.lit),
  front: shape("M-36 -26L0 -10L36 -26L48 0H-48Z", "#c4d2dc", 0.7) + line("M-36 -26L0 -10L36 -26", "#ffffff", 1.5) + rect(-20, -112, 40, 46, PAPER) + line("M-18 -110H18V-68H-18Z", GOLD.base, 1.2) + print(-99, [13, 9], INK, 4, 7),
});

/** Loewe, Crafted: a flask that looks blown by hand, full of bubbles, with a block of speckled granite for a cap. */
const flask = ([juice, stone]: readonly [string, string]): Portrait => ({
  body: mirrored([[22, -178, 8], [30, -160, 12], [58, -116, 40], [56, -30, 34], [38, 0, 12]]), half: 56, top: -178, glass: mix(juice, "#ffffff", 0.28), opacity: 0.93,
  behind: solid(polygon([[-32, -232, 5], [26, -240, 6], [34, -182, 4], [-30, -176, 4]]), paint(stone), 33) + range(18).map((i) => shape(circle(-24 + ((i * 19) % 49), -226 + ((i * 13) % 43), 1.2 + (i % 3) * 0.5), i % 2 ? INK : "#ffffff", 0.6)).join(""),
  front: shape("M-60 -112Q-20 -124 10 -112T60 -114V0H-60Z", juice, 0.75) + [[-30, -92, 4], [-12, -132, 3], [18, -100, 4.5], [34, -74, 3], [-38, -54, 3], [-10, -22, 4], [26, -30, 3.5], [8, -146, 2.5]].map(([x, y, r]) => shape(circle(x, y, r), "#ffffff", 0.55)).join("")
    + rect(-19, -82, 38, 34, PAPER) + print(-73, [13, 9], INK, 3.5, 6),
  shine: "M-42 -108Q-47 -92 -45 -74",
});

/** Chloé, Atelier des Fleurs: finely pleated glass and a golden cap with the rough surface of cut rock. */
const pleated = (juice: string): Portrait => ({
  body: box(45, -174, 0, 10, 6), half: 45, top: -174, inner: box(38, -166, -15, 7, 4), glass: "#f6f5f2", liquid: juice, fill: -148,
  behind: solid(box(17, -188, -170, 1), GOLD, 17) + solid(polygon([[-26, -230, 4], [-10, -238, 4], [14, -234, 4], [28, -226, 4], [26, -185, 3], [-27, -185, 3]]), GOLD, 27)
    + shape("M-26 -228L-8 -214L-10 -238Z", "#fff0c4", 0.7) + shape("M14 -234L-8 -214L8 -198L28 -224Z", GOLD.shade, 0.3) + shape("M-27 -187L-8 -214L8 -198L2 -185Z", GOLD.shade, 0.45),
  front: ribs(45, -174, 0, 18, "#9b928a", 0.35) + rect(-24, -106, 48, 46, PAPER) + print(-94, [17, 11, 14], INK, 4, 6),
});

/** Acqua di Parma, Signatures of the Sun: the round-shouldered bottle in clear glass, with a black label printed in gold. */
const sun = ([juice, cap = BLACK]: readonly [string, Material?]): Portrait => ({
  body: mirrored([[20, -182, 5], [24, -164, 12], [52, -140, 26], [52, 0, 8]]), half: 52, top: -182, inner: mirrored([[15, -176, 4], [18, -159, 11], [45, -135, 22], [45, -15, 5]]), glass: "#f4f6f4", liquid: juice, fill: -134,
  behind: solid(box(18, -192, -178, 1), GOLD, 18) + solid(box(24, -236, -189, 6, 2), cap, 24),
  front: rect(-31, -110, 62, 64, "#17131a") + line("M-28.5 -107.5H28.5V-48.5H-28.5Z", GOLD.base, 1) + shape(circle(0, -92, 6), GOLD.base) + print(-78, [21, 14, 18], GOLD.lit, 4, 5),
  shine: "M-39 -122V-86",
});

const WORDS = "Drawn from written descriptions of the line, not from a picture.";
const GUESS = "No description of the real bottle was found.";

export const privateD: Drawings = {
  ...family("dolce-and-gabbana-velvet", "edp", `${WORDS} The shape, the juice and the color of the velvet are a guess.`, velvet, {
    "desert-oud": ["#b8742c", "#231a20"], "amber-sun": ["#e0a03c", "#c98a1e"], "amber-skin": ["#dba352", "#dcab2c"], incenso: ["#c78a45", "#5b2438"], "black-patchouli": ["#a8622f", "#1c1a22"], "blue-musk": ["#cfdde8", "#1f3f7d"],
    desire: ["#f1dcb4", "#efe6d6"], "exotic-leather": ["#a65a24", "#5a3220"], "tender-oud": ["#d99a78", "#b0506a"], mughetto: ["#e6ebc4", "#5f8a55"], infusion: ["#eedc95", "#d97b2c"], vetiver: ["#d3d69a", "#35573c"],
    zafferano: ["#e0892c", "#b8431f"], love: ["#efb9b2", "#b51f3c"], patchouli: ["#b77a40", "#4c2c55"], wood: ["#c08a50", "#3a2a22"], sublime: ["#f5cf86", "#e5862e"], rose: ["#efc0c4", "#c4486c"],
    sicily: ["#f3e3a2", "#e0c12f"], "honey-santal": ["#dc9a35", "#a9672a"], "passion-oud": ["#a34a2c", "#7c1426"], "crystal-smoke": ["#dcdcdc", "#6b6d78"], pure: ["#e4e8c6", "#a9b98a"], bergamot: ["#ebe39a", "#7f9a35"],
  }),
  ...family("versace", "edp", `${WORDS} Which scents come in black glass is partly a guess.`, atelier, {
    "cedrat-de-diamante": ["#eff0b4", false], "eclat-de-rose": ["#f3c4c8", false], "figue-blanche": ["#dfe8c0", false], "jasmin-au-soleil": ["#f7e3a4", false], "santal-boise": ["#8a5a35", true], "vanille-rouge": ["#8c2a2c", true],
    "fleur-de-mate": ["#c9cf8d", false], "iris-delite": ["#d9cfe6", false], "gingembre-petillant": ["#efc26a", false], "safran-royal": ["#b8501c", true], "ambre-nectar": ["#c98420", true],
  }),
  ...family("burberry", "edp", `${GUESS} Only the leather knot is described; the rest is a guess.`, signature, {
    "garden-roses": ["#f3c9c6", "#c78a86"], "tudor-rose": ["#c96a6c", "#7a2a35"], "amber-heath": ["#d69a45", "#8a5a2c"], "hawthorn-bloom": ["#f1e4dc", "#d9c2ae"], "windsor-tonic": ["#e6e3a5", "#6d7f3d"], "midnight-journey": ["#b98242", "#25304f"],
    "high-tea": ["#d9b878", "#9c7a4b"], "clary-sage": ["#cfd8b8", "#7d8f78"], "antique-oak": ["#9a5f30", "#4b2f20"], "high-tide": ["#c5dde2", "#48707f"], "wild-thistle": ["#d8cbe6", "#7a5f9a"],
    "oud-storm": ["#7d4a2a", "#2b2226", STEEL], "ash-flower": ["#d9a28c", "#8b8587", STEEL], "snow-blossom": ["#eef0f2", "#c9cfdb", STEEL], "rose-ember": ["#d2604a", "#a33324", STEEL], "golden-haze": ["#e3b04a", "#c1902f", STEEL],
  }),
  ...family("balenciaga", "edp", `${WORDS} The juice and ribbon colors are a guess.`, leDix, {
    "le-dix": ["#e9d28e", "#1c1820"], "twenty-four-seven": ["#ecc98f", "#6a4a34"], getaria: ["#c6dfe2", "#2f5e74"], "no-comment": ["#cfdcb8", "#3d5a3c"], muscara: ["#eee6e2", "#a89aa6"],
    cristobal: ["#b4743a", "#4a1f28"], "100-percent": ["#f2b9c2", "#c22f52"], extra: ["#f3dfb4", "#d9a520"], "to-be-confirmed": ["#f0cdb8", "#d8674e"], "incense-perfumum": ["#d1a873", "#5c5663"],
  }),
  ...family("bottega-veneta", "edp", `${WORDS} The glass colors are a guess.`, murano, {
    "acqua-sale": ["#8fc0bd", "green"], "colpo-di-sole": ["#f0b63e", "green"], "come-with-me": ["#c3a6d1", "green"], "deja-minuit": ["#5b5f94", "green"], alchemie: ["#c8683c", "green"],
    "almost-dawn": ["#e2b48c", "black"], "good-morning-midnight": ["#8d2f45", "black"], hinoki: ["#8b9a63", "black"],
  }),
  ...family("bottega-veneta", "edp", `${WORDS} The glass colors and the shade of each wooden cap are a guess.`, alta, {
    montebello: ["#ef8d4a", "#c98d55"], "moment-after": ["#a56a3f", "#5a3826"], "slow-rise": ["#e8a9ac", "#d9ab7c"], "night-sounds": ["#c55f2a", "#3f2a22"], "velvet-steps": ["#7c3a5e", "#6e3f2b"],
    crepuscolo: ["#5d7f8f", "#4b3a31"], balliamo: ["#c9cf62", "#b98a4e"], ricordami: ["#b88763", "#7a4a2d"], "bare-morning": ["#ead9c6", "#e0bd92"], "always-now": ["#6fa069", "#92653a"],
  }),
  ...family("bottega-veneta-parco-palladiano", "edp", `${WORDS} The cap and most juice colors are a guess.`, parco, {
    "i-magnolia": ["#f4ecb4", "#e9dfcb"], "ii-cipresso": ["#b9cfa8", "#2f4a38"], "iii-pera": ["#dfe69a", "#a4b252"], "iv-azalea": ["#f3cdd3", "#c9708c"], "v-lauro": ["#bfdc9a", "#4b7a46"], "vi-rosa": ["#f0b5b0", "#a93f4c"],
    "vii-lilla": ["#ddd0ec", "#8d78ad"], "viii-neroli": ["#f7e8c4", "#d98f3e"], "ix-violetta": ["#cfc0e4", "#58407c"], "x-olivo": ["#d3d58e", "#6d7038"], "xi-castagno": ["#cf9a62", "#6a3b24"], "xii-quercia": ["#c5a06c", "#4f3d2b"],
    "xiii-quadrifoglio": ["#bfe0b4", "#2f7a4c"], "xiv-melagrana": ["#e0706c", "#8c1d2c"], "xv-salvia-blu": ["#bcd2e6", "#365a8c"],
  }),
  ...family("valentino", "edp", `${WORDS} Most juice colors are a guess.`, dreams, {
    "sogno-in-rosso": ["#d9524c", "#b81f2a"], "notte-doro": ["#d9a23c", "#c8871a"], "club-couture": ["#8c5a7a", "#6a2f5c"], "punk-romantic": ["#e9c79a", "#a8743c"], "private-talk": ["#b98a66", "#6e4630"],
    "linnocence-de-lair": ["#f6dfdc", "#eaa9b0"], "amour-sans-detour": ["#b7a0d2", "#6d4a9c"], "reve-a-trois": ["#f6bd9b", "#ee8f68"],
  }),
  ...family("valentino", "parfum", `${WORDS} The juice color is a guess.`, dreams, { "behind-the-seen": ["#b9a184", "#4a5a4a"] }),
  ...family("fendi", "edp", `${WORDS} The juice colors are a guess.`, arch, {
    "perche-no": ["#e3bd92", "#a5703f"], "la-baguette": ["#dccbe0", "#8c6f9e"], "prima-terra": ["#d9cf82", "#7f7f35"], "ciao-amore": ["#f6d3a0", "#dd8b3a"], "casa-grande": ["#c0594a", "#6e2020"], "sempre-mio": ["#f2e59a", "#c9a92c"],
    "dolce-bacio": ["#f2a99b", "#c4495a"], "eaux-dartifice": ["#bcd9e4", "#3d7696"],
  }),
  ...family("balmain", "edp", `${WORDS} Apart from Ivoire and Sel d'Ambre, the glass colors are a guess.`, eternal, {
    ebene: { glass: "#1d181d" }, "sel-dambre": { glass: "#d6a441", label: "#1f1a20" }, rouge: { glass: "#a81f2e" }, ivoire: { glass: "#f1efe6", clear: true }, "vent-vert": { glass: "#3c7a4b" },
    bronze: { glass: "#8a5a33" }, carbone: { glass: "#4a4a52", label: "#c9ccd4" }, "bleu-infini": { glass: "#234a8c" },
  }),
  ...family("carolina-herrera", "edp", `${WORDS} The exact cut of the glass and some colors are a guess.`, confidential, {
    "oud-couture": ["#54697c"], "burning-rose": ["#c23350"], "amber-desire": ["#c07a22"], "herrera-tuberose": ["#efe2cf"], "nightfall-patchouli": ["#3b2b4a"], "neroli-boheme": ["#ee9a4a"], "stallion-leather": ["#5c3a28"],
    "stallion-leather-suede": ["#a97b58"], "stallion-leather-sirocco": ["#bb5a2e"], "amethyst-haze": ["#4a2473"], "sandal-ruby": ["#8f1326"], "iris-empire": ["#1b1720"], "saffron-lazuli": ["#1d3f9a"], "amazonian-rose": ["#e0748c"],
    "platinum-leather": ["#b9bcc4"], "emerald-musk": ["#0f6b4c"], "mystery-tobacco": ["#7d4d22"], "cedar-chic": ["#8d9a78"], "peccato-nobile": ["#6b2230"], "true-oud": ["#4f6b34", GOLD],
  }),
  ...family("carolina-herrera", "edt", `${GUESS} It is drawn as a clear version of the line's cut glass.`, confidentialWater, {
    "virgin-mint": ["#c4e8d3", "#3c9a78"], "bergamot-bloom": ["#e6ea9f", "#a8b338"], "orange-affair": ["#f8c884", "#e5802c"], "rose-cruise": ["#f7c6cf", "#d9607c"], "vetiver-paradise": ["#cfdca4", "#4d6b3a"], "blond-jasmine": ["#f8edbd", "#e3c660"],
  }),
  ...family("ralph-lauren", "edp", `${GUESS} The shape and the juice colors are a guess.`, collection, {
    lime: "#d9e88c", "orange-flower": "#f8cf94", rose: "#f2b6bd", "white-tea": "#e9dfbd", "white-lily": "#f4f0e2", vetiver: "#cbd29a", sage: "#bccbb0", magnolia: "#f6dcdc", amber: "#dc9c40", oud: "#93582c",
  }),
  ...family("hugo-boss-boss-the-collection", "edp", `${GUESS} The cap and the colors are a guess.`, tailored, {
    "confident-oud": ["#a0602e", "#3a2023"], "noble-wood": ["#b98148", "#5b4030"], "elegant-vetiver": ["#cfd39a", "#4a5c40"], "magnetic-musk": ["#e6e2df", "#8f8b98"], "daring-saffiano": ["#c58a55", "#7c3a22"],
    "bold-incense": ["#a87a80", "#4a3147"], "energetic-fougere": ["#c1dcc0", "#2f6b58"], "vigorous-cologne": ["#f0e58c", "#c7a21f"],
  }),
  ...family("hugo-boss-boss-the-collection", "edt", `${GUESS} The shape and the fabric label are a guess.`, weaveBand, {
    "damask-and-oud": ["#a86a3a", "#4e1f33"], "velvet-and-amber": ["#dc9c44", "#7a2430"], "silk-and-jasmine": ["#f5e6b4", "#cfb98f"], "wool-and-musk": ["#dccab4", "#76706c"], "cotton-and-verbena": ["#e4eebc", "#8fae7c"],
  }),
  ...family("jimmy-choo", "edp", `${WORDS} The number of facets and most colors are a guess.`, seduction, {
    "amber-kiss": ["#dc9440", "#b8742a"], "vanilla-love": ["#eccd96", "#d8b066"], "i-want-oud": ["#6e3a34", "#3a2530"], "radiant-tuberose": ["#f8c3a4", "#d9a24c"], "tempting-rose": ["#ef93a6", "#c94468"], "iris-crush": ["#c3b0dd", "#7f64a8"],
  }),
  ...family("montblanc", "edp", `${WORDS} Black and clear glass are described for two scents; the other colors are a guess.`, inkwell, {
    "black-meisterstuck": { glass: "#1c191f" }, "extreme-leather": { glass: "#5b3526" }, "patchouli-ink": { glass: "#26345c" }, "vetiver-glacier": { glass: "#cfe3d8", clear: true }, "star-oud": { glass: "#8a5424" },
  }),
  ...family("ferragamo", "edp", `${WORDS} The juice and leather colors are a guess.`, tuscan, {
    "bianco-di-carrara": ["#f1ede4", "#e8e2d6"], convivio: ["#f1dc8a", "#8d9a45"], rinascimento: ["#f7d9a8", "#2f5f86"], "testa-di-moro": ["#8a4c28", "#3a2219"], "la-corte": ["#f6e6d2", "#c79a72"], "la-commedia": ["#d97a35", "#a22a22"],
    "terra-rossa": ["#cc6844", "#93422a"], "arte-orafa": ["#dda62f", "#b5852c"], "orto-delle-spezie": ["#b87a34", "#5d5a2a"], "e-pur-si-muove": ["#e6a6a4", "#27355c"], "punta-ala": ["#bcdcdc", "#2c6f7c"], "viola-essenziale": ["#c6b2dd", "#5c3f7e"],
    vendemmia: ["#a03f58", "#5a1a30"], calimala: ["#cdb58a", "#6f4a30"], "gentil-suono": ["#dfe3c4", "#7e8f86"],
  }),
  ...family("ferragamo", "edp", `${WORDS} Only the silk print is described; its pattern and colors are a guess.`, silk, {
    "giardini-di-seta": ["#f6cbd0", "#d24a72", "#6a9a5c"], "giungle-di-seta": ["#cfe3b4", "#2f7a4a", "#e0a23c"], "savane-di-seta": ["#f3d09a", "#c8622a", "#7d5a34"], "oceani-di-seta": ["#bddfe8", "#1f6a9a", "#46b0a8"],
    "foreste-di-seta": ["#c6cda6", "#3f5a34", "#97703f"], "cieli-di-seta": ["#d3d6f0", "#5a63b0", "#e8a6b8"],
  }),
  ...family("zegna", "edp", `${WORDS} Three of the glass colors are described; the others are a guess.`, memorie, {
    "il-calamaio": "#1b1a22", "il-lanificio": "#a8845c", "il-sottobosco": "#5e3a22", "a-trivero": "#6a5a92", "la-panoramica": "#1f5140", "saga-del-piemonte": "#7c2a30",
  }),
  ...family("zegna", "edp", `${WORDS} The plate and the juice colors are a guess.`, essenze, {
    "italian-bergamot": ["#e3dd86"], "indonesian-oud": ["#a7602c"], "florentine-iris": ["#c9bddc"], "mediterranean-neroli": ["#f3d79c"], "madras-cardamom": ["#c9b26c"], "roman-wood": ["#b98c58"],
    "musk-gold": ["#e9d6b0", GOLD], "amber-gold": ["#dd9330", GOLD], "incense-gold": ["#ad8a5e", GOLD],
  }),
  ...family("zegna", "edt", `${WORDS} The plate and the juice colors are a guess.`, essenze, {
    "haitian-vetiver": ["#c3cf92"], "javanese-patchouli": ["#a5713e"], "sicilian-mandarin": ["#f4b45c"], "peruvian-ambrette": ["#e5cbb0"],
  }),
  ...family("estee-lauder", "edp", `${GUESS} The shape and all colors are a guess.`, lauder, {
    "tender-light": ["#f3f0dc", "#ece2a6"], "dream-dusk": ["#e9dcee", "#c8a6d2"], "paradise-moon": ["#e6dfd2", "#cfa873"], "desert-eden": ["#f1dcc8", "#d59a6c"], "sensuous-stars": ["#d9cfe2", "#8f6aa0"],
    "infinite-sky": ["#cfd9e8", "#6d8cba"], "radiant-mirage": ["#f7e6bf", "#ecbb55"], "blushing-sands": ["#f4d8d2", "#dd9b90"],
  }),
  ...family("mugler", "edp", `${WORDS} The exact cut, the metal and the juice colors are a guess.`, stirrup, {
    chyprissime: ["#d3d88c", STEEL], "fougere-furieuse": ["#a9cfa4", STEEL], "over-the-musk": ["#f0dce0", STEEL], "supra-floral": ["#b9aee0", STEEL], "oriental-express": ["#e0a04c", GOLD], "cuir-impertinent": ["#9c5c36", STEEL],
    "mystic-aromatic": ["#8fae8c", STEEL], "ambre-redoutable": ["#d07f24", GOLD], woodissime: ["#b98a5a", GOLD],
  }),
  ...family("rabanne", "edp", `${WORDS} The metal and juice colors are a guess.`, framed, {
    "after-club": ["#9a86c8", STEEL], "armure-mara": ["#e76f7e", GOLD], "mesh-metal": ["#d3e3a8", STEEL], "midnight-sex": ["#3f3a72", STEEL], "night-soul": ["#a97c54", GOLD], "oud-montaigne": ["#6b3a28", GOLD],
    "rose-1969": ["#f2a7b8", STEEL], "silver-skin": ["#dcdfe8", STEEL],
  }),
  ...family("rabanne", "edp", `${WORDS} The silver pouch is described; its exact outline and each color are a guess.`, pouch, {
    "crazy-me": ["#cfd3dc", "#f2c832"], "genius-me": ["#c6cdd8", "#3f8fd0"], "strong-me": ["#b9bdc8", "#5c2f7a"], "dangerous-me": ["#aeb1bd", "#c2262e"], "erotic-me": ["#d8d3d6", "#e58fa0"], "fabulous-me": ["#d3d1cb", "#ee7d2c"],
    "major-me": ["#c3c1ca", "#8a1538"], "dandy-me": ["#b4bac0", "#2d5c4a"], "blossom-me": ["#dcdde2", "#f4b7c8"],
  }),
  ...family("jean-paul-gaultier", "edp", `${WORDS} The juice colors are a guess.`, bulb, {
    "rose-palace": ["#f3c6cb", "#6d1a30", "plain"], "french-oud": ["#e3b98c", "#7a5336", "python"], "cuir-1976": ["#e2c3a2", "#8d6a55", "plain"], "santal-paname": ["#edd2b4", "#d2a03a", "mesh"],
    "musc-terrible": ["#dfe3ea", "#1c2b55", "stripes"], "ambre-tatouage": ["#f0c37a", "#c18f2b", "velvet"],
  }),
  ...family("elie-saab", "edp", `${GUESS} The shape and all colors are a guess.`, couture, {
    "essence-no-1-rose": ["#f3bcc2", GOLD], "essence-no-2-gardenia": ["#f6efd6", GOLD], "essence-no-3-ambre": ["#dd9a3e", GOLD], "essence-no-4-oud": ["#96562a", GOLD], "essence-no-6-vetiver": ["#ccd49a", GOLD], "essence-no-7-neroli": ["#f8dda6", GOLD],
    "essence-no-8-santal": ["#d2a273", GOLD], "essence-no-9-tubereuse": ["#f7e6cb", GOLD], "essence-no-10-amande-tonka": ["#e4c394", GOLD], "cuir-absolu": ["#a5622e", paint("#4a2a1c")], "cuir-ylang": ["#e2b457", paint("#b5803a")],
    "cuir-patchouli": ["#8c4f2e", paint("#2f2226")], "cuir-bourbon": ["#c57a2c", paint("#7a4526")], "iris-supremo": ["#cfc3e2", ROSE_GOLD],
  }),
  ...family("loewe", "edp", `${WORDS} The glass and granite colors are a guess.`, flask, {
    "iris-root": ["#b3a4d0", "#b9b6bd"], "roasted-vanilla": ["#dba65c", "#7c706a"], "bittersweet-oud": ["#c4592a", "#4c4648"], "wild-coffee": ["#7a4a2e", "#a89a8c"], "field-diary": ["#f0c84c", "#c9c2b4"],
    "sweet-woodland": ["#a8612f", "#5e6458"], rosetopia: ["#ee9fb0", "#c7aeb0"], "smoky-rain": ["#8d9caa", "#5f656e"], "verdant-grove": ["#8bb56a", "#8a9484"],
  }),
  ...family("chloe", "edp", `${WORDS} The juice colors are a guess.`, pleated, {
    "rosa-damascena": "#f4b9bf", cedrus: "#d8b088", "magnolia-alba": "#f8eedd", "hibiscus-abelmoschus": "#ef9f98", lavanda: "#cdc2e8", "herba-mimosa": "#f7dc76", neroli: "#f9e4b8", verbena: "#e0eba0", "jasminum-sambac": "#f5efc0",
    papyrus: "#cfd0a0", "vanilla-planifolia": "#ecc98c", "tuberosa-1974": "#f3dcc4", "ylang-cananga": "#f5d25a", iris: "#d9d3ec", "narcissus-poeticus": "#f8e99a", santalum: "#dcae86", violette: "#b9a2d8", chene: "#bf9462", hysope: "#b5cfe0", "cedrus-intense": "#b27a4e",
  }),
  ...family("acqua-di-parma", "edp", `${WORDS} The outline follows the house's best known bottle; the cap and the juice colors are a guess.`, sun, {
    yuzu: ["#f3e27a"], osmanthus: ["#f7c98a"], quercia: ["#b98a52"], sandalo: ["#d8b07c"], ambra: ["#dc9236"], sakura: ["#f6c5d0"], camelia: ["#f3d6cf"], vaniglia: ["#efd9a4"], leather: ["#9a5630"], oud: ["#7a4426"],
    "oud-and-spice": ["#a34f22"], zafferano: ["#e2852a"], "lily-of-the-valley": ["#e4ecc8"], "magnolia-infinita": ["#f7efcf", IVORY],
  }),
};
