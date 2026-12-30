import {
  BLACK, box, circle, clipped, type Corner, CRYSTAL, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, PAPER,
  place, polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { byredo, creed, diptyque, flaredCap, nicheA, scattered } from "./nicheA";
import { joMalone, juliette, kilian, malle, MALLE_NOTE, nicheB, parma, tumbler } from "./nicheB";

/** One house bottle for many scents: gives each slug its own settings and one shared note. */
const family = <Row extends readonly unknown[]>(house: string, sure: boolean, note: string, draw: (...row: Row) => Portrait, rows: Record<string, Row>): Drawings =>
  Object.fromEntries(Object.entries(rows).map(([scent, row]) => [`${house}-${scent}`, { sure, note, draw: () => draw(...row) }]));
/** An existing drawing with some parts swapped. */
const like = (original: Drawing, change: Partial<Portrait> = {}): Portrait => ({ ...original.draw(), ...change });
const around = (piece: string, x: number, y: number, count: number, start = 0) =>
  Array.from({ length: count }, (_, i) => place(piece, x, y, start + (360 / count) * i)).join("");
const diamond = (y: number, rx: number, ry: number) => mirrored([[0, y - ry, 1], [rx, y, 2], [0, y + ry, 1]]);

// ---------------------------------------------------------------- Acqua di Parma: the Art Deco cylinder

/** The Mediterranean line: the same bottle in sea blue, with the fruit or leaf on a white label. */
const SEA = paint("#2f86c4");
const mediterraneo = (fruit: string, leaf: string): Portrait => {
  const bottle = parma({ glass: SEA.base, label: PAPER, ink: "#1f4e7d", cap: SEA });
  return { ...bottle, front: bottle.front + rect(-30, -76, 60, 34, PAPER) + shape("M2 -68C8 -78 18 -77 21 -73C15 -66 8 -65 2 -68Z", leaf) + shape(circle(0, -58, 10), fruit) };
};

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

/** A star with a long neck under a flat round knob, all in one color, with the house token on its chest. */
function bond(color: string, trim: string, pattern: string, metal: Material = GOLD): Portrait {
  const star = "M-19 -176H19L28 -165L82 -160Q95 -158 90 -144C81 -124 62 -108 62 -90C62 -62 79 -38 91 -14Q96 0 82 0H-82Q-96 0 -91 -14C-79 -38 -62 -62 -62 -90C-62 -108 -81 -124 -90 -144Q-95 -158 -82 -160L-28 -165Z";
  const lacquer = paint(color);
  return {
    body: star, half: 84, top: -176, glass: color,
    behind: solid("M-26 -216C-15 -206 -14 -194 -19 -172H19C14 -194 15 -206 26 -216Z", lacquer, 20) + solid(box(47, -230, -213, 8), lacquer, 47) + line("M-40 -228H40", lacquer.lit, 1.5, 0.8),
    front: pattern + line(star, trim, 4, 0.6) + shape(circle(0, -84, 29), metal.shade) + shape(circle(-1, -85, 27), metal.base) + line(circle(-1, -85, 20.5), metal.lit, 2)
      + rect(-13, -93, 24, 5, INK) + rect(-9, -84, 16, 4, INK) + rect(-5, -76, 8, 3, INK),
    shine: "M-74 -144L-62 -124",
  };
}
const starlet = (x: number, y: number, r: number, color: string) => shape(`M${Array.from({ length: 10 }, (_, i) => {
  const reach = i % 2 ? r * 0.42 : r, turn = (i * Math.PI) / 5;
  return `${n(x + reach * Math.sin(turn))} ${n(y - reach * Math.cos(turn))}`;
}).join("L")}Z`, color);
/** Five round petals cut as one piece. */
const blossom = (x: number, y: number, r: number, color: string, heart: string) =>
  shape(Array.from({ length: 5 }, (_, i) => circle(x + r * 0.58 * Math.sin(i * 1.2566), y - r * 0.58 * Math.cos(i * 1.2566), r * 0.4)).join(""), color) + shape(circle(x, y, r * 0.28), heart);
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

/** High shoulders tapering to a small foot, with the flared cap. `bow` is the ribbon tied at the neck. */
function creedWoman(glass: string, cap: Material, ink: string, liquid?: string, bow?: string): Portrait {
  const urn = (grow: number): Corner[] => [[16 - grow, -192 + grow, 2], [18 - grow, -172 + grow, 8], [67 - grow, -156 + grow, 20], [64 - grow, -92, 40], [37 - grow, -16, 8], [47 - grow, -8 - grow, 4], [47 - grow, -grow, 4]];
  const raised = mix(glass, glass === "#1c181d" ? "#ffffff" : INK, 0.16);
  const silk = bow ? paint(bow) : STEEL;
  const wing = shape("M4 -186C20 -200 38 -192 50 -198C46 -188 48 -182 40 -176C28 -178 14 -176 4 -180Z", silk.base) + line("M8 -184Q26 -190 42 -190", silk.shade, 1.8);
  return {
    body: mirrored(urn(0)), half: 63, top: -192, glass, inner: liquid ? mirrored(urn(8)) : undefined, liquid, fill: -142,
    behind: solid(box(18, -200, -184, 2), STEEL, 18),
    front: line("M-40 -132C-34 -90 -18 -80 0 -62C18 -80 34 -90 40 -132M0 -128V-66M-18 -122C-14 -104 -6 -98 0 -92C6 -98 14 -104 18 -122", raised, 3)
      + print(-154, [20, 13], ink, 4.5, 4) + [-28, -14, 0, 14, 28].map((x) => rect(x - 5, -54, 10, 10, ink)).join("") + line("M-36 -30C-20 -40 16 -32 36 -36M36 -30C20 -40 -16 -32 -36 -36", ink, 1.8),
    over: flaredCap(cap) + (bow ? wing + `<g transform="scale(-1 1)">${wing}</g>` + shape(box(7, -190, -176, 3), silk.lit) : ""),
    shine: "M-54 -142V-112",
  };
}

/** The modern women's flacon: a broad soft body under a wide slab of cut crystal. */
function creedCrystal(liquid: string, ink: string): Portrait {
  const egg = (g: number) => `M${-52 + g} ${-176 + g}H${52 - g}C${58 - g} -150 ${82 - g} -110 ${82 - g} -66C${82 - g} -34 ${72 - g} -14 ${58 - g} ${-g}H${-58 + g}C${-72 + g} -14 ${-82 + g} -34 ${-82 + g} -66C${-82 + g} -110 ${-58 + g} -150 ${-52 + g} ${-176 + g}Z`;
  return {
    body: egg(0), half: 80, top: -176, inner: egg(9), glass: "#ffffff", liquid, fill: -160,
    behind: solid(box(18, -192, -172, 1), STEEL, 18)
      + clipped(mirrored([[62, -240, 2], [66, -222, 2], [54, -188, 3]]), rect(-70, -242, 140, 56, CRYSTAL.base) + shape(polygon([[-66, -222, 0], [66, -222, 0], [54, -186, 0], [20, -186, 0]]), CRYSTAL.shade) + rect(-60, -240, 120, 6, "#ffffff")
        + shape(polygon([[-66, -222, 0], [-30, -222, 0], [-22, -188, 0], [-54, -188, 0]]), "#ffffff", 0.7) + rect(-12, -232, 24, 44, STEEL.base) + rect(3, -232, 9, 44, STEEL.shade)),
    front: [-30, -18, -6, 6, 18, 30].map((x) => rect(x - 4, -138 + x * x * 0.006, 8, 7, ink)).join("")
      + around(shape(oval(0, -11, 8, 11), ink, 0.45), 0, -88, 5) + shape(circle(0, -88, 5), ink, 0.7) + line("M0 -76Q4 -66 -4 -58", ink, 3, 0.5)
      + [-28, -14, 0, 14, 28].map((x) => rect(x - 5, -48, 10, 10, ink)).join("") + line("M-36 -26C-20 -36 16 -28 36 -32M36 -26C20 -36 -16 -28 -36 -32", ink, 1.8),
    shine: "M-64 -100V-60",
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

/** The house bottle in a color, with its print in one ink. */
const gun = (glass: string, ink: string, extra = "") => juliette({ glass, ink, name: ink, cap: STEEL, extra });

// ---------------------------------------------------------------- The drawings

const JUICE = "The house bottle is right; the juice color is from memory.";
const FLASK = "The flask is right; the cap and print colors are from memory.";
const intense = (words: readonly number[]) => joMalone("", words, { glass: "#1f1b20", label: "#c9c8cd" });
const CLEAR = { glass: "#ffffff", ring: STEEL, raised: "#c3c9d4", ink: "#6d768c" };
const GUNMETAL = paint("#5a5b62");

export const nicheC: Drawings = {
  "acqua-di-parma-colonia-pura-edc": { sure: true, draw: () => parma({ liquid: "#f7f5ee", label: "#6a676d", ink: "#dcdadd", cap: paint("#4b4546") }) },
  "acqua-di-parma-colonia-intensa-edc": { sure: true, draw: () => parma({ liquid: "#eae2b0", label: "#8d7768", ink: "#2d2522", cap: paint("#b9b2a6") }) },
  ...family("acqua-di-parma", false, "The house bottle is right; the label and cap colors are from memory.", (liquid: string, label: string, ink: string) => parma({ liquid, label, ink, cap: BLACK }), {
    "colonia-assoluta-edc": ["#eed08a", "#fbf0d2", "#8a5a1c"], "colonia-essenza-edc": ["#f1e6b4", "#1d181e", "#e8c765"],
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
  "creed-viking-edp": { sure: true, note: "A plain diamond stands in for the longship.",
    draw: () => creed({ ...CLEAR, cap: STEEL, raised: "#b5862e", ink: "#b3262e", liquid: "#f3dfa8", band: "#c4252d", plate: "#e6dcdc", plateX: 18 }) },
  "creed-himalaya-edp": { sure: true, draw: () => creed({ glass: "#a6a9af", cap: GUNMETAL, ring: STEEL, raised: "#c9ccd2", ink: "#d3d6dc" }) },
  "creed-royal-water-edp": { sure: true, draw: () => creed({ ...CLEAR, cap: GUNMETAL, liquid: "#f4f5ec", ink: "#d5d8dc" }) },
  "creed-original-vetiver-edp": { sure: true, note: "Clear glass that deepens to green at the foot, drawn in flat steps.",
    draw: () => creed({ ...CLEAR, cap: paint("#3a3b40"), liquid: "#edf5e2", ink: "#f2fbef", steps: ["#cfeac5", "#9ed79a", "#5fbb68", "#2d9a48", "#1c7a38"] }) },
  "creed-virgin-island-water-edp": { sure: true, draw: () => creed({ ...CLEAR, cap: GUNMETAL, liquid: "#f3f5f4", shield: "#35363d", ink: "#c9ccd6" }) },
  "creed-aventus-for-her-edp": { sure: true, note: "The men's flask with a white cap, gold letters and a rose-beige label.",
    draw: () => creed({ ...CLEAR, cap: IVORY, raised: "#c89a45", ink: "#fff6ea", liquid: "#f8f5dc", plate: "#b39a86", plateX: 14 }) },
  ...Object.fromEntries(([
    ["aventus-cologne", { ...CLEAR, cap: STEEL, liquid: "#eef0dc", band: "#8c929d", plate: "#e3e6ec", ink: "#2a2630" }],
    ["bois-du-portugal", { ...CLEAR, cap: BLACK, liquid: "#efdcaa" }], ["erolfa", { ...CLEAR, cap: paint("#24406e"), liquid: "#eef2e4", ink: "#24406e" }],
    ["neroli-sauvage", { ...CLEAR, cap: BLACK, liquid: "#f4f1d6" }], ["original-santal", { ...CLEAR, glass: "#b3202a", cap: GOLD, ring: GOLD, raised: "#dc6a60", ink: "#f6d483" }],
    ["royal-oud", { ...CLEAR, cap: BLACK, liquid: "#edd6a4", shield: "#6b3b22", ink: "#f0d59a" }], ["tabarome-millesime", { ...CLEAR, cap: BLACK, liquid: "#e2c27c", shield: "#2c2622", ink: "#e9cf9a" }],
  ] as const).map(([scent, flask]) => [`creed-${scent}-edp`, { sure: false, note: FLASK, draw: () => creed(flask) }])),
  "creed-love-in-white-edp": { sure: true, draw: () => creedWoman("#f3f0e2", IVORY, "#a9a89c", undefined, "#c4c6c6") },
  "creed-wind-flowers-edp": { sure: true, draw: () => creedCrystal("#f5bfae", "#fff1ea") },
  "creed-carmina-edp": { sure: false, note: "Drawn as its sibling Wind Flowers; the crimson is from memory.", draw: () => creedCrystal("#b8234a", "#ffd9d0") },
  ...family("creed", false, "The older women's bottle is right; the colors and cap are from memory.", creedWoman, {
    "fleurissimo-edp": ["#fbfaf4", BLACK, "#6d768c", "#f3ecc8"], "love-in-black-edp": ["#1c181d", BLACK, "#d5d2dc", undefined, "#2b2830"], "spring-flower-edp": ["#f3b3c6", paint("#f0a3ba"), "#9a3f62"],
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
  ...family("jo-malone-london", true, "Seen in the shop: the house bottle and this pale juice.", joMalone, {
    "lime-basil-and-mandarin-edc": ["#f1efae", [27, 24]], "orange-blossom-edc": ["#efeada", [18, 23]], "red-roses-edc": ["#f3f3ef", [13, 18]], "nectarine-blossom-and-honey-edc": ["#f5eedd", [30, 26]],
    "wild-bluebell-edc": ["#f0f0e2", [15, 24]], "english-oak-and-hazelnut-edc": ["#efeba6", [28, 25]],
  }),
  ...family("jo-malone-london", false, JUICE, joMalone, {
    "blackberry-and-bay-edc": ["#ecd9dc", [31, 15]], "earl-grey-and-cucumber-edc": ["#f0e8c0", [25, 26]], "grapefruit-edc": ["#f3e6b0", [27]], "honeysuckle-and-davana-edc": ["#f2e4b4", [30, 21]],
    "mimosa-and-cardamom-edc": ["#f3e3a4", [23, 27]], 
    "peony-and-blush-suede-edc": ["#f6d6d6", [21, 28]], "pomegranate-noir-edc": ["#f0c8b0", [31, 13]],
  }),
  ...family("jo-malone-london", true, "The Cologne Intense line comes in black glass with a grey label.", (...words: number[]) => intense(words), {
    "bronze-wood-and-leather-edc": [31, 21], "oud-and-bergamot-edc": [13, 27],
  }),
  ...family("jo-malone-london", false, "Drawn as the other Cologne Intense bottles; this one was not seen.", (...words: number[]) => intense(words), {
    "cypress-and-grapevine-edc": [24, 27], "dark-amber-and-ginger-lily-edc": [29, 28], "myrrh-and-tonka-edc": [17, 18], "scarlet-poppy-edc": [21, 17],
  }),
  "jo-malone-london-velvet-rose-and-oud-edc": { sure: true, note: "The newer bottle: deep plum glass printed straight on, with no label.", draw: () => joMalone("", [29, 12], { glass: "#35202f" }) },
  "jo-malone-london-tuberose-angelica-edc": { sure: false, note: "Drawn in the black glass of its line, but one shop shows it in clear glass.", draw: () => intense([26, 23]) },
  ...family("juliette-has-a-gun", false, "The house bottle is right; its color is from memory.", gun, {
    "lady-vengeance-edp": ["#1f1a22", "#d9d5e0"], "vengeance-extreme-edp": ["#3b1430", "#e8b8c8"], "vanilla-vibes-edp": ["#f3e2c2", "#9a6a34"], "sunny-side-up-edp": ["#f6c64a", "#8a4a12"], "musc-invisible-edp": ["#f7ecec", "#a4848e"],
  }),
  "juliette-has-a-gun-miss-charming-edp": { sure: true, note: "White with a faint grey pattern and red letters.",
    draw: () => juliette({ glass: "#f1f0ee", ink: "#55565c", name: "#d8483c", cap: paint("#cfd5dc"), extra: scatter((x, y, i) => line(`M${x * 0.8} ${y - 20}q6 -10 12 0t10 4`, i % 2 ? "#d2d2d4" : "#dcdcdd", 2)) }) },
  "juliette-has-a-gun-magnolia-bliss-edp": { sure: false, note: "Sunset shades and a metallic cap are confirmed; the order of the shades is a guess.",
    draw: () => gun("#f6a88c", "#7a2a4a", ["#f8c08a", "#f7a98c", "#f092a2", "#d489b8"].map((shade, i) => rect(-62, -188 + i * 47, 124, 48, shade)).join("")) },
  "juliette-has-a-gun-pear-inc-edp": { sure: false, note: "Golden tones and a metallic cap are confirmed; the exact shade is a guess.", draw: () => gun("#ecc765", "#6b4a12") },
  "kilian-good-girl-gone-bad-edp": { sure: true, draw: () => kilian("#efece6") },
  ...family("kilian", false, "The house block is right; the black lacquer and black cap are from memory.", () => kilian("#1d191f", BLACK), {
    "a-taste-of-heaven-edp": [], "back-to-black-edp": [], "black-phantom-edp": [], "dark-lord-edp": [], "intoxicated-edp": [], "straight-to-heaven-edp": [],
  }),
  "kilian-moonlight-in-heaven-edp": { sure: false, note: "The house block is right; the blue-green lacquer is from memory.", draw: () => kilian("#2f7480") },
  ...family("kilian", false, "Drawn as the white house bottle seen on Good Girl Gone Bad.", () => kilian("#efece6"), { "rolling-in-love-edp": [], "voulez-vous-coucher-avec-moi-edp": [] }),
  ...family("kilian", false, "Drawn as the cut tumbler of its sibling Angels' Share; the juice color is from memory.", tumbler, {
    "old-fashioned-edp": ["#d98a3a"], "apple-brandy-on-the-rocks-edp": ["#e6b458"], "roses-on-ice-edp": ["#f3d3c8"],
  }),
};
