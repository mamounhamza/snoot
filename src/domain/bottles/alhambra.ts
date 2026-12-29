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

/** The 80 ml bottles: a stepped slab with pillared edges, a gold plate and a tall block cap. */
export function privateSlab(color: string, options: { cap?: string; metal?: Material; juice?: string } = {}): Portrait {
  const glass = paint(color), cap = paint(options.cap ?? color), metal = options.metal ?? GOLD;
  return {
    body: mirrored([[42, -168, 3], [42, -160, 0], [66, -154, 5], [66, 0, 5]]), half: 66, top: -168,
    ...(options.juice ? { inner: mirrored([[38, -160, 3], [56, -146, 4], [56, -14, 4]]), liquid: options.juice, fill: -138, opacity: 0.85 } : {}),
    glass: color,
    behind: solid(box(23, -182, -160, 1), metal, 23) + solid(box(33, -250, -176, 4, 2), cap, 33)
      + rect(-33, -184, 66, 3, cap.shade) + rect(-29, -250, 58, 3, cap.lit, 0.7),
    front: rect(-66, -154, 14, 154, glass.lit, 0.4) + rect(52, -154, 14, 154, glass.shade, 0.6)
      + rect(-52, -154, 2, 154, glass.shade, 0.7) + rect(50, -154, 2, 154, glass.lit, 0.45)
      + shape(polygon([[-52, -154, 0], [52, -154, 0], [42, -144, 0], [-42, -144, 0]]), glass.lit, 0.55)
      + shape(polygon([[-52, 0, 0], [52, 0, 0], [42, -12, 0], [-42, -12, 0]]), glass.shade, 0.55)
      + plate(35, -104, -56, metal, [23, 15, 19]),
    shine: "M-59 -140V-74",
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

/** Black glass covered in glitter, with a clear round window. */
const glitter = (): Portrait => ({
  body: mirrored([[58, -186, 16], [64, -170, 14], [64, 0, 12]]), half: 64, top: -186, glass: "#1c1720",
  behind: solid(box(20, -200, -180, 2), paint("#d98b86"), 20) + solid(box(29, -250, -194, 5, 2), BLACK, 29) + rect(-29, -199, 58, 3, "#d98b86"),
  front: Array.from({ length: 130 }, (_, i) => {
    const x = ((i * 47) % 129) - 64, y = -((i * 83) % 187);
    return shape(polygon([[x, y - 2.2, 0], [x + 2, y, 0], [x, y + 2.2, 0], [x - 2, y, 0]]), ["#6d6175", "#a08ea6", "#4b4152", "#e8b7ae"][i % 4]);
  }).join("") + shape(circle(0, -92, 41), "#0d0910") + shape(circle(0, -92, 37), "#e79c92") + clipped(circle(0, -92, 37), rect(-40, -132, 26, 90, "#f7c9bd") + rect(16, -132, 24, 90, "#c0716d"))
    + line(circle(0, -92, 37), "#ffd9cc", 2) + print(-104, [23, 17, 11], INK, 5, 5),
  shine: "M-55 -160V-128",
});

/** A round cylinder with a soft shoulder and a wide low cap. */
const noir = (): Portrait => ({
  body: mirrored([[35, -190, 4], [60, -182, 22], [60, 0, 14]]), half: 60, top: -190,
  inner: mirrored([[50, -174, 18], [50, -16, 10]]), glass: "#3d2c2c", opacity: 0.95, liquid: "#6a3a22", fill: -160,
  behind: solid(box(30, -200, -184, 1), GOLD, 30) + solid(box(37, -248, -196, 5, 2), BLACK, 37) + rect(-37, -206, 74, 3, GOLD.base) + shape(oval(0, -246, 31, 3), BLACK.lit, 0.7),
  front: stem(-190, -22) + rect(34, -176, 14, 158, INK, 0.3) + foot(60, 12) + print(-104, [32, 20], "#f3dcb4", 6, 7) + print(-40, [14], "#f3dcb4", 3),
  shine: "M-45 -158V-82",
});

/** A round tumbler with cut facets around the foot and a gold lid. */
const tumbler = (): Portrait => ({
  body: mirrored([[30, -164, 3], [68, -152, 24], [74, -80, 20], [70, 0, 12]]), half: 73, top: -164,
  inner: mirrored([[56, -140, 18], [62, -80, 16], [58, -20, 9]]), glass: "#f3e4d2", opacity: 0.9, liquid: "#b5561f", fill: -124,
  behind: solid(box(25, -180, -160, 2), GOLD, 25) + solid(mirrored([[37, -236, 5], [40, -224, 2], [40, -176, 3]]), GOLD, 40) + ribs(39, -218, -184, 14, GOLD.shade, 0.55) + rect(-40, -224, 80, 2, GOLD.shade),
  front: Array.from({ length: 6 }, (_, i) => {
    const x = -50 + i * 20;
    return shape(polygon([[x - 10, -40, 0], [x, -62, 0], [x, -18, 0]]), "#ffd59c", 0.75) + shape(polygon([[x + 10, -40, 0], [x, -62, 0], [x, -18, 0]]), "#6b2a10", 0.45)
      + shape(polygon([[x, -18, 0], [x + 10, -40, 0], [x + 20, -18, 0]]), "#e58a3c", 0.7);
  }).join("") + rect(-61, -64, 122, 2, "#ffe0b0", 0.8) + foot(74, 9) + rect(-30, -112, 60, 36, "#2a1a1c") + frame(27, -109, -79, GOLD.base, 1.5) + print(-101, [18, 11], GOLD.lit, 4, 5),
  shine: "M-56 -128V-74",
});

/** A low bottle with a smile cut into the glass and an organza bow at the neck. */
const smile = (): Portrait => ({
  body: mirrored([[34, -158, 6], [76, -146, 18], [82, -20, 24], [64, 0, 10]]), half: 82, top: -158,
  inner: "M-62 -128Q0 -92 62 -128Q68 -126 67 -112L68 -46Q66 -22 44 -18H-44Q-66 -22 -68 -46L-67 -112Q-68 -126 -62 -128Z", glass: "#fbeef0", opacity: 0.92, liquid: "#f2a7a4", fill: -134,
  behind: solid(box(20, -184, -152, 2), STEEL, 20) + solid(mirrored([[27, -238, 5], [29, -180, 3]]), STEEL, 29) + rect(-28, -190, 56, 3, STEEL.shade),
  front: line("M-64 -130Q0 -93 64 -130", "#ffffff", 5) + line("M-64 -125Q0 -88 64 -125", "#d9808a", 2) + stem(-108, -22) + foot(82, 12) + print(-74, [30, 19], "#8e4a5c", 4, 6),
  over: [-1, 1].map((side) => {
    const wing = `M0 -166C${side * 18} -196 ${side * 58} -202 ${side * 62} -180C${side * 64} -160 ${side * 24} -156 0 -164Z`;
    return shape(`M${side * 3} -164L${side * 30} -118L${side * 40} -132L${side * 48} -124L${side * 14} -168Z`, "#8d8594") + shape(wing, side < 0 ? "#b5adba" : "#9c93a3")
      + line(`M${side * 6} -167Q${side * 32} -184 ${side * 54} -180M${side * 6} -165Q${side * 32} -172 ${side * 52} -170`, "#e6e0ea", 2);
  }).join("") + shape(box(8, -175, -157, 4), "#746b7c") + rect(-4, -173, 3, 14, "#cfc7d4"),
  shine: "M-68 -122V-66",
});

/** A flat glass disc held in a silver band. */
const disc = (): Portrait => ({
  body: circle(0, -84, 84), half: 84, top: -168, inner: circle(0, -84, 66), glass: "#e9edf4", opacity: 0.96, liquid: "#f7b3b4", fill: -134,
  behind: solid(box(19, -188, -156, 2), STEEL, 19) + rect(-19, -178, 38, 2, STEEL.shade) + crystalCap(30, -244, -186),
  front: line(circle(0, -84, 79), STEEL.base, 9) + clipped("M10 -170H90V0H10Z", line(circle(0, -84, 79), STEEL.shade, 9)) + line(circle(0, -84, 74), "#ffffff", 2) + line(circle(0, -84, 66), "#ffffff", 3)
    + stem(-150, -26) + print(-94, [36, 22], "#8b4b5c", 6, 7) + shape("M-48 -34Q0 -12 48 -34Q0 6 -48 -34Z", "#ffffff", 0.45),
  shine: "M-50 -116Q-59 -100 -58 -78",
});

/** A square of glass lacquered on the inside. */
const lacquered = (): Portrait => ({
  body: box(77, -154, 0, 6), half: 77, top: -154, inner: box(62, -138, -18, 3), glass: "#fff3f0", opacity: 0.92, liquid: "#eba49f", fill: -138,
  behind: solid(box(19, -170, -150, 1), STEEL, 19) + solid(box(34, -232, -166, 3), paint("#eba49f"), 34) + rect(-34, -232, 68, 3, "#ffe0da"),
  front: rect(46, -138, 16, 120, "#c57a78", 0.6) + foot(77, 15) + print(-92, [38, 26], "#5c2c37", 5, 8) + frame(62, -138, -18, "#ffffff", 2),
  shine: "M-69 -138V-60",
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

/** An icy blue barrel, ribbed across, with a silver cap. */
const glacier = (): Portrait => ({
  body: mirrored([[38, -178, 6], [64, -168, 14], [56, -96, 50], [66, -16, 14], [62, 0, 6]]), half: 65, top: -178, inner: mirrored([[54, -160, 10], [46, -96, 46], [55, -18, 9]]), glass: "#9fdcf0", opacity: 0.95, liquid: "#3f9fd0", fill: -146,
  behind: solid(box(24, -194, -172, 2), STEEL, 24) + solid(mirrored([[34, -248, 5], [36, -190, 3]]), STEEL, 36) + [-236, -226, -216, -206].map((y) => rect(-34, y, 68, 2.5, STEEL.shade)).join(""),
  front: Array.from({ length: 13 }, (_, i) => rect(-70, -160 + i * 12, 140, 2.5, "#e6fbff", 0.75) + rect(-70, -157.5 + i * 12, 140, 2, "#1d6f9f", 0.4)).join("")
    + rect(-34, -112, 68, 38, STEEL.base) + shape(polygon([[-34, -112, 0], [4, -112, 0], [-16, -74, 0], [-34, -74, 0]]), "#ffffff", 0.6) + frame(31, -109, -77, STEEL.shade, 1.5) + print(-101, [21, 13], "#1d3f66", 5, 5) + foot(66, 8),
  shine: "M-50 -150V-122",
});

/** A tall matte oval in pale sea green. */
const matte = (): Portrait => ({
  body: mirrored([[26, -194, 6], [52, -180, 26], [58, -90, 60], [48, 0, 16]]), half: 56, top: -194, inner: mirrored([[42, -172, 22], [47, -90, 50], [39, -14, 12]]), glass: "#d7ebe6", opacity: 0.98, liquid: "#b4dbd3", fill: -158,
  behind: solid(box(19, -206, -188, 2), STEEL, 19) + solid(mirrored([[26, -254, 7], [28, -202, 3]]), STEEL, 28) + rect(-28, -210, 56, 2, STEEL.shade),
  front: stem(-194, -20) + foot(58, 9) + print(-112, [28, 18], "#3e6a6b", 5, 7) + print(-34, [14], "#3e6a6b", 3), shine: false,
});

/** A dark cylinder that lightens toward the floor, in flat steps. */
const salvo = (): Portrait => ({
  body: mirrored([[56, -180, 8], [58, -174, 4], [58, 0, 12]]), half: 58, top: -180, glass: "#10131f",
  behind: solid(box(52, -190, -176, 1), STEEL, 52) + solid(box(56, -246, -186, 6, 2), BLACK, 56) + rect(-56, -192, 112, 3, "#4a5269") + rect(-50, -246, 100, 3, BLACK.lit),
  front: ["#131a2c", "#17233e", "#1c2f54", "#233d6c", "#2f5189"].map((tone, i) => rect(-60, -132 + i * 26, 120, 140, tone)).join("") + rect(36, -180, 22, 180, INK, 0.35)
    + print(-108, [32, 20], "#e4eaf5", 6, 7) + print(-32, [15], "#e4eaf5", 3) + foot(58, 9),
  shine: "M-46 -160V-84",
});

/** Glossy white lacquer with gold trim: the urn, or the squared column with a flared cap. */
const pura = (): Portrait => ({
  body: mirrored([[30, -168, 6], [70, -150, 30], [72, -96, 40], [50, -10, 12], [56, -8, 2], [56, 0, 3]]), half: 71, top: -168, glass: "#fbf3e4",
  behind: solid(box(24, -186, -162, 2), GOLD, 24) + solid(mirrored([[20, -256, 10], [36, -238, 8], [36, -182, 4]]), GOLD, 36) + ribs(35, -226, -194, 10, GOLD.shade, 0.55) + rect(-36, -230, 72, 3, GOLD.shade) + rect(-36, -192, 72, 3, GOLD.shade),
  front: rect(-74, -11, 148, 11, GOLD.base) + rect(-74, -11, 148, 2, GOLD.lit) + line("M-70 -138Q0 -120 70 -138", GOLD.base, 3) + shape(oval(0, -84, 35, 30), GOLD.base) + shape(oval(0, -84, 30, 25), "#fffaf0") + line(oval(0, -84, 25, 20), "#e8894a", 2) + print(-91, [16, 10], "#b05e24", 5, 5),
  shine: "M-54 -122Q-56 -96 -48 -66",
});
const naxos = (): Portrait => ({
  body: mirrored([[50, -164, 4], [58, -156, 4], [58, -12, 2], [64, -10, 2], [64, 0, 3]]), half: 63, top: -164, glass: "#f8f4ee",
  behind: solid(box(26, -180, -160, 2), GOLD, 26) + solid(mirrored([[44, -254, 3], [38, -228, 4], [32, -188, 3], [38, -184, 2], [38, -176, 2]]), GOLD, 38) + shape(polygon([[-43, -253, 1], [0, -238, 6], [43, -253, 1], [38, -230, 0], [-38, -230, 0]]), GOLD.shade, 0.55) + ribs(30, -222, -192, 7, GOLD.shade, 0.6),
  front: rect(-70, -12, 140, 12, GOLD.base) + rect(-70, -12, 140, 2, GOLD.lit) + rect(-60, -156, 120, 4, GOLD.base) + frame(48, -142, -22, GOLD.base, 2) + shape(circle(0, -100, 22), GOLD.base) + shape(circle(0, -100, 17), GOLD.lit) + shape(circle(0, -100, 10), GOLD.shade)
    + print(-64, [30, 19], "#5a3a1c", 5, 6),
  shine: "M-53 -144V-84",
});

export const alhambra: Drawings = {
  "maison-alhambra-bright-peach-edp": { sure: true, note: "Peach color and the Tom Ford style shape are described by sellers and reviewers; it was later renamed Coral Blush.", draw: () => privateSlab("#f3946a") },
  "maison-alhambra-dark-aoud-edp": { sure: true, note: "Same bottle as the earlier Woody Oud: angular, black and silver in shop descriptions.", draw: () => privateSlab("#3a3336", { cap: "#241f23", metal: STEEL }) },
  "maison-alhambra-lovely-cherie-edp": { sure: false, note: "Shape follows its sister 80 ml bottles; the cherry red glass is likely but not confirmed.", draw: () => privateSlab("#a3142e") },
  "maison-alhambra-porto-neroli-edp": { sure: false, note: "Shape follows its sister 80 ml bottles; the aqua glass is likely but not confirmed.", draw: () => privateSlab("#2aa5b8", { juice: "#5fd0d6", cap: "#1b8fa6" }) },
  "maison-alhambra-tobacco-touch-edp": { sure: false, note: "Reviewers confirm the first bottle looked like a Tom Ford one; the brown glass and gold plate are inferred.", draw: () => privateSlab("#5b331f", { juice: "#8a4a22", cap: "#3c2116" }) },
  "maison-alhambra-delilah-edp": { sure: true, note: "Pink bottle, silver emblem, heavy cap and tassel are described; the emblem is simplified to a shield.", draw: () => royal("#efa3b7", { tassel: "#e57f9d" }) },
  "maison-alhambra-delilah-blanc-edp": { sure: false, note: "Assumed to share Delilah's bottle in pearl white; no description found.", draw: () => royal("#f4ece6", { tassel: "#e9dccb" }) },
  "maison-alhambra-leyden-edp": { sure: false, note: "A seller calls it a dark blue bottle; the shape and metal are inferred from the scent it follows.", draw: () => royal("#1f3568") },
  "maison-alhambra-hercules-edp": { sure: false, note: "A buyer describes matte gold and an emblem; the shape is inferred.", draw: () => ({ ...royal("#b98a3c", { metal: GOLD, cap: paint("#8f6526") }), shine: false }) },
  "maison-alhambra-bad-femme-edp": { sure: false, note: "Drawn as a heel after the scent it follows; no description of the real bottle's shape was found.", draw: slipper },
  "maison-alhambra-baroque-rouge-extrait-extrait": { sure: false, note: "One listing says clean lines and tinted glass; the red and the gold label and cap are inferred.", draw: () => block({
    half: 64, top: -166, juice: "#b3182c", glass: "#e2606a", opacity: 0.92, shoulder: 5, base: 20,
    behind: solid(box(21, -182, -162, 1), GOLD, 21) + solid(mirrored([[24, -244, 1], [35, -233, 1], [35, -178, 2]]), GOLD, 35) + shape(polygon([[-24, -244, 0], [24, -244, 0], [35, -233, 0], [-35, -233, 0]]), GOLD.lit),
    front: stem(-166, -24) + plate(40, -112, -58, GOLD, [28, 19, 23]) }) },
  "maison-alhambra-black-origami-edp": { sure: true, note: "Sellers describe a black fluted bottle; the collar, cap and plate are inferred.", draw: origami },
  "maison-alhambra-candid-edp": { sure: false, note: "Light pink glass is confirmed; the outline and gold cap are guesses.", draw: candid },
  "maison-alhambra-chants-tenderina-edp": { sure: false, note: "Round shape follows the scent it echoes; no description found.", draw: disc },
  "maison-alhambra-como-moiselle-edp": { sure: false, note: "Square crystal look follows the scent it echoes; no description found.", draw: () => block({
    half: 65, top: -164, juice: "#f4b48c", shoulder: 12, behind: solid(box(18, -184, -158, 2), STEEL, 18) + rect(-18, -174, 36, 2, STEEL.shade) + crystalCap(33, -246, -182),
    front: stem(-164, -20) + rect(-32, -112, 64, 54, PAPER) + frame(32, -112, -58, "#b98c78", 1.5) + print(-98, [21, 14, 17], INK, 4, 6) }) },
  "maison-alhambra-dark-door-intense-edp": { sure: false, note: "Plain slab follows the scent it echoes; no description found.", draw: () => block({
    half: 63, top: -172, juice: "#7a3f35", glass: "#eadfe0", shoulder: 4, base: 18,
    behind: solid(box(17, -192, -168, 1), STEEL, 17) + solid(box(24, -250, -188, 3), BLACK, 24) + rect(-24, -196, 48, 3, STEEL.base),
    front: rect(-7, -172, 14, 150, "#1c1418") + rect(-5, -172, 3, 150, "#6b5a60") + print(-106, [34, 22], "#fff0e6", 6, 7) + print(-44, [14], "#fff0e6", 3) }) },
  "maison-alhambra-floral-bloom-edp": { sure: false, note: "Powder pink block follows the scent it echoes; no description found.", draw: porcelain },
  "maison-alhambra-glacier-pour-homme-edp": { sure: false, note: "No description found; icy blue ribbed glass is a guess from the name and the scent it echoes.", draw: glacier },
  "maison-alhambra-jean-lowe-noir-edp": { sure: true, note: "Reviewers say the bottle, color and magnetic cap closely match Ombre Nomade.", draw: noir },
  "maison-alhambra-jorge-di-aqua-edp": { sure: false, note: "A reviewer describes plain matte glass, tall and oval; the tint and silver cap are guesses.", draw: matte },
  "maison-alhambra-kismet-magic-edp": { sure: false, note: "Buyers mention round glass and a gold lid; the facets and dark label are guesses.", draw: tumbler },
  "maison-alhambra-la-vivacite-edp": { sure: false, note: "The smile cut and bow follow the scent it echoes; no description found.", draw: smile },
  "maison-alhambra-leonie-edp": { sure: false, note: "The gold bands, chain and slanted cap follow the scent it echoes; no description found.", draw: () => block({
    half: 60, top: -172, juice: "#eeb08a", shoulder: 4, base: 18,
    behind: solid(box(20, -190, -168, 1), GOLD, 20) + [-24, -12, 0, 12, 24].map((x) => line(oval(x, -178, 7, 4.5), GOLD.shade, 5) + line(oval(x, -178, 7, 4.5), GOLD.lit, 2.5)).join("") + solid(polygon([[-33, -238, 2], [33, -252, 2], [33, -188, 2], [-33, -188, 2]]), BLACK, 33),
    front: stem(-172, -22) + rect(8, -172, 11, 172, GOLD.base) + rect(8, -172, 3, 172, GOLD.lit) + rect(24, -172, 4, 172, GOLD.shade) + print(-54, [18, 12], INK, 4, 5, -26) }) },
  "maison-alhambra-lintrude-edp": { sure: false, note: "Rose juice and the black neck band follow the scent it echoes; no description found.", draw: () => block({
    half: 66, top: -168, juice: "#f0a9a0", shoulder: 20, base: 18,
    behind: solid(box(31, -188, -160, 2), BLACK, 31) + rect(-31, -182, 62, 2, BLACK.lit) + solid(box(24, -246, -186, 4, 2), BLACK, 24) + rect(-24, -194, 48, 3, STEEL.base),
    front: rect(-31, -168, 62, 7, "#211a26") + stem(-158, -22) + print(-104, [36, 23], INK, 6, 7) + print(-46, [13], INK, 3) }) },
  "maison-alhambra-monocline-01-edp": { sure: false, note: "Tall plain block follows the scent it echoes; no description found.", draw: () => block({
    half: 50, top: -184, juice: "#eef3f4", glass: "#d5dee6", shoulder: 3, base: 20,
    behind: solid(box(17, -198, -180, 1), STEEL, 17) + solid(box(26, -256, -194, 2), STEEL, 26),
    front: stem(-184, -24) + ["#3d3a44", "#8b8794"].map((tone, row) => [0, 1, 0, 0, 1, 1, 0, 1, 0, 1].map((wide, i) => rect(-32 + i * 6.6, -138 + row * 40, wide ? 4.5 : 2, 34, tone)).join("")).join("") + print(-48, [22, 14], INK, 4, 5) }) },
  "maison-alhambra-narissa-for-her-edp": { sure: false, note: "Pink inner lacquer follows the scent it echoes; the bottle's real color was not confirmed.", draw: lacquered },
  "maison-alhambra-naxos-edp": { sure: false, note: "White and gold follow Xerjoff's Naxos; no description of this version was found.", draw: naxos },
  "maison-alhambra-opera-noir-edp": { sure: false, note: "Black glitter and the round window follow the scent it echoes; no description found.", draw: glitter },
  "maison-alhambra-philos-pura-edp": { sure: false, note: "Only a sister scent's heavy gold cap is described; the white urn is a guess.", draw: pura },
  "maison-alhambra-salvo-edp": { sure: false, note: "Dark blue cylinder follows the scent it echoes; no description found.", draw: salvo },
};
