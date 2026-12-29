import {
  BLACK, box, circle, clipped, type Corner, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, PAPER,
  place, polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { byredo, creed, diptyque, nicheA, scattered } from "./nicheA";
import { joMalone, malle, MALLE_NOTE, nicheB } from "./nicheB";

/** One house bottle for many scents: gives each slug its own settings and one shared note. */
const family = <Row extends readonly unknown[]>(house: string, sure: boolean, note: string, draw: (...row: Row) => Portrait, rows: Record<string, Row>): Drawings =>
  Object.fromEntries(Object.entries(rows).map(([scent, row]) => [`${house}-${scent}`, { sure, note, draw: () => draw(...row) }]));
/** An existing drawing with some parts swapped. */
const like = (original: Drawing, change: Partial<Portrait> = {}): Portrait => ({ ...original.draw(), ...change });
const around = (piece: string, x: number, y: number, count: number, start = 0) =>
  Array.from({ length: count }, (_, i) => place(piece, x, y, start + (360 / count) * i)).join("");
const diamond = (y: number, rx: number, ry: number) => mirrored([[0, y - ry, 1], [rx, y, 2], [0, y + ry, 1]]);

// ---------------------------------------------------------------- Acqua di Parma: the Art Deco cylinder

const deco = nicheB["acqua-di-parma-colonia-edc"];

/** The Colonia bottle under a label of another color. */
const colonia = (liquid: string, label: string, ink: string) => like(deco, {
  liquid, front: deco.draw().front + shape(box(38, -124, -42, 2), label) + line(box(34, -120, -46, 1), ink, 1.6)
    + shape(polygon([[-10, -114, 2], [10, -114, 2], [10, -100, 6], [0, -91, 3], [-10, -100, 6]]), ink) + print(-83, [26, 17, 22], ink, 5, 5),
});

const SEA = paint("#2f86c4");
const mediterraneo = (fruit: string, leaf: string) => like(deco, {
  glass: SEA.base, opacity: 0.97, inner: undefined, liquid: undefined,
  behind: solid(box(31, -254, -186, 9, 2), SEA, 31) + ribs(31, -226, -192, 9, SEA.lit, 0.5) + rect(-31, -230, 62, 2.5, SEA.lit),
  front: line(mirrored([[50, -152, 21], [50, -10, 6]]), SEA.lit, 2, 0.6) + shape(box(38, -124, -42, 2), PAPER) + line(box(34, -120, -46, 1), SEA.base, 1.6)
    + shape("M2 -109C8 -119 18 -118 21 -114C15 -107 8 -106 2 -109Z", leaf) + shape(circle(0, -101, 9), fruit) + print(-84, [26, 17, 22], "#1f4e7d", 5, 5),
});

// ---------------------------------------------------------------- Aesop: brown apothecary glass with a two-part label

function aesop(accent: string): Portrait {
  const glass = "#5a3015";
  return {
    body: mirrored([[27, -176, 3], [30, -168, 6], [60, -160, 17], [60, 0, 12]]), half: 60, top: -176, glass, opacity: 0.97,
    behind: solid(box(33, -238, -170, 4, 2), BLACK, 33) + ribs(33, -230, -174, 12, BLACK.lit, 0.4),
    front: rect(-60, -146, 120, 8, "#a5652c", 0.6) + rect(-60, -126, 120, 92, "#f0e6d2") + rect(-60, -126, 120, 28, INK) + print(-116, [28], "#f0e6d2", 6)
      + rect(-60, -98, 120, 8, accent) + print(-84, [40, 40, 32], INK, 3, 5) + line("M0 -58V-40", INK, 1.5) + print(-55, [18, 14], INK, 3, 3, -26) + print(-55, [18, 11], INK, 3, 3, 26),
    shine: "M-46 -148V-132",
  };
}

// ---------------------------------------------------------------- Bond No. 9: the star

function bond(color: string, trim: string, pattern: string, metal: Material = GOLD): Portrait {
  const star = (grow: number) => mirrored([[20 - grow, -196 + grow, 4], [31 - grow, -151, 14], [90 - grow * 1.6, -139 + grow, 17], [57 - grow, -78, 16], [78 - grow * 1.6, -grow, 15], [0, -22 - grow, 26]]);
  return {
    body: star(0), half: 82, top: -196, glass: color,
    behind: solid(box(17, -208, -190, 1), metal, 17),
    front: pattern + line(star(7), trim, 2.5) + shape(circle(0, -98, 27), metal.shade) + shape(circle(-1, -99, 25), metal.base) + line(circle(-1, -99, 19.5), metal.lit, 2)
      + rect(-13, -107, 24, 5, INK) + rect(-9, -98, 16, 4, INK) + rect(-5, -90, 8, 3, INK),
    over: solid(box(25, -252, -201, 7, 3), metal, 25) + rect(-25, -210, 50, 2.5, metal.shade) + rect(-25, -243, 50, 2, metal.shade, 0.6),
    shine: "M-64 -129L-50 -108",
  };
}
const starlet = (x: number, y: number, r: number, color: string) => around(shape(polygon([[-r * 0.32, 0, 0], [0, -r, 0], [r * 0.32, 0, 0]]), color), x, y, 5);
const blossom = (x: number, y: number, r: number, color: string, heart: string) =>
  around(shape(oval(0, -r * 0.6, r * 0.38, r * 0.5), color), x, y, 5) + shape(circle(x, y, r * 0.28), heart);
const scatter = (draw: (x: number, y: number, i: number) => string) =>
  ([[-62, -128], [-34, -140], [38, -138], [66, -126], [-42, -92], [44, -88], [-56, -28], [-30, -48], [2, -56], [32, -46], [58, -26], [0, -146]] as const).map(([x, y], i) => draw(x, y, i)).join("");

// ---------------------------------------------------------------- Clive Christian: the crown

function clive(glass: string, metal: Material): Portrait {
  const crown = "M-33 -206L-40 -236C-34 -230 -27 -230 -23 -240C-17 -231 -9 -232 0 -246C9 -232 17 -231 23 -240C27 -230 34 -230 40 -236L33 -206Z";
  const light = mix(glass, "#ffffff", 0.5);
  return {
    body: mirrored([[24, -178, 3], [27, -168, 8], [66, -160, 12], [62, 0, 8]]), half: 65, top: -178, glass, opacity: 0.95,
    behind: solid(box(19, -194, -172, 1), metal, 19),
    front: line(mirrored([[55, -149, 8], [52, -14, 5]]), light, 2.5, 0.7) + shape(oval(0, -86, 36, 45), metal.shade) + shape(oval(-1, -87, 34, 43), metal.base)
      + shape(oval(0, -86, 28, 37), glass) + line(oval(0, -86, 24, 33), metal.lit, 1.5) + shape(diamond(-106, 6, 7), metal.lit) + print(-90, [17, 12, 7], metal.lit, 5, 5) + rect(-66, -9, 132, 3, light, 0.7),
    over: solid(crown, metal, 38) + solid(box(35, -209, -191, 3), metal, 35) + rect(-35, -194, 70, 2, metal.shade)
      + [[-40, -239], [-23, -243], [23, -243], [40, -239]].map(([x, y]) => shape(circle(x, y, 4), metal.base)).join("") + shape(circle(0, -252, 7), metal.base) + shape(circle(-2, -254, 2.5), metal.lit)
      + [-22, 0, 22].map((x) => shape(circle(x, -201, 4), mix(glass, INK, 0.2)) + shape(circle(x - 1, -202, 1.6), "#ffffff")).join(""),
    shine: "M-54 -140V-104",
  };
}

// ---------------------------------------------------------------- Comme des Garcons: the pebble and the plain slab

const pebble = (size: number) => {
  const p = (x: number, y: number) => `${n(x * size)} ${n(-90 + (y + 90) * size)}`;
  return `M${p(-34, -176)}C${p(18, -194)} ${p(80, -160)} ${p(88, -104)}C${p(95, -50)} ${p(68, 0)} ${p(26, 0)}H${n(-34 * size)}C${p(-72, 0)} ${p(-94, -40)} ${p(-86, -88)}C${p(-80, -134)} ${p(-62, -166)} ${p(-34, -176)}Z`;
};
function stone(glass: string, cap: Material, ink: string, liquid?: string, extra = ""): Portrait {
  return {
    body: pebble(1), half: 89, top: -183, glass, inner: liquid ? pebble(0.87) : undefined, liquid, fill: -146,
    behind: place(solid(box(15, -20, 6, 1), STEEL, 15) + solid(box(22, -58, -10, 4, 2), cap, 22) + rect(-22, -17, 44, 2, cap.lit, 0.7), 8, -178, 6),
    front: (liquid ? "" : shape("M-70 -98C-66 -132 -48 -154 -22 -162C-44 -140 -54 -118 -56 -84C-57 -70 -72 -78 -70 -98Z", "#ffffff", 0.22)) + extra + print(-60, [30, 18], ink, 5, 5, 6),
    shine: liquid ? "M-66 -110V-72" : false,
  };
}

/** The plain upright bottle of the incense, Monocle and Odeur series. */
function series(liquid: string, words: readonly number[], accent: string): Portrait {
  return {
    body: box(49, -190, 0, 4), half: 49, top: -190, inner: box(42, -182, -16, 2), glass: "#f7fafb", liquid, fill: -164,
    behind: solid(box(14, -202, -186, 1), STEEL, 14) + solid(box(21, -250, -198, 2), STEEL, 21) + rect(-21, -205, 42, 2, STEEL.shade),
    front: rect(-34, -128, 4, 76, accent) + print(-124, words, INK, 6, 5, 6) + print(-62, [18, 12], INK, 3, 4, 6) + rect(-49, -8, 98, 2.5, "#ffffff"),
  };
}

// ---------------------------------------------------------------- Creed: the softer flask for women

function creedWoman(glass: string, cap: Material, ink: string, liquid?: string): Portrait {
  const flask = (grow: number): Corner[] => [[18 - grow, -200 + grow, 2], [20 - grow, -180, 14], [54 - grow, -158, 34], [73 - grow, -58, 52], [52 - grow, -grow * 1.4, 24]];
  const raised = mix(glass, glass === "#1c181d" ? "#ffffff" : INK, 0.18);
  return {
    body: mirrored(flask(0)), half: 66, top: -200, glass, inner: liquid ? mirrored(flask(9)) : undefined, liquid, fill: -150,
    behind: solid(box(16, -212, -194, 2), STEEL, 16),
    front: (liquid ? "" : line(mirrored(flask(11).slice(2)), raised, 2.5)) + [-24, -12, 0, 12, 24].map((x) => rect(x - 4, -138, 8, 12, raised)).join("")
      + line("M-40 -58Q0 -42 40 -58", ink, 2) + print(-96, [28, 17], ink, 5, 5),
    over: solid(mirrored([[21, -256, 8], [24, -209, 3]]), cap, 23) + ribs(22, -245, -215, 8, cap.shade, 0.45) + rect(-24, -215, 48, 3, cap.lit, 0.6),
    shine: "M-48 -128V-84",
  };
}

// ---------------------------------------------------------------- Diptyque: more scenes for the oval label

const leaf = (x: number, y: number, turn: number, size = 1) =>
  place(shape(`M0 0C${n(-7 * size)} ${n(-6 * size)} ${n(-6 * size)} ${n(-16 * size)} 0 ${n(-22 * size)}C${n(6 * size)} ${n(-16 * size)} ${n(7 * size)} ${n(-6 * size)} 0 0Z`, INK), x, y, turn);
const rose = (x: number, y: number, r: number) =>
  shape(circle(x, y, r), INK) + line(`M${n(x - r * 0.6)} ${n(y)}A${n(r * 0.6)} ${n(r * 0.6)} 0 1 1 ${n(x + r * 0.3)} ${n(y + r * 0.5)}M${n(x - r * 0.2)} ${n(y + r * 0.15)}A${n(r * 0.28)} ${n(r * 0.28)} 0 1 1 ${n(x + r * 0.25)} ${n(y + r * 0.1)}`, PAPER, 2);
const wave = (y: number) => line(`M-44 ${y}q5.5 -5 11 0t11 0t11 0t11 0t11 0t11 0t11 0t11 0`, INK, 2);

const SCENES = {
  roses: rose(0, -124, 12) + leaf(-10, -120, -70) + leaf(10, -120, 70) + leaf(-4, -134, -30, 0.6) + leaf(4, -134, 30, 0.6) + scattered(-99)
    + rose(-13, -68, 10) + rose(12, -62, 12) + leaf(-20, -62, -120, 0.8) + leaf(0, -78, 10, 0.7) + rect(-40, -48, 80, 10, INK),
  swan: [-32, -18, -4, 10, 24].map((x, i) => leaf(x, -146, 165 + i * 8, 1.1)).join("") + scattered(-108)
    + shape("M-28 -74C-20 -76 -10 -82 2 -78C10 -76 15 -70 14 -64C10 -58 -14 -57 -20 -64Z", INK) + line("M11 -66C20 -74 2 -82 7 -90C10 -95 16 -93 16 -88", INK, 4) + shape("M14 -91L24 -86L15 -85Z", INK) + line("M-17 -71Q-6 -75 4 -70", PAPER, 1.8) + wave(-57) + rect(-44, -52, 88, 18, INK),
  orange: line("M-34 -118Q0 -134 34 -122", INK, 2.5) + blossom(-12, -126, 13, INK, PAPER) + leaf(12, -126, 40, 0.9) + leaf(24, -122, 100, 0.7) + leaf(-28, -121, -60, 0.8) + scattered(-102)
    + shape(circle(-12, -66, 13), INK) + line("M-20 -68A8 8 0 0 1 -14 -75", PAPER, 2) + blossom(16, -66, 14, INK, PAPER) + leaf(-2, -76, 30, 0.7) + rect(-40, -47, 80, 8, INK),
  halves: rect(0, -150, 44, 44, INK) + rect(-44, -80, 44, 44, INK) + [-134, -120].map((y) => shape(circle(-16, y, 5), INK) + shape(circle(16, y, 5), PAPER)).join("") + scattered(-97)
    + [-68, -54].map((y) => shape(circle(-16, y, 5), PAPER) + shape(circle(16, y, 5), INK)).join(""),
  yuzu: line("M-34 -138Q-10 -118 32 -128", INK, 2.5) + shape(circle(-12, -120, 9), INK) + shape(circle(16, -118, 8), INK) + leaf(0, -128, 20, 0.8) + leaf(-24, -132, -40, 0.8) + scattered(-100)
    + shape(circle(-14, -64, 11), INK) + shape(circle(13, -66, 12), INK) + around(rect(-0.8, -8, 1.6, 6, PAPER), 13, -66, 8) + leaf(-2, -74, -10, 0.7) + rect(-40, -47, 80, 8, INK),
  blots: [[-20, -124, 5], [-8, -132, 7], [8, -126, 5], [20, -118, 6], [-26, -112, 3.5], [0, -116, 3.5], [-20, -72, 6], [-4, -66, 8], [14, -72, 5], [24, -78, 3.5], [6, -52, 6], [-14, -54, 4]].map(([x, y, r]) => shape(circle(x, y, r), INK)).join("") + scattered(-97),
  bar: line("M-18 -148V-130M0 -148V-124M18 -148V-130", INK, 2) + shape(circle(-18, -126, 6), INK) + shape(circle(0, -120, 6), INK) + shape(circle(18, -126, 6), INK) + scattered(-103)
    + shape("M-24 -82H-8L-16 -71Z", INK) + line("M-16 -72V-60M-21 -60H-11", INK, 2) + rect(8, -82, 10, 22, INK) + rect(11, -90, 4, 9, INK) + rect(-40, -58, 80, 24, INK) + rect(-30, -52, 60, 2, PAPER),
  liner: line("M4 -108C-8 -112 14 -120 0 -126C-12 -132 12 -138 26 -134", INK, 5) + line("M-10 -108C-22 -114 -4 -122 -18 -130", INK, 4) + scattered(-101)
    + rect(-12, -86, 7, 14, INK) + rect(1, -86, 7, 14, INK) + rect(-22, -74, 42, 6, INK) + shape("M-32 -67H34L26 -54H-24Z", INK) + wave(-50) + wave(-43),
  city: rose(0, -128, 11) + leaf(-9, -126, -70, 0.9) + leaf(9, -126, 70, 0.9) + scattered(-104)
    + shape("M-40 -36V-66L-32 -76H-20L-14 -66V-76L-6 -86H8L14 -76V-62L20 -72H32L40 -60V-36Z", INK) + [-30, -22, -4, 4, 22, 30].map((x) => rect(x - 1.5, -58, 3, 7, PAPER)).join(""),
};

// ---------------------------------------------------------------- Escentric Molecules, Ex Nihilo, Goutal

/** The bare atomiser and printed digits of Molecule 01, with another band. */
const molecule = (band: string, words: readonly number[]) => {
  const first = nicheB["escentric-molecules-molecule-01-edt"];
  return like(first, { front: first.draw().front + rect(-57, -78, 114, 30, band) + print(-71, words, "#ffffff", 7, 4) });
};

function blueTalisman(): Portrait {
  return {
    body: box(63, -168, 0, 12, 9), half: 63, top: -168, inner: box(53, -158, -22, 7), glass: "#5d9fe0", opacity: 0.92, liquid: "#2c67c4", fill: -140,
    behind: solid(box(20, -182, -163, 1), STEEL, 20) + solid(box(35, -236, -178, 4, 2), STEEL, 35) + ribs(35, -228, -188, 13, STEEL.shade, 0.5) + rect(-35, -188, 70, 2.5, STEEL.shade),
    front: print(-96, [32, 21], PAPER, 6, 6) + rect(-10, -60, 20, 2.5, PAPER) + rect(-63, -13, 126, 3, "#ffffff", 0.7),
  };
}

/** Fluted round glass, a gold ball and a ribbon tied at the neck. */
function goutal(liquid: string, ribbon: string): Portrait {
  const silk = paint(ribbon);
  const bow = (side: number) => shape(`M0 -176C${18 * side} -194 ${40 * side} -192 ${41 * side} -178C${41 * side} -164 ${18 * side} -164 0 -176Z`, side < 0 ? silk.base : mix(ribbon, INK, 0.15));
  const body = "M-20 -184H20V-168C52 -166 80 -132 80 -88C80 -44 62 -12 46 0H-46C-62 -12 -80 -44 -80 -88C-80 -132 -52 -166 -20 -168Z";
  return {
    body, half: 80, top: -184, glass: "#fbf8ee", liquid, fill: -136, inner: "M-14 -178H14V-160C46 -156 70 -126 70 -88C70 -52 58 -30 40 -16H-40C-58 -30 -70 -52 -70 -88C-70 -126 -46 -156 -14 -160Z",
    behind: solid(box(13, -204, -180, 1), GOLD, 13),
    // Upright flutes that swell with the glass.
    front: [18, 40, 60].flatMap((x) => [-1, 1].map((side) => line(`M${side * x * 0.3} -168C${side * x} -146 ${side * x * 1.12} -60 ${side * x * 0.6} 0`, "#ffffff", 3, 0.7))).join("")
      + shape(oval(0, -84, 31, 23), GOLD.shade) + shape(oval(0, -84, 28.5, 20.5), PAPER) + print(-92, [17, 11], INK, 5, 5),
    over: solid(circle(0, -224, 25), GOLD, 25) + line("M-22 -213Q0 -204 22 -213", GOLD.shade, 2)
      + shape(polygon([[-4, -178, 1], [-26, -142, 1], [-15, -144, 1], [-9, -136, 1], [4, -176, 1]]), silk.shade) + shape(polygon([[4, -178, 1], [26, -142, 1], [15, -144, 1], [9, -136, 1], [-4, -176, 1]]), silk.base)
      + rect(-20, -180, 40, 7, silk.shade) + bow(-1) + bow(1) + shape(box(6, -184, -168, 3), silk.lit),
    shine: "M-60 -112V-74",
  };
}

// ---------------------------------------------------------------- Initio, Juliette Has a Gun

/** A lacquered block with a lozenge of metal filigree. */
function initio(glass: string, metal: Material): Portrait {
  const cap = glass === PAPER ? IVORY : paint(glass);
  const curl = line("M0 -4C8 -10 14 -20 6 -26C0 -29 -5 -22 1 -19", metal.base, 2.5);
  return {
    body: box(62, -186, 0, 5), half: 62, top: -186, glass,
    behind: solid(box(18, -200, -182, 1), metal, 18),
    front: line(box(54, -178, -8, 3), mix(glass, metal.base, 0.35), 2) + line(diamond(-108, 45, 54), metal.base, 4) + line(diamond(-108, 37, 45), metal.shade, 1.5)
      + around(curl, 0, -108, 4) + around(shape(diamond(-21, 4, 9), metal.shade), 0, -108, 4, 45) + shape(diamond(-108, 9, 11), metal.base) + shape(diamond(-108, 4, 5), metal.lit) + print(-40, [31, 19], metal.shade === STEEL.shade ? STEEL.shade : metal.base, 5, 5),
    over: solid(box(33, -248, -196, 3, 2), cap, 33) + rect(-33, -202, 66, 3, metal.base),
    shine: glass === PAPER ? false : "M-47 -168V-140",
  };
}

const JULIETTE = nicheB["juliette-has-a-gun-not-a-perfume-edp"];
function juliette(glass: string, ink: string, extra = ""): Portrait {
  return like(JULIETTE, {
    glass, front: extra + line(mirrored([[46, -146, 16], [51, -130, 10], [51, -13, 9]]), mix(glass, ink, 0.35), 2)
      + around(shape(oval(0, -10, 5, 9.5), ink), 0, -106, 6) + shape(circle(0, -106, 5), glass) + print(-74, [33, 24], ink, 6, 5) + rect(-19, -51, 38, 3, ink, 0.7),
  });
}

// ---------------------------------------------------------------- Kilian

const WHITE_KILIAN = nicheB["kilian-love-dont-be-shy-edp"];
/** The lacquered block with its engraved shield, in a dark color. */
function kilian(color: string): Portrait {
  const lacquer = paint(color);
  const groove = mix(color, "#ffffff", 0.28);
  return like(WHITE_KILIAN, {
    glass: color,
    behind: solid(box(22, -194, -172, 1), GOLD, 22) + solid(box(33, -248, -190, 3, 2), lacquer, 33) + rect(-33, -197, 66, 4, GOLD.base) + rect(-33, -239, 66, 2, groove),
    front: [70, 58, 46].map((r) => line(circle(0, -89, r), groove, 2)).join("") + around(rect(-1.2, -68, 2.4, 20, groove), 0, -89, 16)
      + shape(circle(0, -89, 43), color) + shape(box(40, -109, -69, 2), GOLD.shade) + shape(box(38, -108, -71, 1), "#eabb55") + print(-101, [27, 18, 23], "#5e360a", 5, 4),
  });
}
const TUMBLER = nicheB["kilian-angels-share-edp"];
/** The cut tumbler with other juice. `depth` says how strongly the amber facets show through. */
const tumbler = (liquid: string, depth: number) => like(TUMBLER, {
  liquid, front: rect(-61, -68, 122, 46, liquid) + `<g opacity="${depth}">${clipped(box(61, -68, -22, 0), TUMBLER.draw().front ?? "")}</g>`
    + shape(diamond(-103, 35, 29), GOLD.shade) + shape(diamond(-104, 32, 26), "#eec262") + print(-109, [16, 10], "#7c4c0d", 5, 4) + rect(-76, -7, 152, 7, "#ffffff", 0.55),
});

// ---------------------------------------------------------------- The drawings

const JUICE = "The house bottle is right; the juice color is from memory.";
const FLASK = "The flask is right; the cap and print colors are from memory.";
const dark = (words: readonly number[]) => ({ ...joMalone("#c98a3a", words), glass: "#2a1a16", opacity: 0.97, inner: undefined, liquid: undefined });
const CLEAR = { glass: "#ffffff", ring: STEEL, raised: "#f4f7fb", ink: "#6d768c" };

export const nicheC: Drawings = {
  ...family("acqua-di-parma", false, "Clear Art Deco bottle and black cap are confirmed; the label color is from memory.", colonia, {
    "colonia-assoluta-edc": ["#eed08a", "#fbf0d2", "#8a5a1c"], "colonia-essenza-edc": ["#f1e6b4", "#1d181e", "#e8c765"], "colonia-intensa-edc": ["#e2b765", "#4a2c1c", "#f0d59a"], "colonia-pura-edc": ["#e6efe0", "#ffffff", "#5d8296"],
  }),
  ...family("acqua-di-parma", false, "The blue glass in the house shape is confirmed; the blue cap and label layout are from memory.", mediterraneo, {
    "arancia-di-capri-edt": ["#f28a2a", "#4f9a4a"], "bergamotto-di-calabria-edt": ["#d9d94a", "#4f9a4a"], "chinotto-di-liguria-edt": ["#7da83a", "#3d7a3c"],
    "fico-di-amalfi-edt": ["#7a4a86", "#4f9a4a"], "mandorlo-di-sicilia-edt": ["#d8a878", "#7da05a"], "mirto-di-panarea-edt": ["#3c4a86", "#4f8a5a"],
  }),
  ...family("aesop", false, "Brown apothecary glass, black cap and wrapped label are known; the stripe color is a guess.", aesop, {
    "eidesis-edp": ["#8d9a94"], "gloam-edp": ["#c98a5a"], "hwyl-edp": ["#5f7a5a"], "karst-edp": ["#7f98a8"], "marrakech-intense-edt": ["#c46a3a"], "rozu-edp": ["#c9808a"], "tacit-edp": ["#a8a65a"],
  }),
  "bond-no-9-nuits-de-noho-edp": { sure: false, note: "Star bottle in blue with a star pattern is confirmed; the trim is from memory.",
    draw: () => bond("#23408f", "#a9c0f2", scatter((x, y, i) => starlet(x, y, i % 2 ? 9 : 12, "#dfe8ff")), STEEL) },
  "bond-no-9-chinatown-edp": { sure: false, note: "Star bottle with plum blossom is confirmed; the pink ground is from memory.",
    draw: () => bond("#d8437a", "#f7cf74", line("M-80 -120Q-40 -150 0 -142T80 -130M-66 -10Q-30 -60 0 -56T64 -14", "#7a1f3f", 3) + scatter((x, y, i) => blossom(x, y, i % 2 ? 12 : 15, "#ffe3ea", "#f2b93c"))) },
  "bond-no-9-bleecker-street-edp": { sure: false, note: "The star shape is right; the colors are from memory.",
    draw: () => bond("#6f3f8f", "#cfa7e6", scatter((x, y, i) => shape(circle(x, y, i % 2 ? 7 : 11), i % 3 ? "#8fc65a" : "#b48ad0")), STEEL) },
  "bond-no-9-new-haarlem-edp": { sure: false, note: "The star shape is right; the coffee brown is from memory.", draw: () => bond("#5a3222", "#d9a066", scatter((x, y, i) => place(rect(-14, -3, 28, 6, i % 2 ? "#8a5232" : "#7a4329"), x, y, 45))) },
  "bond-no-9-the-scent-of-peace-edp": { sure: false, note: "The star shape is right; the colors are from memory.", draw: () => bond("#a9d8e6", "#ffffff", scatter((x, y, i) => starlet(x, y, i % 2 ? 9 : 13, "#e9f7fb")), STEEL) },
  ...family("byredo", false, JUICE, byredo, {
    "accord-oud-edp": ["#e0a45c", [25, 14]], "bibliotheque-edp": ["#f0cdb0", [31]], "black-saffron-edp": ["#e8b878", [18, 22]], "blanche-edp": ["#f6f3ec", [23]], "eleventh-hour-edp": ["#e3bd8e", [26, 15]],
    "flowerhead-edp": ["#eef0d2", [32]], "gypsy-water-edp": ["#f2ddb0", [18, 17]], "inflorescence-edp": ["#f3efd6", [33]], "la-tulipe-edp": ["#f5e4dc", [28]], "lil-fleur-edp": ["#f2c6b0", [10, 18]],
    "m-mink-edp": ["#e6c890", [6, 15]], "oud-immortel-edp": ["#d99a58", [13, 27]], "pulp-edp": ["#f4c6a0", [16]], "rose-of-no-mans-land-edp": ["#f4c3c4", [17, 30]], "slow-dance-edp": ["#ecc794", [15, 19]],
    "sundazed-edp": ["#f7e29a", [28]], "super-cedar-edp": ["#f3ead6", [19, 17]], "velvet-haze-edp": ["#e9c79c", [21, 14]], "young-rose-edp": ["#f3cfcf", [20, 15]],
  }),
  ...family("clive-christian", false, "The crown stopper is the house signature; the glass colors and oval plate are from memory.", clive, { "1872-masculine-parfum": ["#2c6b4a", GOLD], "x-masculine-parfum": ["#2b4c86", STEEL] }),
  ...family("comme-des-garcons", false, "The pebble is right; finish and cap are from memory.", stone, {
    "comme-des-garcons-edp": ["#fbf4e6", BLACK, INK, "#d99a45"], "2-edp": ["#c9ced9", STEEL, INK], "2-man-edt": ["#7d8493", STEEL, PAPER], "black-edt": ["#1e1a20", BLACK, "#c8c3cc"],
    "blackpepper-edp": ["#3a2c2a", BLACK, "#e6d6c0", undefined, scatter((x, y, i) => shape(circle(x * 0.9, y - 8, i % 2 ? 2.5 : 4), "#15100f"))],
    "wonderwood-edp": ["#c79a63", BLACK, INK, undefined, line("M-92 -140Q0 -110 92 -146M-92 -112Q0 -84 92 -116M-92 -30Q0 -14 92 -34", "#9a6b38", 3)],
  }),
  ...family("comme-des-garcons", false, "Drawn as the plain upright bottle these series share; print layout is from memory.", series, {
    "avignon-edt": ["#ecd9a8", [24, 14], "#a8262c"], "kyoto-edt": ["#e6e4b8", [16, 14], "#3f6b4a"], "hinoki-edt": ["#eadfb8", [19, 12], "#1d181e"], "odeur-53-edt": ["#f1f3f0", [18, 8], "#8a93a5"],
  }),
  "creed-viking-edp": { sure: false, note: "Clear flask with a textured dark orange band is confirmed; the black cap is from memory.",
    draw: () => {
      const flask = creed({ ...CLEAR, cap: BLACK, liquid: "#efd9a0" });
      return { ...flask, front: flask.front + rect(-72, -104, 144, 74, "#b8421f") + [-96, -86, -76, -66, -56, -46, -38].map((y, i) => line(`M-72 ${y}${"q6 -4 12 0t12 0".repeat(6)}`, i % 2 ? "#8f2e14" : "#d2603a", 1.8)).join("")
        + shape("M-22 -64H22C18 -52 -18 -52 -22 -64Z", "#ffe1c4") + shape("M-13 -88H13V-69H-13Z", "#ffe1c4") + rect(-1, -92, 2, 28, "#ffe1c4") + print(-45, [22], "#ffe1c4", 4) };
    } },
  ...Object.fromEntries(([
    ["aventus-cologne", { ...CLEAR, cap: STEEL, liquid: "#e9ecd0", label: "#c9ced8", ink: "#2a2630" }],
    ["bois-du-portugal", { ...CLEAR, cap: BLACK, liquid: "#e9c988" }], ["erolfa", { ...CLEAR, cap: paint("#24406e"), liquid: "#e9efd9", ink: "#24406e" }],
    ["himalaya", { ...CLEAR, glass: "#a9afba", cap: STEEL, raised: "#d5d9e1", ink: "#3b4152" }], ["neroli-sauvage", { ...CLEAR, cap: BLACK, liquid: "#f1edc4" }],
    ["original-santal", { ...CLEAR, glass: "#b3202a", cap: GOLD, ring: GOLD, raised: "#dc6a60", ink: "#f6d483" }], ["original-vetiver", { ...CLEAR, glass: "#a9cf92", cap: paint("#4f8a4c"), raised: "#d3e8c4", ink: "#2f5a34" }],
    ["royal-oud", { ...CLEAR, cap: BLACK, liquid: "#edd6a4", label: "#6b3b22", ink: "#f0d59a" }], ["royal-water", { ...CLEAR, cap: STEEL, liquid: "#cfe6f2", ink: "#3a5a8a" }],
    ["tabarome-millesime", { ...CLEAR, cap: BLACK, liquid: "#e2c27c", label: "#2c2622", ink: "#e9cf9a" }], ["virgin-island-water", { ...CLEAR, cap: STEEL, liquid: "#eef2c8", ink: "#4f8a7a" }],
  ] as const).map(([scent, flask]) => [`creed-${scent}-edp`, { sure: false, note: FLASK, draw: () => creed(flask) }])),
  ...family("creed", false, "The softer flask for women is from memory, as is the exact color.", creedWoman, {
    "aventus-for-her-edp": ["#fff6f4", STEEL, "#8a5a72", "#f6d3d0"], "carmina-edp": ["#a81f44", GOLD, "#ffd9b8"], "fleurissimo-edp": ["#fbfaf4", STEEL, "#6d768c", "#f3ecc8"],
    "love-in-black-edp": ["#1c181d", BLACK, "#d5d2dc"], "love-in-white-edp": ["#fdfcf9", IVORY, "#8a8fa3"], "spring-flower-edp": ["#f3b3c6", STEEL, "#9a3f62"], "wind-flowers-edp": ["#fbe3e6", STEEL, "#a2566c", "#f5c4cb"],
  }),
  ...family("diptyque", false, "The oval bottle is right; the picture follows the scent's name and story, not a confirmed label.", diptyque, {
    "eau-capitale-edp": ["#f4d9c8", SCENES.city], "eau-des-sens-edt": ["#f3ecc6", SCENES.orange], "eau-duelle-edp": ["#e3b878", SCENES.halves], "eau-duelle-edt": ["#f1e2b8", SCENES.halves], "eau-rose-edt": ["#f6dcd8", SCENES.roses],
    "leau-papier-edt": ["#f2f0e6", SCENES.blots], "lombre-dans-leau-edp": ["#dfe3a0", SCENES.swan], "lombre-dans-leau-edt": ["#eceebc", SCENES.swan], "orpheon-edp": ["#eed6a2", SCENES.bar],
    "oyedo-edt": ["#f3eaa6", SCENES.yuzu], "volutes-edp": ["#d9a25e", SCENES.liner],
  }),
  "diptyque-philosykos-edp": { sure: false, note: JUICE, draw: () => like(nicheA["diptyque-philosykos-edt"], { liquid: "#dcdc92" }) },
  "diptyque-tam-dao-edp": { sure: false, note: nicheA["diptyque-tam-dao-edt"].note, draw: () => like(nicheA["diptyque-tam-dao-edt"], { liquid: "#e3c57e" }) },
  "diptyque-do-son-edp": { sure: false, note: nicheA["diptyque-do-son-edt"].note, draw: () => like(nicheA["diptyque-do-son-edt"], { liquid: "#efdcb4" }) },
  ...family("escentric-molecules", false, "The bottle without a cap is right; the printed digits and band color are from memory.", molecule, {
    "escentric-01-edt": ["#4a4f5c", [38, 24]], "molecule-01-iris-edt": ["#8f7fb8", [35, 18]], "molecule-01-mandarin-edt": ["#e8833a", [35, 30]], "molecule-02-edt": ["#5f8fb0", [35, 26]], "molecule-03-edt": ["#6f9a6a", [35, 26]], "molecule-04-edt": ["#c9788a", [35, 26]],
  }),
  "ex-nihilo-blue-talisman-edp": { sure: false, note: "Blue glass and a ridged silver cap are from memory.", draw: blueTalisman },
  ...family("frederic-malle", false, MALLE_NOTE, malle, {
    "dans-tes-bras-edp": ["#ead9b0", "#a81f2b", [18, 22]], "en-passant-edp": ["#eef0d8", "#1d181e", [11, 25]], "french-lover-edp": ["#e6d79a", "#1d181e", [22, 18]], "geranium-pour-monsieur-edp": ["#d5e6c4", "#1d181e", [26, 27]],
    "iris-poudre-edp": ["#f0dcb4", "#a81f2b", [13, 23]], "le-parfum-de-therese-edp": ["#e9c680", "#a81f2b", [26, 23]], "lipstick-rose-edp": ["#f3cfc6", "#a81f2b", [25, 16]], "lys-mediterranee-edp": ["#eeeac0", "#1d181e", [10, 29]],
    "noir-epices-edp": ["#dba457", "#1d181e", [14, 21]], "rose-and-cuir-edp": ["#efd0a8", "#a81f2b", [17, 20]], "superstitious-edp": ["#e6bc6a", "#1d181e", [30]], "synthetic-jungle-edp": ["#cfe0a4", "#1d181e", [26, 20]],
    "the-night-edp": ["#a8501e", "#1d181e", [10, 18]], "une-fleur-de-cassie-edp": ["#e8c872", "#1d181e", [24, 19]], "une-rose-edp": ["#eab39a", "#a81f2b", [12, 15]], "vetiver-extraordinaire-edp": ["#e3e0a8", "#1d181e", [21, 29]],
  }),
  ...family("goutal", false, "Fluted round glass, gold ball and neck ribbon are the classic house bottle, drawn from memory.", goutal, { "eau-dhadrien-edt": ["#eee79a", "#d9b23c"], "petite-cherie-edp": ["#f6d8c4", "#eda5b6"] }),
  ...family("initio", false, "Retailers describe the block, its color and the filigree lozenge; the cap is from memory.", initio, {
    "paragon-extrait": [PAPER, ROSE_GOLD], "rehab-extrait": [PAPER, STEEL], "side-effect-edp": ["#33204a", GOLD], "atomic-rose-edp": ["#4a1f55", GOLD],
  }),
  "initio-musk-therapy-extrait": { sure: false, note: "A white bottle is reported; the emblem metal is a guess.", draw: () => initio(PAPER, GOLD) },
  "initio-oud-for-happiness-edp": { sure: false, note: "Drawn as its sibling Oud for Greatness.", draw: () => like(nicheA["initio-oud-for-greatness-edp"]) },
  ...family("jo-malone-london", false, JUICE, joMalone, {
    "blackberry-and-bay-edc": ["#ecd9dc", [31, 15]], "earl-grey-and-cucumber-edc": ["#f0e8c0", [25, 26]], "english-oak-and-hazelnut-edc": ["#ecd9a4", [28, 25]], "grapefruit-edc": ["#f3e6b0", [27]], "honeysuckle-and-davana-edc": ["#f2e4b4", [30, 21]],
    "lime-basil-and-mandarin-edc": ["#eaeab0", [27, 24]], "mimosa-and-cardamom-edc": ["#f3e3a4", [23, 27]], "nectarine-blossom-and-honey-edc": ["#f6d9ae", [30, 26]], "orange-blossom-edc": ["#f4e6c0", [18, 23]],
    "peony-and-blush-suede-edc": ["#f6d6d6", [21, 28]], "pomegranate-noir-edc": ["#f0c8b0", [31, 13]], "red-roses-edc": ["#f7e0d4", [13, 18]], "wild-bluebell-edc": ["#e3e8f0", [15, 24]],
  }),
  ...family("jo-malone-london", true, "The Cologne Intense line comes in dark glass.", (...words: number[]) => dark(words), {
    "bronze-wood-and-leather-edc": [31, 21], "cypress-and-grapevine-edc": [24, 27], "dark-amber-and-ginger-lily-edc": [29, 28], "myrrh-and-tonka-edc": [17, 18], "oud-and-bergamot-edc": [13, 27],
    "scarlet-poppy-edc": [21, 17], "tuberose-angelica-edc": [26, 23], "velvet-rose-and-oud-edc": [29, 12],
  }),
  ...family("juliette-has-a-gun", false, "The metallic cap is confirmed; the bottle color is from memory.", juliette, {
    "lady-vengeance-edp": ["#1f1a22", "#d9d5e0"], "vengeance-extreme-edp": ["#3b1430", "#e8b8c8"], "miss-charming-edp": ["#f2a7bd", "#8a2048"], "vanilla-vibes-edp": ["#f3e2c2", "#9a6a34"], "sunny-side-up-edp": ["#f6c64a", "#8a4a12"], "musc-invisible-edp": ["#f7ecec", "#a4848e"],
  }),
  "juliette-has-a-gun-magnolia-bliss-edp": { sure: false, note: "Sunset shades and a metallic cap are confirmed; the order of the shades is a guess.",
    draw: () => juliette("#f6a88c", "#7a2a4a", ["#f8c08a", "#f7a98c", "#f092a2", "#d489b8"].map((shade, i) => rect(-62, -158 + i * 40, 124, 41, shade)).join("")) },
  "juliette-has-a-gun-pear-inc-edp": { sure: false, note: "Golden tones and a metallic cap are confirmed; the exact shade is a guess.", draw: () => juliette("#ecc765", "#6b4a12") },
  ...family("kilian", false, "Black lacquer, shield engraving and gold plate are known; the cap is from memory.", kilian, {
    "a-taste-of-heaven-edp": ["#1d191f"], "back-to-black-edp": ["#1d191f"], "black-phantom-edp": ["#1d191f"], "dark-lord-edp": ["#1d191f"], "intoxicated-edp": ["#1d191f"], "straight-to-heaven-edp": ["#1d191f"],
  }),
  "kilian-moonlight-in-heaven-edp": { sure: false, note: "The house block is right; the blue-green lacquer is from memory.", draw: () => kilian("#3f8f9c") },
  ...family("kilian", false, "White lacquer version of the house block; whether the cap is white or gold is not confirmed.", () => like(WHITE_KILIAN), { "good-girl-gone-bad-edp": [], "rolling-in-love-edp": [], "voulez-vous-coucher-avec-moi-edp": [] }),
  ...family("kilian", false, "Drawn as the cut tumbler of its sibling Angels' Share; the juice color is from memory.", tumbler, {
    "old-fashioned-edp": ["#d98a3a", 1], "apple-brandy-on-the-rocks-edp": ["#dfa04a", 0.75], "roses-on-ice-edp": ["#f3d3c8", 0.22],
  }),
};
