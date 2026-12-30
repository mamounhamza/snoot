import {
  BLACK, box, circle, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, shape, solid, STEEL,
} from "./kit";
import { kurkdjian, leLabo, marlyMen, marlyWomen, nicheA, vuitton } from "./nicheA";
import { mancera, nicheB, xerjoff } from "./nicheB";

/** Scents that share one house bottle. With a note, the whole group is marked as partly guessed. */
const family = <Facts>(house: string, note: string | null, draw: (facts: Facts) => Portrait, scents: Record<string, Facts>): Drawings =>
  Object.fromEntries(Object.entries(scents).map(([scent, facts]) =>
    [`${house}-${scent}`, { sure: note === null, ...(note === null ? {} : { note }), draw: () => draw(facts) }]));

/** The same bottle in other colors: every color named in `swaps` is exchanged, wherever it appears. */
function recolor(portrait: Portrait, swaps: Record<string, string>): Portrait {
  const swap = (text: string) => text.replace(/#[0-9a-f]{6}\b/g, (color) => swaps[color] ?? color);
  return Object.fromEntries(Object.entries(portrait).map(([part, value]) => [part, typeof value === "string" ? swap(value) : value])) as unknown as Portrait;
}

const metalSwap = (from: Material, to: Material) => ({ [from.base]: to.base, [from.lit]: to.lit, [from.shade]: to.shade });
const both = (piece: string) => piece + `<g transform="scale(-1 1)">${piece}</g>`;

// ---------------------------------------------------------------- Maison Francis Kurkdjian

interface Kurkdjian { juice: string; silver?: boolean; label?: string; ink?: string }

function paris({ juice, silver, label = silver ? "#d5d8dd" : "#e9bd5c", ink = silver ? "#4d5362" : "#4a2a12" }: Kurkdjian): Portrait {
  const drawn = kurkdjian({ glass: "#ffffff", liquid: juice, label, edge: silver ? STEEL.shade : GOLD.shade, ink, cap: silver ? GOLD : undefined });
  return silver ? recolor(drawn, metalSwap(GOLD, STEEL)) : drawn;
}

// ---------------------------------------------------------------- Montale: the aluminium flacon

/** A slim lacquered can with a rolled shoulder, a clip around the neck and a bare metal cap. */
function montale(color: string): Portrait {
  const { lit, shade } = paint(color);
  const gold = "#f3d58a";
  const ink = parseInt(color.slice(3, 5), 16) > 130 ? INK : gold;
  return {
    body: mirrored([[17, -192, 2], [18, -180, 8], [43, -166, 20], [43, 0, 7]]), half: 43, top: -192, glass: color, shine: false,
    behind: solid(box(23, -256, -196, 7, 2), STEEL, 23) + rect(-23, -206, 46, 2.5, STEEL.shade) + solid(box(13, -199, -186, 1), STEEL, 13),
    front: rect(16, -192, 30, 192, shade, 0.6) + rect(-31, -192, 8, 192, lit, 0.75) + rect(-19, -192, 3, 192, lit, 0.4)
      + line("M-26 -44V-112A26 26 0 0 1 26 -112V-44Z", ink, 2) + shape(circle(0, -113, 8), ink) + shape(circle(0, -113, 4), color)
      + print(-93, [19, 13, 16], ink, 5, 5) + rect(-10, -56, 20, 2, ink) + rect(-43, -8, 86, 2, shade),
    // The little clip that locks the spray for travel.
    over: solid(box(20, -192, -184, 2), GOLD, 20) + line("M20 -188H29V-178", GOLD.base, 3),
  };
}

// ---------------------------------------------------------------- Nasomatto: a small heavy cube under a big wooden cap

interface Nasomatto { juice: string; cap: string; words: number; finish?: "rough" | "metal" }

function nasomatto({ juice, cap, words, finish }: Nasomatto): Portrait {
  const wood = paint(cap);
  const block = finish === "rough"
    ? polygon([[-42, -226, 8], [-14, -236, 10], [20, -228, 9], [43, -234, 8], [47, -190, 9], [41, -142, 5], [-43, -142, 5], [-48, -184, 10]])
    : box(45, -232, -142, 5, 3);
  return {
    body: box(60, -128, 0, 6, 6), half: 60, top: -128, inner: box(49, -117, -26, 4), glass: "#f7faf9", liquid: juice, fill: -104,
    behind: solid(box(18, -146, -122, 1), STEEL, 18) + solid(block, wood, 45),
    front: print(-74, [words, words * 0.55], parseInt(juice.slice(1, 3), 16) < 110 ? PAPER : INK, 6, 6) + rect(-60, -15, 120, 3, "#ffffff"),
    over: finish === "metal" ? rect(-45, -152, 90, 2.5, wood.shade) : line("M-20 -226C-24 -200 -16 -176 -21 -147M2 -227C6 -204 -4 -184 3 -147M12 -225C16 -200 9 -180 13 -147", wood.shade, 2, 0.6)
      + line("M-36 -222C-33 -196 -39 -172 -35 -148M30 -224C27 -200 34 -176 29 -148", wood.shade, 2, 0.4) + line(oval(2, -190, 5, 10), wood.shade, 2, 0.6),
    shine: "M-54 -108V-62",
  };
}

// ---------------------------------------------------------------- Zoologist: an animal in its best clothes on a black label

const FUR = "#f1ece0", GREY = "#a49d95", NIGHT = "#19151c";
const eyes = (x: number, y: number, r: number) => both(shape(circle(x, y, r), NIGHT) + shape(circle(x - r * 0.3, y - r * 0.35, r * 0.35), "#ffffff"));

/** Each animal stands around 0,0, about 60 wide, with its collar cut off at y = 40. */
const ANIMALS = {
  bat: both(shape("M10 22C22 10 34 12 43 4C41 18 45 28 43 42H8Z", GREY) + line("M20 40L27 14M31 40L36 12", NIGHT, 1.8)
      + shape(polygon([[4, -12, 2], [20, -42, 3], [26, -8, 4]]), FUR) + shape(polygon([[10, -13, 1], [19, -32, 2], [22, -11, 2]]), GREY))
    + shape(oval(0, 2, 22, 21), FUR) + eyes(9, -3, 4.5) + shape(polygon([[-6, 4, 3], [0, -1, 2], [6, 4, 3], [4, 11, 3], [-4, 11, 3]]), GREY)
    + line("M-9 14Q0 19 9 14", NIGHT, 2) + both(shape(polygon([[3, 15, 0], [8, 14, 0], [5.5, 21, 0]]), "#ffffff"))
    + both(shape(polygon([[0, 30, 1], [15, 23, 2], [15, 38, 2]]), FUR)),
  bee: both(line("M7 -20C10 -30 17 -33 23 -30", FUR, 2.5) + shape(circle(24, -30, 3.5), FUR) + shape("M6 20C24 18 38 26 42 42H0V24Z", FUR)
      + [[15, 29], [27, 34], [14, 38]].map(([x, y]) => shape(oval(x, y, 2, 3), NIGHT)).join(""))
    + shape(oval(0, 0, 22, 23), GREY) + both(shape(oval(13, -2, 8, 14), NIGHT) + line("M10 -10Q7 -4 9 3", FUR, 2)) + line("M-5 15Q0 19 5 15", NIGHT, 2)
    + shape(polygon([[-13, -18, 0], [-17, -38, 0], [-7, -29, 0], [0, -42, 0], [7, -29, 0], [17, -38, 0], [13, -18, 0]]), FUR) + rect(-12, -23, 24, 2.5, NIGHT),
  camel: shape(mirrored([[15, 12, 4], [19, 42, 0]]), GREY) + shape("M-42 42C-40 28 -26 24 -16 26L0 36L16 26C26 24 40 28 42 42Z", FUR)
    + both(shape(polygon([[12, -24, 2], [28, -36, 4], [25, -20, 4]]), GREY)) + shape(mirrored([[13, -37, 8], [20, -20, 8], [13, -2, 6], [21, 12, 9], [13, 25, 7]]), FUR)
    + shape("M-13 -30C-10 -44 10 -44 13 -30C6 -35 -6 -35 -13 -30Z", GREY)
    + both(shape(circle(13, -18, 4), NIGHT) + line("M7 -23L19 -21", GREY, 4) + line("M4 7L9 4", NIGHT, 2.5)) + line("M0 9V15M-13 18Q-5 13 0 15Q5 13 13 18", NIGHT, 2),
  hummingbird: shape("M-34 42C-34 20 -22 8 -8 6L14 10C24 18 26 30 26 42Z", GREY) + shape("M-27 -10C-27 -30 -8 -35 4 -28C12 -24 13 -18 43 -21C26 -14 14 -10 11 -3C9 8 2 14 -8 14C-20 14 -27 4 -27 -10Z", FUR)
    + shape(circle(-1, -15, 4.5), NIGHT) + shape(circle(-2, -16.5, 1.5), "#ffffff") + shape("M-22 -2C-12 -6 0 -4 10 -4C8 8 2 14 -8 14C-16 14 -21 8 -22 -2Z", GREY)
    + [-26, -16, -6, 4, 14].map((x) => shape(circle(x, 19, 7), FUR) + shape(circle(x, 19, 2.5), GREY)).join("") + line("M-24 40L-18 28M-6 40V28M12 40L8 28", FUR, 2.5),
  rex: shape("M-36 42C-36 10 -34 -14 -20 -26L6 0V42Z", GREY) + shape("M-26 -12C-24 -34 -8 -38 4 -34L34 -26Q43 -22 41 -12L38 -4H2L-8 8Z", FUR) + shape("M-10 4L4 2L36 6Q36 16 26 16L2 18Q-10 16 -10 4Z", FUR)
    + [6, 14, 22, 30].map((x) => shape(polygon([[x, -5, 0], [x + 7, -5, 0], [x + 3.5, 3, 0]]), "#ffffff")).join("") + shape(circle(1, -23, 4), NIGHT) + line("M-5 -31L8 -27", GREY, 3) + shape(circle(35, -19, 2), NIGHT)
    + shape(polygon([[-32, 26, 2], [-8, 32, 2], [16, 26, 2], [16, 40, 2], [-8, 34, 2], [-32, 40, 2]]), FUR) + shape(circle(-8, 33, 4), NIGHT),
};

function zoologist({ animal, juice, cap = BLACK }: { animal: keyof typeof ANIMALS; juice: string; cap?: Material }): Portrait {
  return {
    body: box(62, -178, 0, 7, 6), half: 62, top: -178, inner: box(54, -169, -17, 4), glass: "#f6f9fa", liquid: juice, fill: -156,
    behind: solid(box(17, -190, -174, 1), GOLD, 17) + solid(box(29, -250, -186, 4, 2), cap, 29) + rect(-29, -196, 58, 5, GOLD.base) + rect(11, -196, 18, 5, GOLD.shade),
    front: shape(box(49, -146, -26, 2), NIGHT) + place(ANIMALS[animal], 0, -96) + rect(-49, -56, 98, 30, NIGHT) + print(-49, [30, 17], FUR, 6, 5)
      + line("M-45 -142H45V-30H-45Z", FUR, 1.5),
    shine: "M-55 -160V-90",
  };
}

// ---------------------------------------------------------------- Penhaligon's

/** The bow bottle in another ribbon, with the pale label most of the line wears. */
const ribboned = ([silk, juice]: readonly [silk: string, juice: string]) => recolor(nicheB["penhaligons-halfeti-edp"].draw(), {
  "#8fc9c0": silk, "#4f938d": mix(silk, INK, 0.4), "#c4e8e0": mix(silk, "#ffffff", 0.45), "#b5651f": juice, "#241a26": "#fdf6e3", "#fbe6b2": INK, "#e8bb57": GOLD.shade,
});

const muzzle = (y: number) => shape(polygon([[-5, y, 2], [5, y, 2], [0, y + 7, 2]]), INK);
/** Gilt animal heads, looking straight at you, on a collar at y = -156. */
const HEADS = {
  stag: both(line("M8 -222C14 -236 34 -234 40 -260M20 -234C20 -244 17 -250 18 -260M33 -241C42 -242 48 -246 52 -252", GOLD.base, 5) + shape(polygon([[10, -216, 2], [37, -222, 3], [20, -203, 4]]), GOLD.shade))
    + solid(mirrored([[13, -227, 6], [18, -208, 6], [10, -182, 5], [21, -172, 8], [28, -152, 2]]), GOLD, 22)
    + both(shape(oval(10, -207, 2.5, 3.5), INK)) + shape(mirrored([[5, -222, 2], [3, -188, 2]]), GOLD.lit, 0.8) + muzzle(-185) + line("M-15 -172L0 -162L15 -172", GOLD.shade, 2.5),
  fox: both(shape(polygon([[5, -222, 3], [30, -256, 3], [35, -210, 4]]), GOLD.base) + shape(polygon([[14, -222, 1], [27, -245, 2], [29, -215, 2]]), GOLD.shade))
    + solid(mirrored([[20, -228, 8], [40, -203, 5], [8, -174, 5], [22, -168, 6], [30, -152, 2]]), GOLD, 32)
    + both(shape(polygon([[10, -194, 3], [36, -203, 2], [9, -178, 2]]), GOLD.lit) + shape(oval(14, -207, 4.5, 3), INK)) + muzzle(-184) + line("M-18 -166L0 -157L18 -166", GOLD.shade, 2.5),
  leopard: both(shape(circle(25, -236, 11), GOLD.base) + shape(circle(25, -235, 6), GOLD.shade))
    + solid(mirrored([[24, -243, 14], [35, -216, 14], [24, -182, 11], [26, -166, 5], [32, -152, 2]]), GOLD, 33)
    + shape(oval(-7, -190, 9, 8), GOLD.lit) + shape(oval(7, -190, 9, 8), GOLD.lit) + muzzle(-200) + line("M0 -194V-187M-8 -182Q0 -187 8 -182", INK, 2)
    + both(shape(oval(14, -211, 5, 3.5), INK) + [[7, -231], [18, -227], [27, -219], [26, -203], [25, -191], [13, -169], [23, -161]].map(([x, y]) => shape(oval(x, y, 3, 2.4), GOLD.shade)).join("")),
};

function portraitBottle({ head, juice, accent }: { head: keyof typeof HEADS; juice: string; accent: string }): Portrait {
  return {
    body: box(63, -140, 0, 9, 7), half: 63, top: -140, inner: box(54, -131, -18, 6), glass: "#f6f9fa", liquid: juice, fill: -120,
    behind: solid(box(20, -150, -136, 1), GOLD, 20),
    front: shape(box(45, -112, -28, 4), GOLD.base) + shape(box(42, -109, -31, 3), "#fdf6e3") + line(box(37, -104, -36, 3), accent, 2.5)
      + shape(oval(0, -86, 15, 13), accent) + shape(circle(0, -89, 5), "#fdf6e3") + shape("M-9 -76C-8 -84 8 -84 9 -76Z", "#fdf6e3") + print(-64, [27, 18], INK, 5, 5),
    over: HEADS[head] + solid(box(32, -157, -146, 3, 2), GOLD, 32) + rect(-32, -150, 64, 2, GOLD.shade),
    shine: "M-56 -122V-72",
  };
}

// ---------------------------------------------------------------- Roja, Mancera and Xerjoff, from bottles already drawn

const ROJA_BLUES = ["#a9d8f0", "#7bbfe6", "#4e9fd8", "#2b7bc0", "#195a9f"];
/** Five steps of glass from top to bottom, or one color for clear glass, which takes dark print. */
function roja(steps: readonly string[]): Portrait {
  const drawn = recolor(nicheA["roja-parfums-elysium-pour-homme-parfum-cologne-edc"].draw(), Object.fromEntries(ROJA_BLUES.map((blue, i) => [blue, steps[i] ?? steps[0]])));
  return steps.length > 1 ? drawn : { ...drawn, front: recolor(drawn, { [GOLD.base]: GOLD.shade, [GOLD.lit]: "#5e360a" }).front };
}

/** The house cylinder in colored lacquer, printed straight on. */
const lacquered = (color: string) => mancera({ glass: color, label: color, ink: parseInt(color.slice(3, 5), 16) > 130 ? "#3a230a" : "#f0cd7c" });

/** The Casamorati flacon: puffed shoulders like a sleeve, a tapering body on a foot, a slanted gold cap, a crest and a tassel. */
function casamorati(color: string, crest: string, tassel = color): Portrait {
  const { lit, shade } = paint(color);
  const silk = paint(tassel);
  const shield = (g: number) => polygon([[-29 + g, -86 + g, 3], [-14, -84 + g, 4], [0, -92 + g, 3], [14, -84 + g, 4], [29 - g, -86 + g, 3], [27 - g, -42, 14], [0, -22 - g, 5], [-27 + g, -42, 14]]);
  return {
    body: "M-19 -184H19L24 -174C40 -176 54 -178 64 -172C78 -164 76 -142 60 -140L56 -132L43 -20L52 -10V-4Q52 0 48 0H-48Q-52 0 -52 -4V-10L-43 -20L-56 -132L-60 -140C-76 -142 -78 -164 -64 -172C-54 -178 -40 -176 -24 -174Z",
    half: 68, top: -184, glass: color,
    behind: solid(box(18, -196, -180, 1), GOLD, 18),
    front: line("M-60 -141Q0 -128 60 -141", shade, 3) + line("M-58 -137Q0 -124 58 -137", lit, 1.5, 0.7) + line("M-50 -20H50", shade, 2.5) + [-40, -24, -8, 8, 24, 40].map((x) => place(rect(-5, -4, 10, 8, lit, 0.75), x, -154 + x * x * 0.003, x * 0.3)).join("")
      + line(circle(0, -112, 14), lit, 1.8, 0.7) + shape(shield(0), "#e9e4dc") + shape(shield(3), crest) + shape("M-22 -70C-8 -84 10 -80 22 -72C16 -58 2 -66 -6 -54C-14 -52 -20 -58 -22 -70Z", GOLD.base) + print(-44, [15, 9], GOLD.lit, 4, 4),
    over: solid(polygon([[-15, -264, 2], [23, -236, 3], [17, -190, 1], [-17, -190, 1], [-23, -236, 3]]), GOLD, 22) + line("M-22 -236H23", GOLD.shade, 1.5, 0.7) + solid(box(21, -193, -183, 3), GOLD, 21)
      + line("M-18 -186C-34 -186 -44 -170 -45 -136", silk.shade, 4) + rect(-52, -138, 14, 5, GOLD.base) + shape(polygon([[-52, -133, 0], [-38, -133, 0], [-34, -52, 3], [-57, -52, 3]]), silk.shade)
      + shape(polygon([[-52, -133, 0], [-44, -133, 0], [-44, -52, 1], [-57, -52, 3]]), silk.base) + line("M-48 -130L-51 -54", silk.lit, 1.3, 0.7),
    shine: false,
  };
}

// ---------------------------------------------------------------- Marc-Antoine Barrois: the glass cube

function barrois({ juice, tint }: { juice: string; tint: Material }): Portrait {
  return {
    body: box(76, -152, 0, 4, 4), half: 76, top: -152, inner: box(63, -139, -20, 3), glass: "#f7fafb", liquid: juice, fill: -122,
    behind: solid(box(20, -166, -148, 1), tint, 20) + solid(box(35, -232, -162, 3, 2), BLACK, 35) + rect(-35, -169, 70, 3, tint.base),
    front: line("M-46 -122H46V-36H-46Z", tint.shade, 3) + line("M-40 -116H40V-42H-40Z", tint.base, 2)
      + shape(circle(0, -92, 13), tint.shade) + shape(circle(0, -92, 9), PAPER) + print(-68, [28, 17], INK, 6, 5) + rect(-76, -11, 152, 3, "#ffffff"),
    shine: "M-69 -132V-78",
  };
}

const LE_LABO = "As Santal 33: the exact cap could not be confirmed, and the juice color is approximate.";
const VUITTON = "The house bottle and black cap are known; the juice color is approximate.";
const MARLY = "The house bottle is right; the exact color of this one is from memory.";
const NASOMATTO = "A small heavy bottle under a handmade cap; this scent's own cap could not be confirmed.";

export const nicheD: Drawings = {
  ...family("zoologist", "Animal portraits on black labels are confirmed; the drawn clothes and the black cap with a gold band are approximate.", zoologist, {
    "bat-extrait": { animal: "bat", juice: "#c9a56a" },
    "camel-extrait": { animal: "camel", juice: "#d79a4c" },
    "hummingbird-extrait": { animal: "hummingbird", juice: "#f0dc9c" },
    "tyrannosaurus-rex-extrait": { animal: "rex", juice: "#b8773a" },
  }),
  "zoologist-bee-extrait": { sure: true, note: "The crowned bee in a fur cape and the gold cap are confirmed.", draw: () => zoologist({ animal: "bee", juice: "#e7ae3f", cap: GOLD }) },

  ...family("penhaligons", "The gilt animal head is confirmed; the label is simplified and its color approximate.", portraitBottle, {
    "the-tragedy-of-lord-george-edp": { head: "stag", juice: "#d9a45a", accent: "#7a2331" },
    "the-coveted-duchess-rose-edp": { head: "fox", juice: "#f0c9b8", accent: "#c4567a" },
    "the-revenge-of-lady-blanche-edp": { head: "leopard", juice: "#eee3b4", accent: "#4f7d63" },
  }),
  ...family("penhaligons", "The stoppered bottle with a bow is right; the ribbon color is from memory.", ribboned, {
    "blenheim-bouquet-edt": ["#2b2a33", "#eadf9e"], "english-fern-edt": ["#2f6b45", "#dfe0a0"], "hammam-bouquet-edt": ["#a3283a", "#e2b36c"],
    "juniper-sling-edt": ["#4b6ea8", "#e9ecdf"], "luna-edt": ["#b9cfe6", "#eef0e2"], "sartorial-edt": ["#26355c", "#e3cf98"],
  }),

  ...family("montale", "The aluminium flacon is right; the lacquer color is from memory.", montale, {
    "arabians-tonka-edp": "#2a2023", "chocolate-greedy-edp": "#5a3524", "dark-purple-edp": "#4b2a6e", "honey-aoud-edp": "#c8913a", "intense-cafe-edp": "#7a4f35",
    "mango-manga-edp": "#e8973a", "pure-gold-edp": "#d9b252", "red-vetiver-edp": "#b3262e", "roses-musk-edp": "#eba9bb", "starry-nights-edp": "#22356e",
  }),
  "montale-black-aoud-edp": { sure: true, draw: () => montale("#211d20") },

  "nasomatto-black-afgano-extrait": { sure: true, note: "Smoked oak cap.", draw: () => nasomatto({ juice: "#2e1c12", cap: "#33261f", words: 34 }) },
  "nasomatto-blamage-extrait": { sure: true, note: "Irregular white lacquered hazelnut cap.", draw: () => nasomatto({ juice: "#ead9a2", cap: "#f3eee4", words: 26, finish: "rough" }) },
  "nasomatto-absinth-extrait": { sure: true, note: "Olive wood cap.", draw: () => nasomatto({ juice: "#c9bd6a", cap: "#b58a4c", words: 24 }) },
  "nasomatto-nudiflorum-extrait": { sure: true, note: "Padauk wood cap.", draw: () => nasomatto({ juice: "#e6c493", cap: "#b4482a", words: 31 }) },
  ...family("nasomatto", NASOMATTO, nasomatto, {
    "baraonda-extrait": { juice: "#c67f35", cap: "#8a5530", words: 27 }, "pardon-extrait": { juice: "#8a5128", cap: "#5b3220", words: 20 },
    "china-white-extrait": { juice: "#e6dca6", cap: "#efe9df", words: 30 }, "silver-musk-extrait": { juice: "#eceee6", cap: "#b9bec9", words: 28, finish: "metal" },
    "narcotic-v-extrait": { juice: "#ead27c", cap: "#c99a72", words: 25 },
  }),

  ...family("parfums-de-marly", MARLY, ([color, metal]: readonly [string, Material]) => marlyMen(color, metal), {
    "althair-edp": ["#a98a6a", STEEL], "carlisle-edp": ["#43202c", GOLD], "castley-edp": ["#1f5a66", STEEL], "galloway-edp": ["#e6e4de", STEEL],
    "greenley-edp": ["#2f6b4a", STEEL], "kalan-edp": ["#b8352a", STEEL], "perseus-edp": ["#c98a4a", STEEL], "sedley-edp": ["#a9cfd6", STEEL],
  }),
  ...family("parfums-de-marly", null, ([color, metal]: readonly [string, Material]) => marlyMen(color, metal), { "pegasus-edp": ["#c9cacc", STEEL], "layton-exclusif-edp": ["#263a63", STEEL] }),
  ...family("parfums-de-marly", "Drawn in the shape seen on Valaya. The colors are from memory.", ([color, tassel, frame, ink]: readonly [string, string, string, string]) => marlyWomen(color, tassel, frame, ink), {
    "delina-exclusif-edp": ["#dc7f9b", "#a92f5c", "#f6c3d1", "#6f1f3e"], "delina-la-rosee-edp": ["#f8d9df", "#eaa3b6", "#ffffff", "#b0607a"],
  }),
  ...family("parfums-de-marly", MARLY, ([color, tassel]: readonly [string, string]) => marlyWomen(color, tassel, mix(color, "#ffffff", 0.6), mix(tassel, INK, 0.4)), {
    "cassili-edp": ["#f4b49c", "#d8694f"], "meliora-edp": ["#dcb6cf", "#9d5b88"], "oriana-edp": ["#f6cba6", "#e38a4c"], "palatine-edp": ["#a78cc6", "#5f3f8c"],
  }),

  ...family("maison-francis-kurkdjian", "The house bottle is right; label and juice colors are approximate.", paris, {
    "724-edp": { juice: "#f0ecdc", silver: true, label: "#f4f4f1" }, "a-la-rose-edp": { juice: "#f3c6cd", label: "#f1b9c3", ink: "#8c3a50" },
    "aqua-celestia-edt": { juice: "#cfe6ef", silver: true, label: "#a9cfe0" }, "aqua-universalis-edt": { juice: "#e9f0ee", silver: true },
    "aqua-media-cologne-forte-edp": { juice: "#d3e8b8", silver: true, label: "#bfdc9c" },
    "oud-satin-mood-edp": { juice: "#dcaab6", label: "#8d3f63", ink: "#f8dfa4" }, "oud-satin-mood-extrait": { juice: "#b26a86", label: "#5e2746", ink: "#f8dfa4" },
    "gentle-fluidity-gold-edp": { juice: "#efd7a0" }, "gentle-fluidity-silver-edp": { juice: "#edeee6", silver: true },
    "amyris-femme-edp": { juice: "#f2dca0" }, "aqua-universalis-forte-edp": { juice: "#eae8cc", silver: true, label: "#aeb6c2" },
    "feminin-pluriel-edp": { juice: "#f4d3c4", label: "#f3cfc0" }, "masculin-pluriel-edt": { juice: "#d9dfc0", silver: true, label: "#4a5366", ink: "#eef1f5" },
    "lhomme-a-la-rose-edp": { juice: "#f0cfae", silver: true, label: "#e6a89f" }, "oud-edp": { juice: "#c98a4a", label: "#2a2026", ink: "#f0c668" },
    "petit-matin-edp": { juice: "#f0e4b4", label: "#f7e3a4" },
  }),

  ...family("louis-vuitton", VUITTON, (juice: string) => vuitton({ glass: "#ffffff", liquid: juice }, INK), {
    "afternoon-swim-edp": "#7cc4e4", "attrape-reves-edp": "#f2c6bd", "cactus-garden-edp": "#b4d98a", "california-dream-edp": "#f4a978", "city-of-stars-edp": "#c9a6de",
    "contre-moi-edp": "#f0d8b4", "etoile-filante-edp": "#f3d3d6", "heures-dabsence-edp": "#f1dfa6", "limmensite-edp": "#c4dbea", "meteore-edp": "#e2dfc0",
    "nouveau-monde-edp": "#d9a262", "on-the-beach-edp": "#f8c79a", "pacific-chill-edp": "#a4dcc8", "rose-des-vents-edp": "#f0cdb4", "spell-on-you-edp": "#eeb6c6", "sun-song-edp": "#f6dc6c",
  }),

  ...family("le-labo", LE_LABO, ([juice, title]: readonly [string, number]) => leLabo(juice, [title, 13], [40, 28]), {
    "ambrette-9-edp": ["#f3ecd0", 41], "baie-19-edp": ["#eee6c8", 26], "bergamote-22-edp": ["#f0dfa0", 47], "fleur-doranger-27-edp": ["#f2dda0", 50], "gaiac-10-edp": ["#efe6d0", 32],
    "iris-39-edp": ["#eddcae", 23], "limette-37-edp": ["#eef0c8", 38], "lys-41-edp": ["#f0dca4", 19], "musc-25-edp": ["#f3efe0", 24], "neroli-36-edp": ["#f2e2a8", 35],
    "patchouli-24-edp": ["#c98f4a", 47], "poivre-23-edp": ["#d9a65c", 34], "the-matcha-26-edp": ["#e4e8b8", 49], "the-noir-29-edp": ["#e0b878", 44], "tonka-25-edp": ["#d79a50", 33],
    "tubereuse-40-edp": ["#f2dfa8", 48], "vanille-44-edp": ["#eacb8c", 37], "vetiver-46-edp": ["#d2a964", 36], "ylang-49-edp": ["#efd488", 29],
  }),

  ...family("roja-parfums", "The square bottle and jewelled cap are right; the color of the glass is approximate.", roja, {
    "elysium-pour-homme-parfum": ["#86b9dc", "#5a98c8", "#3777b0", "#1f5790", "#123b6c"], "isola-blu-parfum": ["#b4e6e4", "#84d2d6", "#4fb6c6", "#2694b4", "#156f98"],
    "enigma-pour-homme-parfum": ["#a5673a", "#8a4d29", "#6d381d", "#512614", "#38180d"], "amber-aoud-parfum": ["#e6ad55"], "oligarch-parfum": ["#6b7fa0", "#4f6286", "#384a6e", "#253556", "#182440"],
  }),

  ...family("mancera", "The tall house bottle is right; the exact shade is from memory.", lacquered, { "black-gold-edp": "#241f22", "red-tobacco-edp": "#9c1f25", "roses-vanille-edp": "#eab3c0" }),

  "xerjoff-casamorati-mefisto-edp": { sure: true, note: "Deep blue glass, blue tassel and a many-colored crest.", draw: () => casamorati("#1f35b0", "#c23a2c", "#23528c") },
  ...family("xerjoff", "The Casamorati bottle is right; its color is from memory.", (color: string) => casamorati(color, "#fbf6ea"), {
    "casamorati-bouquet-ideale-edp": "#7c2a34", "casamorati-dama-bianca-edp": "#f3eee4", "casamorati-dolce-amalfi-edp": "#5fb3a8", "casamorati-la-tosca-edp": "#d98a9c", "casamorati-lira-edp": "#d9803c",
  }),
  ...family("xerjoff", "The same bottle as Erba Pura; its color is from memory.", (velvet: string) => xerjoff({ glass: velvet }), { "accento-edp": "#5b3590", "erba-gold-edp": "#d2a84e" }),
  "xerjoff-renaissance-edp": { sure: false, note: "The same bottle as Naxos; the pale green juice is from memory.", draw: () => xerjoff({ glass: "#fbfdf8", liquid: "#e4ebb4", ink: "#5f7a3a" }) },

  ...family("marc-antoine-barrois", "The cube of glass with metallic print is confirmed; the cap and the pattern are guesses.", barrois, {
    "b683-edp": { juice: "#d9a765", tint: GOLD }, "ganymede-edp": { juice: "#efe0ae", tint: STEEL },
  }),
};
