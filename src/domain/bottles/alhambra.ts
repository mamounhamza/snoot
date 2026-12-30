import {
  BLACK, box, circle, clipped, CRYSTAL, DARK, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

/** Maison Alhambra. Most of its bottles echo the one that inspired the scent, so the notes say what is confirmed. */

const frame = (half: number, top: number, bottom: number, color: string, width = 2) =>
  line(`M${-half} ${top}H${half}V${bottom}H${-half}Z`, color, width);

/** The thick clear foot of a heavy glass bottle. */
const foot = (half: number, height: number) =>
  rect(-half, -height, 2 * half, height, "#ffffff", 0.45) + rect(-half, -height, 2 * half, 2, "#ffffff", 0.8)
  + shape(polygon([[-half, 0, 0], [-half + height, -height, 0], [half - height, -height, 0], [half, 0, 0]]), "#ffffff", 0.3);

/** A metal plate with a frame inside its edge and bars for print. */
const plate = (half: number, top: number, bottom: number, metal: Material, widths: readonly number[]) =>
  rect(-half - 2, top + 3, 2 * half + 5, bottom - top, INK, 0.3) + rect(-half, top, 2 * half, bottom - top, metal.base)
  + shape(polygon([[-half, top, 0], [half * 0.1, top, 0], [-half * 0.5, bottom, 0], [-half, bottom, 0]]), metal.lit, 0.55)
  + frame(half - 4, top + 4, bottom - 4, metal.shade, 1.5)
  + print((top + bottom) / 2 - (widths.length * 7.5 - 4) / 2, widths, mix(metal.shade, INK, 0.5), 4, 4.5);

/** The first 80 ml bottles: a square-shouldered slab with a square label and a wide lid on a narrower stem. */
export function privateSlab(color: string, options: { cap?: string; metal?: Material; juice?: string; label?: string } = {}): Portrait {
  const glass = paint(color), cap = paint(options.cap ?? color), metal = options.label ? paint(options.label) : options.metal ?? GOLD;
  return {
    body: mirrored([[56, -186, 2], [68, -174, 4], [68, 0, 5]]), half: 68, top: -186,
    ...(options.juice ? { inner: mirrored([[50, -178, 2], [59, -168, 3], [59, -16, 3]]), liquid: options.juice, fill: -164, opacity: 0.92 } : {}),
    glass: color,
    behind: solid(mirrored([[60, -256, 3], [60, -238, 3], [38, -228, 3], [34, -184, 2]]), cap, 58) + rect(-56, -256, 112, 3, cap.lit, 0.8) + rect(-36, -194, 72, 3, cap.lit, 0.5),
    front: shape(polygon([[-56, -186, 0], [56, -186, 0], [66, -174, 0], [-66, -174, 0]]), glass.lit, 0.45) + rect(56, -174, 12, 174, glass.shade, 0.5)
      + rect(-41, -147, 84, 84, INK, 0.3) + rect(-42, -150, 84, 84, metal.base) + shape(polygon([[-42, -150, 0], [16, -150, 0], [-42, -84, 0]]), metal.lit, 0.6) + print(-125, [28, 20], mix(metal.shade, INK, 0.5), 7, 7) + print(-88, [22], mix(metal.shade, INK, 0.5), 3)
      + print(-34, [15, 21], metal.lit, 3, 4),
    shine: "M-61 -160V-90",
  };
}

/** The later 80 ml bottles: clear above, lacquered below, with a colored ring at the neck and a twisted metal knob. */
function twist(color: string, juice: string, metal: Material): Portrait {
  const ring = paint(color), knob = "M-22 -222Q-46 -232 -46 -242Q-46 -258 0 -258Q46 -258 46 -242Q46 -232 22 -222Z";
  return {
    body: mirrored([[40, -178, 8], [56, -164, 18], [56, 0, 7]]), half: 56, top: -178, inner: mirrored([[36, -171, 6], [48, -159, 14], [48, -8, 4]]), glass: "#f4f2ec", opacity: 0.9, liquid: juice, fill: -164,
    behind: solid(box(37, -194, -174, 3), metal, 37) + solid(box(33, -204, -192, 5), ring, 33) + solid(box(36, -214, -202, 5), ring, 36) + rect(-32, -204, 64, 2, ring.shade) + solid(box(28, -224, -212, 2), metal, 28)
      + solid(knob, metal, 45) + clipped(knob, [-3, -2, -1, 0, 1, 2, 3].map((i) => line(`M${i * 14 - 12} -222Q${i * 14 - 4} -242 ${i * 14 + 16} -258`, metal.shade, 3) + line(`M${i * 14 - 15} -222Q${i * 14 - 7} -242 ${i * 14 + 13} -258`, metal.lit, 1.5)).join("")),
    front: stem(-178, -60) + rect(-56, -56, 112, 56, color) + rect(-56, -56, 112, 3, ring.lit, 0.7) + rect(38, -178, 18, 178, INK, 0.12) + print(-124, [21, 16], INK, 6, 6) + print(-94, [18], INK, 3) + print(-34, [9, 16], metal.lit, 4, 4),
    shine: "M-46 -150V-76",
  };
}

/** Delilah: a tall arch of soft pink with a round seal, a flared silver cap and a silk tassel at the neck. */
function arch(color: string, metal: Material, silk?: string): Portrait {
  return {
    body: "M-20 -196H20Q58 -188 62 -138V-6Q62 0 56 0H-56Q-62 0 -62 -6V-138Q-58 -188 -20 -196Z", half: 62, top: -196, glass: color,
    behind: solid(mirrored([[30, -258, 3], [18, -212, 2], [20, -192, 2]]), metal, 25) + rect(-30, -258, 60, 3, metal.lit) + rect(-20, -204, 40, 2, metal.shade),
    front: shape(circle(0, -128, 26), metal.shade) + shape(circle(-1, -129, 24), metal.base) + shape(circle(-1, -129, 19), metal.shade, 0.5) + shape(polygon([[-1, -143, 0], [9, -129, 0], [-1, -115, 0], [-11, -129, 0]]), metal.lit) + print(-66, [34, 21], metal.shade, 7, 6),
    over: silk ? place(tassel(silk, metal), 20, -10) : undefined,
    shine: "M-52 -140Q-51 -164 -36 -178",
  };
}

/** The broad, soft-shouldered metal flask with a coin at its chest and a cap like a horse's head turned to the wind. */
function crested(color: string, metal: Material, cap: Material): Portrait {
  const head = "M-20 -196L-26 -232Q-10 -222 6 -232Q22 -240 28 -262Q40 -232 22 -196Z";
  return {
    body: "M-24 -184H24Q58 -180 68 -150Q74 -78 60 -10Q58 0 46 0H-46Q-58 0 -60 -10Q-74 -78 -68 -150Q-58 -180 -24 -184Z", half: 70, top: -184, glass: color,
    behind: solid(box(22, -198, -180, 1), metal, 22) + solid(head, cap, 27) + line("M-20 -222Q0 -212 14 -224", cap.lit, 2.5),
    front: shape(circle(1, -127, 21), INK, 0.35) + shape(circle(0, -128, 20), metal.shade) + shape(circle(-1, -129, 18), metal.base) + line(circle(-1, -129, 13), metal.lit, 2) + shape(circle(-1, -129, 6), metal.shade) + print(-46, [32, 20], paint(color).lit, 5, 6),
    shine: "M-60 -146Q-56 -162 -42 -170",
  };
}

const shield = (x: number, y: number, size: number) => polygon([
  [x - size, y - size, 3], [x, y - size * 1.25, 2], [x + size, y - size, 3], [x + size * 0.85, y + size * 0.45, 8], [x, y + size * 1.3, 2], [x - size * 0.85, y + size * 0.45, 8],
]);

/** The stately bottles: a shouldered slab with a metal shield, an embossed frame and a big domed cap. */
export function royal(color: string, options: { metal?: Material; cap?: Material; tassel?: string } = {}): Portrait {
  const glass = paint(color), metal = options.metal ?? STEEL, cap = options.cap ?? glass;
  const scrolls = [-1, 1].map((side) => line(`M${side * 32} -108Q${side * 50} -84 ${side * 30} -58`, glass.shade, 4)
    + line(`M${side * 31} -109Q${side * 48} -84 ${side * 29} -59`, glass.lit, 1.5)).join("");
  return {
    body: mirrored([[24, -170, 3], [38, -164, 12], [66, -148, 15], [66, -12, 4], [70, -9, 3], [70, 0, 4]]), half: 70, top: -170, glass: color,
    behind: solid(box(22, -184, -164, 2), metal, 22)
      + solid(mirrored([[14, -256, 6], [33, -246, 10], [36, -232, 3], [36, -190, 3]]), cap, 36) + ribs(35, -228, -198, 12, cap.shade, 0.5)
      + solid(box(38, -236, -227, 3), metal, 38) + solid(box(38, -196, -186, 3), metal, 38) + solid(box(9, -262, -253, 3), metal, 9),
    front: line("M-54 -134Q-54 -146 -40 -148H40Q54 -146 54 -134V-24H-54Z", glass.shade, 2.5) + line("M-51 -131Q-51 -142 -39 -145H39Q51 -142 51 -131V-27H-51Z", glass.lit, 1.5)
      + scrolls + shape(shield(2, -79, 25), INK, 0.35) + shape(shield(0, -82, 25), metal.base) + clipped(shield(0, -82, 25), rect(0, -120, 30, 80, metal.shade, 0.6))
      + line(shield(0, -82, 19), metal.lit, 2) + shape(circle(0, -84, 7), metal.lit)
      + print(-42, [30, 17], metal.base, 4, 4) + rect(-70, -11, 140, 3, glass.lit, 0.6),
    over: options.tassel ? tassel(options.tassel, metal) : undefined,
    shine: "M-59 -128V-70",
  };
}

const tassel = (color: string, metal: Material) => {
  const silk = paint(color);
  return line("M-24 -176Q2 -166 25 -176Q44 -172 46 -150", silk.base, 4) + line("M-24 -178Q2 -168 25 -178", silk.lit, 1.5)
    + place(solid(box(6, -12, 0, 3), metal, 6), 46, -139)
    + place(shape(circle(0, 0, 7), silk.base) + shape(circle(-2, -2, 2.5), silk.lit) + rect(-6, 5, 12, 4, metal.base)
      + shape(polygon([[-6, 9, 0], [6, 9, 0], [11, 58, 2], [-11, 58, 2]]), silk.base) + shape(polygon([[2, 9, 0], [6, 9, 0], [11, 58, 1], [4, 58, 0]]), silk.shade)
      + line("M-3 10L-6 56M0 10V56", silk.lit, 1.5), 46, -142);
};

/** A square crystal stopper with cut corners. */
const crystalCap = (half: number, top: number, bottom: number, tint = "#eef4fa") => {
  const cut = half * 0.34;
  return shape(box(half, top, bottom, 4), tint) + shape(polygon([[-half, top, 0], [half, top, 0], [half - cut, top + cut, 0], [cut - half, top + cut, 0]]), "#ffffff", 0.9)
    + shape(polygon([[half, top, 0], [half, bottom, 0], [half - cut, bottom - cut, 0], [half - cut, top + cut, 0]]), CRYSTAL.shade)
    + shape(polygon([[-half, bottom, 0], [half, bottom, 0], [half - cut, bottom - cut, 0], [cut - half, bottom - cut, 0]]), CRYSTAL.shade, 0.6)
    + shape(polygon([[cut - half, top + cut, 0], [0, top + cut, 0], [cut - half, (top + bottom) / 2 + 4, 0]]), "#ffffff", 0.9) + line(box(half, top, bottom, 4), CRYSTAL.shade, 1.5);
};

/** Fluted black glass with a gold collar and plate. */
const origami = (): Portrait => ({
  body: mirrored([[34, -174, 8], [64, -160, 16], [70, -110, 40], [62, -14, 8], [66, -10, 2], [66, 0, 4]]), half: 70, top: -174, glass: "#241b26",
  behind: solid(box(27, -190, -168, 2), GOLD, 27) + rect(-27, -180, 54, 2, GOLD.shade)
    + solid(mirrored([[33, -252, 5], [36, -188, 3]]), BLACK, 36) + ribs(33, -246, -194, 8, BLACK.lit, 0.45),
  front: Array.from({ length: 11 }, (_, i) => {
    const x = -60 + i * 12;
    return line(`M${x * 0.62} -176Q${x * 1.12} -120 ${x * 0.94} -10`, "#0b070d", 3) + line(`M${x * 0.62 + 3} -176Q${x * 1.12 + 3} -120 ${x * 0.94 + 3} -10`, "#776a7e", 1.5, 0.75);
  }).join("") + rect(-70, -12, 140, 12, "#17101a") + plate(33, -108, -62, GOLD, [22, 14]),
  shine: "M-54 -134V-78",
});

/** A dark slipper on a slim gold heel. */
const slipper = (): Portrait => {
  const body = "M-98 -8Q-98 -22 -80 -32C-48 -48 -22 -72 -6 -112C6 -142 16 -176 28 -206Q34 -218 48 -218L74 -214Q86 -212 87 -198L90 -136Q90 -122 78 -120C54 -116 40 -98 26 -70C10 -36 -10 -2 -46 0H-90Q-98 0 -98 -8Z";
  return {
    body, half: 92, top: -218, glass: "#1b2350",
    behind: place(solid(box(13, -26, 0, 2), GOLD, 13), 56, -210)
      + place(solid(box(17, -28, 0, 5), DARK, 17), 56, -230) + place(shape(polygon([[-13, -128, 2], [10, -134, 2], [4, -3, 0], [5, 0, 0], [-5, 0, 0], [-4, -3, 0]]), GOLD.base)
        + shape(polygon([[-10, -128, 0], [-5, -128, 0], [-1, -4, 0], [-3, -4, 0]]), GOLD.lit) + shape(polygon([[4, -132, 0], [10, -134, 0], [4, -3, 0], [2, -3, 0]]), GOLD.shade), 80, 0),
    front: shape("M-98 -4Q-60 -20 -34 -40C-4 -66 14 -120 34 -206L48 -218H20L-40 -70L-100 -40Z", "#36428a")
      + shape("M26 -206Q30 -190 52 -190T90 -204V-222H26Z", "#0e1230") + line("M27 -204Q32 -188 53 -188T88 -200", GOLD.base, 3)
      + line("M-98 -3H-46C-12 -4 8 -38 24 -72C38 -100 54 -118 90 -124", GOLD.base, 4) + line("M-62 -26C-30 -46 -10 -72 4 -108", "#7f8ad0", 4),
    shine: false,
  };
};

/** A square block of clear glass with print or a label, and a crystal or metal stopper. */
function block(options: { half: number; top: number; juice: string; behind: string; front: string; glass?: string; shoulder?: number; base?: number; opacity?: number }): Portrait {
  const { half, top, juice, shoulder = 8, base = 16 } = options;
  return {
    body: mirrored([[half - 2, top, shoulder], [half, 0, 6]]), half, top, inner: mirrored([[half - 11, top + 9, Math.max(3, shoulder - 3)], [half - 9, -base, 4]]),
    glass: options.glass ?? "#ffffff", ...(options.opacity ? { opacity: options.opacity } : {}), liquid: juice, fill: top + 22, behind: options.behind,
    front: rect(half - 20, top + 9, 9, -top - base - 9, INK, 0.12) + foot(half, base - 3) + options.front,
  };
}
const stem = (top: number, bottom: number) => rect(-2.5, top, 5, bottom - top, "#ffffff", 0.55);

/** Black glass with round shoulders, a framed black label and a domed, grooved lid. */
const glitter = (): Portrait => ({
  body: mirrored([[34, -188, 6], [78, -172, 24], [78, 0, 14]]), half: 78, top: -188, glass: "#1c1720",
  behind: solid(box(26, -202, -184, 2), STEEL, 26) + solid("M-30 -200V-228Q-30 -250 0 -250Q30 -250 30 -228V-200Z", BLACK, 30) + ribs(30, -232, -204, 9, BLACK.lit, 0.6) + rect(-30, -204, 60, 3, STEEL.base),
  front: Array.from({ length: 36 }, (_, i) => {
    const x = ((i * 47) % 151) - 75, y = -((i * 83) % 187);
    return shape(polygon([[x, y - 2, 0], [x + 2, y, 0], [x, y + 2, 0], [x - 2, y, 0]]), ["#4b4152", "#6d6175", "#3a3140"][i % 3]);
  }).join("") + rect(-50, -132, 100, 46, STEEL.shade) + rect(-48, -130, 96, 42, STEEL.base) + rect(-44, -126, 88, 34, "#0d0910") + print(-117, [34, 21], "#f1edf4", 6, 6) + print(-44, [9, 18], "#cfc7d4", 4, 4),
  shine: "M-66 -150V-90",
});

/** Jean Lowe: a round-shouldered cylinder, a clear collar, and a low black lid on a black stem. */
const jeanLowe = (glass: string, juice: string, ink: string, label?: string): Portrait => ({
  body: mirrored([[28, -194, 6], [58, -170, 26], [58, 0, 9]]), half: 58, top: -194, inner: mirrored([[24, -186, 5], [50, -163, 22], [50, -34, 5]]), glass, opacity: 0.93, liquid: juice, fill: -170,
  behind: solid(box(25, -248, -188, 1), BLACK, 25) + solid(box(35, -256, -240, 4, 2), BLACK, 35) + rect(-34, -224, 68, 5, "#dfe5ea", 0.85) + rect(-34, -224, 20, 5, "#ffffff") + rect(-34, -219, 68, 1.5, CRYSTAL.shade),
  front: stem(-194, -40) + rect(-58, -30, 116, 3, "#ffffff", 0.45) + (label ? rect(-33, -138, 66, 78, label) + frame(30, -135, -63, "#8d8794", 1) : "")
    + shape(polygon([[0, -132, 0], [15, -106, 0], [-15, -106, 0]]), ink) + print(-98, [27, 15], ink, 5, 6) + print(-46, [9], ink, 4),
  shine: "M-48 -150V-70",
});

/** Kismet Magic: a broad, low bottle of amber with a black lozenge on it and a stacked gold lid. */
const tumbler = (): Portrait => ({
  body: mirrored([[40, -172, 6], [86, -156, 26], [88, 0, 12]]), half: 88, top: -172,
  inner: mirrored([[36, -164, 5], [77, -148, 20], [78, -14, 8]]), glass: "#f3e4d2", opacity: 0.9, liquid: "#b5561f", fill: -146,
  behind: solid(box(32, -188, -168, 2), GOLD, 32) + solid(box(46, -240, -184, 4, 2), GOLD, 46) + [-228, -214, -200].map((y) => rect(-46, y, 92, 2.5, GOLD.shade)).join(""),
  front: shape(polygon([[0, -142, 2], [48, -80, 2], [0, -18, 2], [-48, -80, 2]]), GOLD.base) + shape(polygon([[0, -137, 1], [44, -80, 1], [0, -23, 1], [-44, -80, 1]]), "#2a1a1c") + line("M0 -128L37 -80L0 -32L-37 -80Z", GOLD.lit, 1.5)
    + print(-88, [25, 17], GOLD.lit, 6, 6) + foot(88, 9),
  shine: "M-77 -130V-70",
});

/** Clear glass with a wide frosted border, a square silver cap and sheer wings tied at the neck. */
const smile = (): Portrait => ({
  body: box(66, -186, 0, 5), half: 66, top: -186, inner: box(49, -174, -20, 6), glass: "#f4f3f5", opacity: 0.92, liquid: "#f6d5ce", fill: -168,
  behind: solid(box(18, -204, -182, 2), BLACK, 18) + solid(box(33, -252, -202, 2), STEEL, 33) + rect(-33, -252, 66, 3, "#ffffff"),
  front: stem(-186, -26) + shape(box(42, -160, -126, 3), "#fbf8f8", 0.9) + line(box(42, -160, -126, 3), "#8d8794", 2) + print(-150, [31, 18], INK, 6, 6) + print(-96, [17], "#d1495b", 4) + print(-46, [9, 17], "#d1495b", 4, 4),
  over: shape("M12 -192Q44 -232 98 -226Q92 -196 62 -190Q34 -184 12 -190Z", "#ee6a72", 0.85) + shape("M12 -192Q50 -214 90 -222Q74 -196 46 -192Z", "#f9a4a6", 0.8) + line("M14 -192Q52 -204 88 -220", "#c13d4c", 1.5) + shape(circle(12, -192, 5), "#c13d4c"),
  shine: "M-57 -164V-80",
});

/** A flat glass disc held in a silver band. */
const disc = (): Portrait => ({
  body: circle(0, -84, 84), half: 84, top: -168, inner: circle(0, -84, 66), glass: "#e9edf4", opacity: 0.96, liquid: "#f7b3b4", fill: -134,
  behind: solid(box(19, -188, -156, 2), STEEL, 19) + rect(-19, -178, 38, 2, STEEL.shade) + crystalCap(30, -244, -186),
  front: line(circle(0, -84, 79), STEEL.base, 9) + clipped("M10 -170H90V0H10Z", line(circle(0, -84, 79), STEEL.shade, 9)) + line(circle(0, -84, 74), "#ffffff", 2) + line(circle(0, -84, 66), "#ffffff", 3)
    + stem(-150, -26) + print(-94, [36, 22], "#8b4b5c", 6, 7) + shape("M-48 -34Q0 -12 48 -34Q0 6 -48 -34Z", "#ffffff", 0.45),
  shine: "M-50 -116Q-59 -100 -58 -78",
});

/** Lacquered in one flat color, with rounded corners and a low black cap. */
const lacquered = (): Portrait => ({
  body: box(68, -172, 0, 9), half: 68, top: -172, glass: "#eba49f",
  behind: solid(box(22, -188, -168, 1), STEEL, 22) + solid(box(43, -232, -184, 4, 2), BLACK, 43),
  front: line("M-61 -163H61V-9H-61Z", "#f8d3cf", 1.5) + print(-122, [42, 25, 29], "#5c2c37", 7, 7) + print(-44, [9, 17], "#5c2c37", 4, 4),
  shine: "M-54 -150V-90",
});

/** Opaque powder pink with a printed label. */
const porcelain = (): Portrait => {
  const petal = (x: number, y: number, color: string) => [0, 72, 144, 216, 288].map((turn) => place(shape(oval(0, -5.5, 3.6, 5.5), color), x, y, turn)).join("") + shape(circle(x, y, 2.5), "#c98a3a");
  return {
    body: box(61, -176, 0, 5), half: 61, top: -176, glass: "#f0b9b6",
    behind: solid(box(21, -190, -172, 1), GOLD, 21) + solid(box(32, -246, -186, 4, 2), paint("#f0b9b6"), 32) + rect(-32, -194, 64, 3, "#c98784"),
    front: rect(-53, -168, 106, 160, "#f7cdc9") + frame(53, -168, -8, "#d8928f", 1.5) + rect(-36, -122, 72, 72, PAPER) + frame(33, -119, -53, INK, 2) + print(-96, [22, 15], INK, 5, 7)
      + petal(-34, -121, "#c2475b") + petal(34, -51, "#c2475b") + petal(-20, -128, "#ffffff") + petal(21, -45, "#ffffff"),
    shine: "M-45 -160V-132",
  };
};

/** Rounded pink glass with a gold neck and cap. */
const candid = (): Portrait => ({
  body: mirrored([[40, -150, 10], [80, -138, 28], [80, 0, 30]]), half: 80, top: -150, inner: mirrored([[66, -126, 22], [66, -18, 20]]), glass: "#fbd3da", opacity: 0.92, liquid: "#f39fb2", fill: -114,
  behind: solid(box(28, -168, -144, 3), GOLD, 28) + rect(-28, -159, 56, 2, GOLD.shade) + solid(mirrored([[24, -240, 10], [32, -226, 5], [32, -166, 3]]), GOLD, 32) + rect(-32, -178, 64, 2, GOLD.shade),
  front: stem(-150, -22) + foot(80, 13) + rect(48, -116, 12, 96, "#c65f7c", 0.35) + print(-82, [40, 25], "#8d2f4d", 6, 7) + line("M-66 -124Q0 -138 66 -124", "#ffffff", 3),
  shine: "M-68 -114V-62",
});

/** Glacier: glass that swells at the shoulders, deepening in color, with gold bars at the chest and a slim gold cap. */
const glacier = (): Portrait => ({
  body: mirrored([[34, -190, 4], [42, -170, 8], [52, -152, 14], [52, -120, 16], [43, -96, 14], [44, 0, 6]]), half: 50, top: -190, inner: mirrored([[29, -182, 3], [36, -166, 7], [44, -149, 12], [44, -122, 12], [35, -94, 12], [35, -30, 8]]), glass: "#9fdcf0", opacity: 0.8, liquid: "#3f9fd0", fill: -178,
  behind: solid(box(22, -202, -186, 1), GOLD, 22) + solid(box(24, -256, -200, 2), GOLD, 24),
  front: rect(-52, -92, 104, 62, "#e6fbff", 0.35) + stem(-190, -34) + [-13, 0, 13].map((x) => rect(x - 2, -178, 4, x ? 40 : 50, GOLD.base)).join("") + print(-120, [28, 17], "#1d6f9f", 7, 6) + foot(46, 24) + print(-66, [8, 13], "#1d6f9f", 4, 4),
  shine: "M-43 -144V-124",
});

/** A tall matte oval in pale sea green. */
const matte = (): Portrait => ({
  body: mirrored([[26, -194, 6], [52, -180, 26], [58, -90, 60], [48, 0, 16]]), half: 56, top: -194, inner: mirrored([[42, -172, 22], [47, -90, 50], [39, -14, 12]]), glass: "#d7ebe6", opacity: 0.98, liquid: "#b4dbd3", fill: -158,
  behind: solid(box(19, -206, -188, 2), STEEL, 19) + solid(mirrored([[26, -254, 7], [28, -202, 3]]), STEEL, 28) + rect(-28, -210, 56, 2, STEEL.shade),
  front: stem(-194, -20) + foot(58, 9) + print(-112, [28, 18], "#3e6a6b", 5, 7) + print(-34, [14], "#3e6a6b", 3), shine: false,
});

/** Dark glass that clears toward a thick foot, under sloping shoulders and a plain black cap. */
const salvo = (tones: readonly string[] = ["#131a2c", "#17233e", "#1c2f54", "#233d6c", "#2f5189"], base = "#dfe8e6"): Portrait => ({
  body: mirrored([[30, -194, 6], [60, -178, 12], [62, -150, 40], [57, -26, 6], [59, 0, 4]]), half: 61, top: -194, glass: "#10131f",
  behind: solid(box(29, -256, -190, 4, 1), BLACK, 29) + rect(-29, -198, 58, 3, "#4a5269"),
  front: tones.map((tone, i) => rect(-64, -124 + i * 20, 128, 140, tone)).join("") + rect(-64, -26, 128, 26, base) + [-40, -14, 14, 40].map((x) => rect(x - 6, -22, 12, 18, "#ffffff", 0.7)).join("") + rect(-64, -28, 128, 3, "#ffffff", 0.6) + rect(40, -194, 24, 194, INK, 0.3)
    + print(-134, [36, 24], "#e4eaf5", 8, 8) + print(-66, [8, 15], "#e4eaf5", 4, 4),
  shine: "M-50 -166V-110",
});

/** Salvo Elixir: a square blue slab with a block cap on a short stem. */
const salvoElixir = (): Portrait => ({
  body: box(48, -184, 0, 3), half: 48, top: -184, glass: "#1c2e5e",
  behind: solid(box(23, -208, -180, 1), BLACK, 23) + solid(box(39, -254, -206, 3), BLACK, 39),
  front: line("M-39 -174H39V-12H-39Z", "#4a6096", 2) + rect(39, -184, 9, 184, INK, 0.35) + print(-112, [29, 17], "#e4eaf5", 7, 7) + print(-48, [8, 14], "#e4eaf5", 4, 4),
  shine: "M-44 -168V-100",
});

/** Philos: a lacquered arch with a gold seal, and a gold cap that ends in an open ring. */
const pura = (color = "#fbf3e4"): Portrait => ({
  body: "M-26 -178H26Q66 -172 70 -128V-5Q70 0 65 0H-65Q-70 0 -70 -5V-128Q-66 -172 -26 -178Z", half: 70, top: -178, glass: color,
  behind: solid(box(24, -194, -174, 2), GOLD, 24) + solid(box(20, -212, -190, 3), GOLD, 20) + line(circle(0, -232, 25), GOLD.shade, 11) + line(circle(0, -232, 25), GOLD.base, 7.5) + line("M-23 -240A25 25 0 0 1 4 -257", GOLD.lit, 3),
  front: shape(circle(0, -118, 21), GOLD.shade) + shape(circle(-1, -119, 19), GOLD.base) + line(circle(-1, -119, 14), GOLD.lit, 2) + shape(circle(-1, -119, 6), GOLD.shade) + print(-68, [33, 21], "#a8772a", 7, 6) + line("M-60 -8V-126Q-56 -162 -24 -168H24Q56 -162 60 -126V-8", paint(color).shade, 1.5, 0.5),
  shine: "M-50 -128Q-48 -144 -38 -152",
});
const naxos = (): Portrait => ({
  body: mirrored([[50, -164, 4], [58, -156, 4], [58, -12, 2], [64, -10, 2], [64, 0, 3]]), half: 63, top: -164, glass: "#f8f4ee",
  behind: solid(box(26, -180, -160, 2), GOLD, 26) + solid(mirrored([[44, -254, 3], [38, -228, 4], [32, -188, 3], [38, -184, 2], [38, -176, 2]]), GOLD, 38) + shape(polygon([[-43, -253, 1], [0, -238, 6], [43, -253, 1], [38, -230, 0], [-38, -230, 0]]), GOLD.shade, 0.55) + ribs(30, -222, -192, 7, GOLD.shade, 0.6),
  front: rect(-70, -12, 140, 12, GOLD.base) + rect(-70, -12, 140, 2, GOLD.lit) + rect(-60, -156, 120, 4, GOLD.base) + frame(48, -142, -22, GOLD.base, 2) + shape(circle(0, -100, 22), GOLD.base) + shape(circle(0, -100, 17), GOLD.lit) + shape(circle(0, -100, 10), GOLD.shade)
    + print(-64, [30, 19], "#5a3a1c", 5, 6),
  shine: "M-53 -144V-84",
});

/** La Rouge Baroque: fluted, rounded glass with one framed label and a diamond-cut gold stopper. */
const baroque = (glass: string, juice: string, label: Material): Portrait => {
  const stopper = "M-34 -250Q-34 -258 -26 -258H26Q34 -258 34 -250Q34 -222 23 -206H-23Q-34 -222 -34 -250Z";
  return {
    body: mirrored([[26, -176, 4], [62, -160, 40], [76, -100, 60], [74, -24, 4], [77, 0, 5]]), half: 74, top: -176, inner: mirrored([[23, -168, 3], [55, -153, 34], [66, -98, 50], [65, -24, 10]]), glass, opacity: 0.92, liquid: juice, fill: -158,
    behind: solid(box(24, -208, -172, 1), GOLD, 24) + rect(-24, -190, 48, 2, GOLD.shade) + solid(stopper, GOLD, 34)
      + clipped(stopper, [-3, -2, -1, 0, 1, 2, 3].map((k) => line(`M${k * 14 - 28} -204L${k * 14 + 28} -260M${k * 14 + 28} -204L${k * 14 - 28} -260`, GOLD.shade, 1.8, 0.8)).join("")),
    front: [-3, -2, -1, 1, 2, 3].map((k) => line(`M${k * 8} -176Q${k * 23} -140 ${k * 21} -6`, "#ffffff", 3, 0.5) + line(`M${k * 8 + 3} -176Q${k * 23 + 3} -140 ${k * 21 + 3} -6`, mix(juice, INK, 0.45), 2, 0.6)).join("")
      + shape(polygon([[-28, -126, 12], [28, -126, 12], [28, -54, 12], [-28, -54, 12]]), label.shade) + shape(polygon([[-25, -123, 10], [25, -123, 10], [25, -57, 10], [-25, -57, 10]]), label.base) + print(-101, [15, 20], label === GOLD ? "#6b1a1a" : GOLD.lit, 5, 5) + print(-76, [11], label === GOLD ? "#6b1a1a" : GOLD.lit, 3) + rect(-77, -8, 154, 2, "#ffffff", 0.6),
    shine: "M-61 -118Q-60 -134 -52 -146",
  };
};

/** Dark Door: a dark shield of color set inside clear glass, and a clear cap with a dark core. */
const darkDoor = (color: string, accent: string): Portrait => ({
  body: mirrored([[70, -180, 4], [66, 0, 5]]), half: 69, top: -180, glass: "#e9eeec", opacity: 0.9,
  behind: shape(box(58, -252, -184, 5, 2), "#e3eaea", 0.9) + line(box(58, -252, -184, 5, 2), CRYSTAL.shade, 2) + solid(box(43, -244, -178, 3), paint(color), 43) + rect(-54, -244, 5, 54, "#ffffff") + rect(-52, -186, 104, 6, "#d9d3a8"),
  front: solid(mirrored([[64, -170, 3], [50, -40, 14]]), paint(color), 62) + foot(68, 14) + print(-120, [35], "#f1edf4", 8) + print(-103, [16], accent, 5) + print(-68, [8, 17], "#f1edf4", 4, 4),
  shine: "M-54 -158L-50 -100",
});

export const alhambra: Drawings = {
  "maison-alhambra-bright-peach-edp": { sure: true, note: "The first bottle, before it was renamed Coral Blush. The shape was compared with pictures of its sisters.", draw: () => privateSlab("#f3946a", { label: "#fff1e6" }) },
  "maison-alhambra-dark-aoud-edp": { sure: true, draw: () => twist("#1f1b20", "#f1e9b8", paint("#85868c")) },
  "maison-alhambra-lovely-cherie-edp": { sure: true, draw: () => privateSlab("#5f1020", { cap: "#d9829a", label: "#f6eeee" }) },
  "maison-alhambra-porto-neroli-edp": { sure: false, note: "The shape was compared with pictures of its sisters; the aqua glass is likely but not confirmed.", draw: () => privateSlab("#2aa5b8", { juice: "#5fd0d6", cap: "#1b8fa6", label: "#eefafa" }) },
  "maison-alhambra-tobacco-touch-edp": { sure: true, draw: () => privateSlab("#3b1c18", { cap: "#231d20" }) },
  "maison-alhambra-delilah-edp": { sure: true, draw: () => arch("#f3bcc4", STEEL, "#ee7f9f") },
  "maison-alhambra-delilah-blanc-edp": { sure: true, draw: () => ({
    body: mirrored([[28, -194, 8], [54, -174, 22], [54, 0, 10]]), half: 54, top: -194, inner: mirrored([[24, -186, 6], [46, -167, 18], [46, -34, 8]]), glass: "#f3f6f0", opacity: 0.92, liquid: "#eef3da", fill: -172,
    behind: solid(box(20, -208, -190, 1), STEEL, 20) + solid(mirrored([[28, -256, 8], [31, -240, 6], [20, -206, 3]]), STEEL, 29) + line("M-22 -250L-12 -210M-10 -254L-4 -210M4 -254L6 -210M18 -250L13 -212", STEEL.shade, 3),
    front: line(circle(0, -128, 27), INK, 3) + line(circle(0, -128, 21), INK, 1.5) + shape(shield(0, -129, 9), INK) + print(-84, [28, 13], INK, 6, 6) + print(-30, [8, 13], "#8d8794", 4, 4) + foot(54, 10),
    shine: "M-44 -152V-80",
  }) },
  "maison-alhambra-perseus-edp": { sure: true, draw: () => crested("#a9adb6", paint("#3a3840"), STEEL) },
  "maison-alhambra-leyden-edp": { sure: false, note: "A seller calls it dark blue; the flask follows its sisters Perseus and Galatea.", draw: () => crested("#1f3568", STEEL, STEEL) },
  "maison-alhambra-hercules-edp": { sure: false, note: "A buyer describes matte gold and an emblem; the flask follows its sisters Perseus and Galatea.", draw: () => ({ ...crested("#b98a3c", GOLD, GOLD), shine: false }) },
  "maison-alhambra-bad-femme-edp": { sure: false, note: "Drawn as a heel after the scent it follows; no description of the real bottle's shape was found.", draw: slipper },
  "maison-alhambra-baroque-rouge-extrait-extrait": { sure: false, note: "Drawn like La Rouge Baroque Extreme, which was compared with a picture; this may be an earlier bottle.", draw: () => baroque("#e2606a", "#b3182c", GOLD) },
  "maison-alhambra-black-origami-edp": { sure: true, note: "Sellers describe a black fluted bottle; the collar, cap and plate are inferred.", draw: origami },
  "maison-alhambra-candid-edp": { sure: false, note: "Light pink glass is confirmed; the outline and gold cap are guesses.", draw: candid },
  "maison-alhambra-chants-tenderina-edp": { sure: false, note: "Round shape follows the scent it echoes; no description found.", draw: disc },
  "maison-alhambra-como-moiselle-edp": { sure: false, note: "Square crystal look follows the scent it echoes; no description found.", draw: () => block({
    half: 65, top: -164, juice: "#f4b48c", shoulder: 12, behind: solid(box(18, -184, -158, 2), STEEL, 18) + rect(-18, -174, 36, 2, STEEL.shade) + crystalCap(33, -246, -182),
    front: stem(-164, -20) + rect(-32, -112, 64, 54, PAPER) + frame(32, -112, -58, "#b98c78", 1.5) + print(-98, [21, 14, 17], INK, 4, 6) }) },
  "maison-alhambra-dark-door-intense-edp": { sure: false, note: "Follows pictures of the Sport edition; this one's tint is a guess.", draw: () => darkDoor("#2a1216", "#c0392f") },
  "maison-alhambra-dark-door-sport-edp": { sure: true, draw: () => darkDoor("#17141a", "#c0202c") },
  "maison-alhambra-floral-bloom-edp": { sure: false, note: "Powder pink block follows the scent it echoes; no description found.", draw: porcelain },
  "maison-alhambra-glacier-pour-homme-edp": { sure: false, note: "The shape follows pictures of its sisters Glacier Heaven and Flora; the blue is a guess.", draw: glacier },
  "maison-alhambra-jean-lowe-noir-edp": { sure: true, draw: () => jeanLowe("#3d2c2c", "#7a4d14", "#f3dcb4") },
  "maison-alhambra-jean-lowe-azure-edp": { sure: true, draw: () => jeanLowe("#1f7fd0", "#2a92e6", "#10264e") },
  "maison-alhambra-jorge-di-aqua-edp": { sure: false, note: "A reviewer describes plain matte glass, tall and oval; the tint and silver cap are guesses.", draw: matte },
  "maison-alhambra-kismet-magic-edp": { sure: false, note: "The amber juice, black lozenge and gold lid were seen in a cropped picture; the shoulders are a guess.", draw: tumbler },
  "maison-alhambra-la-vivacite-edp": { sure: false, note: "Follows a picture of the Intensa edition; the first edition may be tinted differently.", draw: smile },
  "maison-alhambra-leonie-edp": { sure: false, note: "Follows a picture of the Intense edition; the lighter juice is a guess.", draw: () => block({
    half: 64, top: -188, juice: "#eeb08a", shoulder: 4, base: 24,
    behind: solid(mirrored([[18, -206, 2], [26, -198, 5], [18, -184, 2]]), GOLD, 24) + rect(-23, -199, 46, 2, GOLD.shade) + shape(box(33, -258, -204, 9), "#dfe6ec", 0.9) + solid(box(20, -252, -206, 3), BLACK, 20) + line(box(33, -258, -204, 9), CRYSTAL.shade, 2) + rect(-29, -250, 5, 38, "#ffffff"),
    front: stem(-188, -30) + line("M-52 -164H-14V-96M-52 -148H-28V-104H4M6 -170V-120H52M22 -170V-136H52M20 -106H52", "#a5653a", 3, 0.7) + print(-74, [31, 18], "#fff3e6", 7, 6) + print(-16, [9, 15], "#a5653a", 3, 3) }) },
  "maison-alhambra-lintrude-edp": { sure: false, note: "Rose juice and the black neck band follow the scent it echoes; no description found.", draw: () => block({
    half: 66, top: -168, juice: "#f0a9a0", shoulder: 20, base: 18,
    behind: solid(box(31, -188, -160, 2), BLACK, 31) + rect(-31, -182, 62, 2, BLACK.lit) + solid(box(24, -246, -186, 4, 2), BLACK, 24) + rect(-24, -194, 48, 3, STEEL.base),
    front: rect(-31, -168, 62, 7, "#211a26") + stem(-158, -22) + print(-104, [36, 23], INK, 6, 7) + print(-46, [13], INK, 3) }) },
  "maison-alhambra-monocline-01-edp": { sure: false, note: "Shape and printed block follow a picture of Monocline 05; this number's colors are a guess.", draw: () => block({
    half: 62, top: -186, juice: "#eef3f4", glass: "#d5dee6", shoulder: 4, base: 14,
    behind: solid(box(17, -200, -182, 1), STEEL, 17) + solid(box(29, -254, -198, 2), STEEL, 29) + [-240, -228, -216].map((y) => rect(-29, y, 58, 2, STEEL.shade)).join(""),
    front: stem(-186, -20) + rect(-44, -152, 88, 92, "#c9d3dc") + rect(-44, -152, 88, 34, "#3d3a44") + [0, 1, 2, 3, 4].map((i) => rect(-44, -112 + i * 10, 88 - i * 9, 5, i % 2 ? "#8b8794" : "#aab4c2")).join("") + print(-142, [20, 12], "#ffffff", 6, 5, -14) + print(-42, [22, 14], INK, 4, 5) }) },
  "maison-alhambra-narissa-for-her-edp": { sure: false, note: "Follows a picture of Narissa Peach; this one's color is a guess.", draw: lacquered },
  "maison-alhambra-naxos-edp": { sure: false, note: "White and gold follow Xerjoff's Naxos; no description of this version was found.", draw: naxos },
  "maison-alhambra-opera-noir-edp": { sure: false, note: "Shape and label follow a picture of Opera Rouge; the black glitter is a guess.", draw: glitter },
  "maison-alhambra-philos-pura-edp": { sure: false, note: "Shape and ring cap follow pictures of Philos Centro and Rosso; the white is a guess.", draw: () => pura() },
  "maison-alhambra-salvo-edp": { sure: true, draw: () => salvo(["#131a2c", "#1c2540", "#33425c", "#5c7180", "#93aa9f"]) },
  "maison-alhambra-salvo-elixir-edp": { sure: true, draw: salvoElixir },
  "maison-alhambra-jean-lowe-immortel-edp": { sure: true, draw: () => jeanLowe("#f0f4f5", "#f1dc3c", "#f6f3f8", "#1d1a22") },
  "maison-alhambra-la-rouge-baroque-edp": { sure: true, draw: () => baroque("#f8f2dc", "#ecd069", paint("#d3202a")) },
};
