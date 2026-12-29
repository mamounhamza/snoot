import {
  BLACK, box, circle, clipped, type Drawings, GOLD, INK, line, type Material, mirrored, oval, PAPER, paint, place, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL, WOOD,
} from "./kit";

const GUNMETAL: Material = { base: "#6d7080", lit: "#c4c8d6", shade: "#363845" };
const frame = (half: number, top: number, bottom: number, color: string, width = 2) =>
  line(`M${-half} ${top}H${half}V${bottom}H${-half}Z`, color, width);

/** A field of pyramid studs: each has a bright upper left and a dark lower right. */
export function studs(half: number, top: number, bottom: number, columns: number, rows: number, lit: string, shade: string): string {
  const w = (2 * half) / columns;
  const h = (bottom - top) / rows;
  let bright = "", dim = "", dark = "";
  for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
    const x = Math.round((-half + column * w) * 10) / 10;
    const y = Math.round((top + row * h) * 10) / 10;
    const to = `L${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}Z`;
    bright += `M${x} ${y}h${w.toFixed(1)}${to}`;
    dim += `M${(x + w).toFixed(1)} ${y}v${h.toFixed(1)}${to}`;
    dark += `M${x} ${(y + h).toFixed(1)}h${w.toFixed(1)}${to}`;
  }
  return shape(bright, lit, 0.75) + shape(dim, shade, 0.45) + shape(dark, shade, 0.85);
}

/** The crossed grain of Saffiano leather, as slanting stripes. */
const grain = (left: number, top: number, right: number, bottom: number, color: string, gap = 8) => {
  let path = "";
  for (let x = left - (bottom - top); x < right; x += gap) path += `M${x} ${bottom}L${x + bottom - top} ${top}`;
  return clipped(`M${left} ${top}H${right}V${bottom}H${left}Z`, line(path, color, 2, 0.75));
};

/** Round apothecary jar with string around the neck and a cotton label. */
export const replica = (liquid: string): Portrait => ({
  body: mirrored([[25, -190, 4], [28, -178, 6], [60, -164, 22], [60, 0, 10]]), half: 60, top: -190,
  inner: mirrored([[18, -180, 3], [51, -156, 18], [51, -15, 8]]), glass: "#f3f6f8", liquid, fill: -146,
  behind: solid(box(23, -204, -184, 2), STEEL, 23) + solid(box(27, -246, -200, 6, 2), paint("#e6e4e0"), 27) + rect(-27, -206, 54, 3, "#a9a6a4"),
  front: rect(-40, -120, 80, 78, "#cfc6b8") + rect(-40, -122, 80, 77, PAPER) + print(-112, [18], INK, 4) + line("M-32 -100H32M-32 -88H32M-32 -76H32", "#b9afa3", 1.5)
    + print(-97, [24], INK, 3, 9, -4) + print(-85, [15], INK, 3, 9, -13) + print(-73, [22], INK, 3, 9, -6) + print(-60, [28, 20], "#7d7480", 2, 4) + rect(-60, -11, 120, 3, "#ffffff", 0.7),
  over: neckString(),
});
function neckString(): string {
  return shape(box(28, -192, -174, 5), "#f7f0e2") + line("M-27 -187L27 -190M-28 -182L28 -185M-28 -177L28 -180", "#b5a88f", 2) + line("M20 -178C34 -170 30 -156 36 -148", "#f7f0e2", 3);
}

export const daisy = (x: number, y: number, size: number, turn: number) => place(
  Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})">${shape(oval(0, -size * 0.64, size * 0.27, size * 0.4), i % 2 ? "#ffffff" : "#eee7ec")}</g>`).join("")
  + shape(circle(0, 0, size * 0.3), "#8f5a12") + shape(circle(-0.8, -0.8, size * 0.25), "#f0bd48"), x, y, turn);

export const designerC: Drawings = {
  // Heavy clear block, metal shoulders, and an orange foot glowing through the base.
  "hermes-terre-dhermes-edt": {
    sure: true,
    draw: () => ({
      body: box(68, -184, 0, 5, 6), half: 68, top: -184,
      inner: box(58, -172, -26, 4), glass: "#f7f3ec", liquid: "#f0b978", fill: -158,
      behind: solid(box(25, -206, -186, 1), GUNMETAL, 25) + solid(box(33, -242, -202, 3, 1), STEEL, 33) + rect(-33, -212, 66, 3, "#5b5f72") + rect(-9, -234, 18, 13, "#5b5f72") + shape(circle(0, -227.5, 3.5), "#ffffff"),
      front: rect(-59, -26, 118, 20, "#e2560f") + rect(-59, -26, 118, 4, "#ffc48f") + rect(-59, -10, 118, 4, "#9c3a0a") + rect(-68, -6, 136, 6, "#fffaf0") + print(-104, [36, 22], "#6b3d24", 4, 6),
      over: shape(polygon([[-40, -194, 1], [40, -194, 1], [68, -180, 2], [68, -166, 1], [-68, -166, 1], [-68, -180, 2]]), "#c3c8d6") + shape("M-40 -194H40L48 -189H-48Z", "#ffffff") + rect(42, -179, 26, 13, "#747b93") + rect(-60, -179, 12, 13, "#ffffff") + rect(-68, -168, 136, 2.5, "#5b5f72"),
      shine: "M-50 -152V-84",
    }),
  },
  // A slim carriage lantern whose glass goes from green to clear.
  "hermes-un-jardin-sur-le-nil-edt": {
    sure: false, note: "Lantern shape and green graded glass are documented; the cap and which end is greener are from memory.",
    draw: () => ({
      body: mirrored([[34, -196, 5], [56, -178, 8], [56, 0, 8]]), half: 56, top: -196,
      inner: mirrored([[28, -186, 4], [46, -170, 6], [46, -22, 5]]), glass: "#dcebc4", opacity: 0.94, liquid: "#e6efb9", fill: -166,
      behind: solid(box(21, -210, -192, 1), GUNMETAL, 21) + solid(box(29, -248, -206, 4, 1), STEEL, 29) + rect(-29, -213, 58, 3, "#5b5f72"),
      front: rect(-56, -90, 112, 90, "#b7d67c", 0.6) + rect(-56, -58, 112, 58, "#86b94c", 0.65) + rect(-56, -26, 112, 26, "#4f8f35", 0.85) + rect(-56, -26, 112, 4, "#c2e08a")
        + line("M-46 -172V-24M46 -172V-24", "#ffffff", 2, 0.7) + print(-124, [30, 19], "#35582b", 4, 6),
    }),
  },
  // A metal frame around a glass window, with black Saffiano wrapping the back.
  "prada-lhomme-edt": {
    sure: false, note: "Metal front, window and black Saffiano wrap are documented; the cap shape is from memory.",
    draw: () => ({
      body: box(66, -186, 0, 9), half: 66, top: -186, glass: "#231d28",
      behind: solid(box(20, -200, -182, 1), GUNMETAL, 20) + solid(box(33, -242, -196, 3, 1), BLACK, 33) + rect(-33, -200, 66, 4, "#c3c8d6"),
      front: grain(-66, -186, 66, 0, "#5b5363", 7) + shape(box(52, -186, 0, 1), "#c3c8d6") + rect(36, -186, 16, 186, "#8b91a6") + rect(-52, -186, 5, 186, "#ffffff")
        + shape(box(40, -170, -18, 3), "#5b5f72") + shape(box(37, -167, -21, 2), "#eef2f4") + rect(-37, -148, 74, 127, "#dfd3b4") + rect(-37, -148, 74, 4, "#fffaf0") + shape("M37 -167V-21H4Z", "#ffffff", 0.35)
        + rect(-28, -112, 56, 16, "#6d7080") + rect(-28, -112, 56, 12, "#ffffff") + print(-74, [22, 14], "#494452", 3, 5),
      shine: false,
    }),
  },
  // Clear glass over velvet black, with one red line cut into the face.
  "prada-luna-rossa-carbon-edt": {
    sure: false, note: "Black velvet base, clear glass and red line are documented; the line's position and the cap are from memory.",
    draw: () => ({
      body: box(60, -190, 0, 14, 10), half: 60, top: -190, glass: "#aeb4c0", opacity: 0.96,
      behind: solid(box(20, -206, -186, 2), STEEL, 20) + solid(box(29, -242, -202, 5, 2), GUNMETAL, 29) + rect(-29, -210, 58, 3, "#23212b"),
      front: shape(box(51, -181, -9, 9), "#2a2730") + shape("M-51 -172Q-51 -181 -42 -181H20L-51 -62Z", "#4b4854") + rect(-60, -9, 120, 9, "#17141b")
        + rect(-60, -62, 120, 6, "#e3262e") + rect(-60, -56, 120, 2, "#7d1118") + print(-128, [32], "#e6e8ef", 7) + print(-44, [30, 18], "#c3c8d6", 4, 5),
      shine: "M-42 -168V-92",
    }),
  },
  // Amber glass, a shocking pink leather strap, a gold neck and a black half moon to press.
  "prada-candy-edp": {
    sure: true, note: "Colors, strap, neck and half-moon pump documented; body proportions from memory.",
    draw: () => ({
      body: mirrored([[70, -170, 30], [78, -88, 40], [70, 0, 24]]), half: 76, top: -170,
      inner: mirrored([[60, -159, 24], [67, -88, 36], [60, -14, 18]]), glass: "#ffd9a0", opacity: 0.94, liquid: "#f39a3c", fill: -150,
      behind: solid(box(34, -192, -164, 2), GOLD, 34) + rect(-34, -181, 68, 3, "#8f5a12") + solid("M-38 -190V-196A38 38 0 0 1 38 -196V-190Z", BLACK, 38),
      front: rect(-90, -124, 180, 76, "#a80f4c") + rect(-90, -121, 180, 70, "#f0287a") + grain(-90, -121, 90, -51, "#ff7bac", 9) + rect(-90, -124, 180, 3, "#dba53a") + rect(-90, -51, 180, 3, "#dba53a")
        + rect(-46, -104, 92, 36, "#f0287a") + print(-99, [40], "#ffe5a0", 11) + print(-81, [24], "#ffe5a0", 6),
      shine: "M-55 -146V-130",
    }),
  },
  // The frosted hip flask with a plain screw top.
  "calvin-klein-ck-one-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[20, -206, 2], [20, -190, 6], [64, -184, 38], [64, 0, 14]]), half: 64, top: -206,
      inner: mirrored([[56, -176, 34], [56, -10, 10]]), glass: "#dfe6e2", opacity: 0.96, liquid: "#e9eddc", fill: -160,
      over: solid(box(25, -244, -200, 4, 2), STEEL, 25) + ribs(25, -234, -208, 9, "#747b93", 0.75) + rect(-25, -206, 50, 3, "#747b93"),
      front: shape("M64 -184H40L64 -140Z", "#ffffff", 0.3) + print(-104, [26], "#3c3a44", 9) + print(-86, [16], "#3c3a44", 3) + print(-28, [32, 22], "#7d8086", 2.5, 4),
      shine: "M-49 -142V-70",
    }),
  },
  // Clean rectangular glass under a silver bar.
  "calvin-klein-eternity-for-men-edt": {
    sure: false, note: "Clear glass and silver cap are documented; the exact cap shape is from memory.",
    draw: () => ({
      body: mirrored([[42, -192, 6], [60, -178, 12], [60, 0, 7]]), half: 60, top: -192,
      inner: mirrored([[34, -181, 5], [49, -169, 9], [49, -17, 5]]), glass: "#f0f6f8", liquid: "#cfe3dc", fill: -160,
      behind: solid(box(16, -206, -188, 1), GUNMETAL, 16) + solid(box(20, -224, -200, 1), STEEL, 20) + solid(box(43, -244, -220, 4), STEEL, 43) + rect(-43, -223, 86, 3, "#747b93"),
      front: rect(-60, -12, 120, 3, "#ffffff") + line("M49 -168V-18", "#9fb7bd", 2) + print(-116, [36], "#42505c", 6) + print(-102, [18, 24], "#42505c", 3, 5),
    }),
  },
  // Frosted glass with a sky blue cap.
  "dolce-and-gabbana-light-blue-edt": {
    sure: true,
    draw: () => ({
      body: box(56, -186, 0, 6), half: 56, top: -186,
      inner: box(47, -176, -15, 4), glass: "#e6eef2", opacity: 0.97, liquid: "#f3f7ee", fill: -164,
      behind: solid(box(18, -200, -182, 1), STEEL, 18) + solid(box(37, -248, -196, 3, 1), paint("#8fc3e6"), 37) + rect(-37, -248, 74, 4, "#d3ebf9"),
      front: rect(-56, -11, 112, 3, "#ffffff") + line("M47 -174V-16", "#b7c8d2", 2) + print(-128, [38], "#3f86bd", 7) + print(-112, [26], "#3f86bd", 5) + print(-34, [28, 18], "#7fa9c4", 2.5, 4),
    }),
  },
  // Amber juice in a plain thick block under a glossy black metal cap.
  "dolce-and-gabbana-the-one-for-men-edp": {
    sure: true,
    draw: () => ({
      body: box(60, -180, 0, 5), half: 60, top: -180,
      inner: box(50, -170, -22, 3), glass: "#f1e4d2", opacity: 0.94, liquid: "#b8621d", fill: -160,
      behind: solid(box(20, -194, -176, 1), GOLD, 20) + solid(box(39, -244, -190, 3, 1), BLACK, 39) + rect(-39, -194, 78, 4, "#5d5566"),
      front: shape("M50 -160V-22H12Z", "#7e3a10", 0.5) + rect(-60, -17, 120, 4, "#ffffff", 0.8) + rect(-60, -7, 120, 7, "#a9764c") + print(-128, [40], "#ffe5bd", 7) + print(-112, [22, 14], "#ffe5bd", 4, 5),
    }),
  },
  // Rose glass covered in pyramid studs, black label, black cap.
  "valentino-donna-born-in-roma-edp": {
    sure: false, note: "Studs documented; black cap and label from memory.",
    draw: () => ({
      body: box(78, -164, 0, 8), half: 78, top: -164, glass: "#f3a9bd",
      behind: solid(box(25, -180, -160, 1), BLACK, 25) + solid(box(37, -230, -176, 3, 1), BLACK, 37) + rect(-37, -180, 74, 4, "#5d5566"),
      front: studs(78, -164, -102, 5, 2, "#ffe3ea", "#c9617f") + studs(78, -64, 0, 5, 2, "#ffe3ea", "#c9617f") + rect(-78, -102, 156, 38, "#0f0a13") + rect(-78, -99, 156, 32, "#2b2230") + print(-91, [48], "#ffffff", 8) + print(-77, [28], "#f3a9bd", 4),
      shine: false,
    }),
  },
  // The taller, smoke-black studded one.
  "valentino-uomo-born-in-roma-edt": {
    sure: false, note: "Studs and a black and pink scheme are documented; where the pink sits and the cap are from memory.",
    draw: () => ({
      body: box(60, -192, 0, 7), half: 60, top: -192, glass: "#59525f",
      behind: solid(box(23, -208, -188, 1), STEEL, 23) + solid(box(33, -250, -204, 3, 1), BLACK, 33) + rect(-33, -208, 66, 4, "#5d5566"),
      front: studs(60, -192, -122, 5, 3, "#a59dad", "#211a26") + studs(60, -84, 0, 5, 4, "#a59dad", "#211a26") + rect(-60, -122, 120, 38, "#7e1f48") + rect(-60, -120, 120, 33, "#f2669b") + print(-112, [40], "#211a26", 8) + print(-98, [22], "#211a26", 4),
      shine: false,
    }),
  },
  "maison-margiela-replica-by-the-fireplace-edt": { sure: false, note: "Jar, label and rope neck are documented; cap color and juice tint are from memory.", draw: () => replica("#efc4a0") },
  "maison-margiela-replica-jazz-club-edt": { sure: false, note: "Jar, label, rope neck and amber juice are documented; cap color is from memory.", draw: () => replica("#c97d2e") },
  // The midnight stiletto with a gold heel.
  "carolina-herrera-good-girl-edp": {
    sure: true,
    draw: () => ({
      body: "M-101 -6C-101 -22 -84 -34 -66 -46C-46 -60 -36 -76 -26 -92C4 -116 24 -160 38 -228Q42 -248 62 -248Q88 -246 95 -216C100 -188 98 -164 90 -142L58 -132C32 -104 10 -58 -16 -18Q-28 0 -50 0H-95Q-101 0 -101 -6Z", half: 98, top: -248, glass: "#1d2359",
      behind: solid("M57 -150H93L88 0H79Z", GOLD, 15, 75) + rect(76, -7, 15, 7, "#8f5a12"),
      front: shape("M-26 -92C4 -116 24 -160 38 -228L46 -248H62C50 -178 24 -108 -14 -78Z", "#0b0e2c") + line("M-28 -88C-22 -76 -16 -76 -10 -82C26 -112 48 -172 60 -246", "#7d8ae0", 3)
        + shape("M-92 -14C-76 -32 -50 -44 -34 -66L-26 -58C-42 -34 -66 -20 -92 -14Z", "#5565c4") + shape("M72 -228Q84 -222 86 -204C88 -184 86 -172 82 -158L75 -160C80 -184 79 -208 72 -228Z", "#5565c4")
        + shape("M91 -145L58 -132C32 -104 10 -58 -16 -18Q-28 0 -50 0H-101V-6H-52Q-34 -8 -23 -24C4 -66 28 -112 54 -140L93 -154Z", "#0b0e2c"),
      shine: false,
    }),
  },
  // Broad bevelled glass, blush juice and a pale pink cap.
  "burberry-her-edp": {
    sure: true, note: "Light pink cap documented; bevels and proportions from memory.",
    draw: () => ({
      body: mirrored([[62, -168, 5], [76, -154, 5], [76, 0, 7]]), half: 76, top: -168,
      inner: mirrored([[54, -156, 4], [64, -146, 4], [64, -22, 4]]), glass: "#fdeef0", opacity: 0.92, liquid: "#f6b3bd", fill: -138,
      behind: solid(box(25, -184, -164, 1), GOLD, 25) + rect(-25, -177, 50, 2, "#8f5a12") + solid(box(40, -230, -180, 5, 2), paint("#f3c3c6"), 40) + rect(-40, -186, 80, 3, "#c98d95"),
      front: shape("M64 -146L78 -156V0H76L64 -22Z", "#f0b4be", 0.8) + shape("M-64 -146L-78 -156V0H-76L-64 -22Z", "#ffffff", 0.6) + shape("M-64 -22L-76 0H76L64 -22Z", "#ffffff", 0.75) + print(-100, [44], "#5a3a42", 7) + print(-85, [18], "#5a3a42", 5) + print(-40, [30], "#a86a76", 2.5),
    }),
  },
  // Powder pink porcelain square with a black-edged paper label.
  "gucci-bloom-edp": {
    sure: true,
    draw: () => ({
      body: box(80, -172, 0, 9), half: 80, top: -172, glass: "#eeb9b4",
      behind: solid(box(26, -188, -168, 1), GOLD, 26) + solid(box(38, -234, -184, 4, 2), paint("#eeb9b4"), 38),
      front: shape("M80 -172V0H62V-160Z", "#d99792", 0.6) + shape(box(48, -122, -50, 1), "#1d1226") + rect(-45, -119, 90, 66, PAPER) + frame(40, -114, -58, "#1d1226", 1.5) + print(-104, [28], INK, 9) + print(-88, [20], INK, 6) + print(-73, [26], "#7d7480", 2.5),
    }),
  },
  // Rounded square glass with a black grosgrain bow at the neck.
  "givenchy-linterdit-edp": {
    sure: false, note: "Rounded square, black bow and pink juice are documented; the black cap is from memory.",
    draw: () => ({
      body: mirrored([[28, -178, 4], [74, -168, 24], [74, 0, 18]]), half: 74, top: -178,
      inner: mirrored([[63, -156, 18], [63, -19, 12]]), glass: "#faf3f3", liquid: "#f7c9c6", fill: -138,
      behind: solid(box(30, -240, -176, 5, 2), BLACK, 30),
      front: shape("M-63 -28H63V-19Q60 -8 48 -7H-48Q-60 -8 -63 -19Z", "#ffffff", 0.7) + print(-96, [42], "#1d1226", 6) + print(-82, [20], "#1d1226", 4),
      over: rect(-32, -190, 64, 15, "#0f0a13") + shape("M-4 -178L-22 -146L-12 -150L-6 -142L4 -178Z", "#211a26") + shape("M4 -178L22 -146L12 -150L6 -142L-4 -178Z", "#0f0a13")
        + shape("M0 -182L-36 -197Q-41 -182 -36 -167Z", "#3a3142") + shape("M0 -182L36 -197Q41 -182 36 -167Z", "#211a26") + line("M-30 -188L-12 -183M-30 -177L-12 -181M30 -188L12 -183M30 -177L12 -181", "#5d5566", 1.5) + shape(box(7, -190, -174, 2), "#5d5566"),
    }),
  },
  // A black cell floating inside thick clear glass.
  "narciso-rodriguez-for-her-edt": {
    sure: false, note: "Black interior documented; black cap from memory.",
    draw: () => ({
      body: box(62, -180, 0, 4), half: 62, top: -180, glass: "#eef0f4", opacity: 0.94,
      behind: solid(box(20, -196, -176, 1), STEEL, 20) + solid(box(35, -244, -192, 2, 1), BLACK, 35),
      front: shape(box(49, -168, -24, 3), "#17111c") + shape("M-49 -168H8L-49 -76Z", "#3d3445") + rect(-62, -20, 124, 3, "#ffffff") + rect(-62, -8, 124, 8, "#bcc1cf") + line("M-62 0L-49 -24M62 0L49 -24", "#a4aabd", 2) + print(-108, [38], "#f3b9c6", 5) + print(-95, [17], "#f3b9c6", 5),
      shine: "M-40 -156V-122",
    }),
  },
  // Deep sea blue with a script line and a blue cap.
  "davidoff-cool-water-edt": {
    sure: false, note: "Blue glass and front script are documented; the cap and shoulders are from memory.",
    draw: () => ({
      body: mirrored([[25, -196, 5], [56, -178, 24], [60, 0, 10]]), half: 60, top: -196,
      inner: mirrored([[47, -166, 18], [51, -14, 7]]), glass: "#1668b4", opacity: 0.96, liquid: "#0f56a0", fill: -150,
      behind: solid(box(26, -252, -190, 5, 2), paint("#123f86"), 26) + rect(-26, -200, 52, 5, "#dba53a"),
      front: shape("M60 -178V0H34L40 -170Z", "#0a3a78", 0.55) + print(-112, [34], "#f4f8ff", 6) + print(-98, [22], "#f4f8ff", 4) + line("M-34 -78q17 -12 34 0t34 0", "#6fb4ea", 3) + rect(-60, -10, 120, 3, "#6fb4ea"),
    }),
  },
  // The bare cone, matte metal neck and orb.
  "issey-miyake-leau-dissey-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[17, -186, 1], [50, 0, 5]]), half: 50, top: -186,
      inner: mirrored([[13, -178, 1], [41, -14, 4]]), glass: "#eef3f4", opacity: 0.92, liquid: "#eee3bd", fill: -158,
      behind: solid(polygon([[-10, -228, 1], [10, -228, 1], [18, -182, 1], [-18, -182, 1]]), STEEL, 15) + rect(-13, -232, 26, 5, "#747b93") + shape(circle(0, -246, 16), "#a9bccd") + shape(circle(-2, -248, 13.5), "#eef4f8") + shape(oval(-6, -253, 4, 3), "#ffffff"),
      front: rect(-60, -186, 120, 3, "#747b93") + shape("M17 -186L50 0H34L10 -186Z", "#a9bccd", 0.5) + print(-68, [21, 14], "#6d7080", 3, 5) + rect(-60, -10, 120, 3, "#ffffff"),
      shine: "M-15 -146L-28 -76",
    }),
  },
  // A soft glass block, a round gold cap and a bunch of white daisies.
  "marc-jacobs-daisy-edt": {
    sure: true,
    draw: () => ({
      body: box(72, -150, 0, 24, 20), half: 72, top: -150,
      inner: box(60, -138, -20, 18), glass: "#faf8f2", liquid: "#f4e3a8", fill: -120,
      behind: solid(box(27, -166, -146, 2), GOLD, 27) + solid(mirrored([[42, -208, 24], [42, -160, 8]]), GOLD, 42) + rect(-40, -166, 80, 3, "#8f5a12"),
      front: shape("M-60 -26H60V-14Q56 -9 46 -8H-46Q-56 -9 -60 -14Z", "#ffffff", 0.75) + print(-88, [30], "#8f5a12", 7) + print(-73, [40], "#8f5a12", 3),
      over: daisy(-31, -215, 24, 10) + daisy(31, -212, 23, 30) + daisy(0, -237, 28, 0),
    }),
  },
  // Black grained leather sleeve over glass, with a gunmetal cap.
  "montblanc-explorer-edp": {
    sure: true, note: "Sleeve, gunmetal cap and glass foot documented; juice tint from memory.",
    draw: () => ({
      body: box(64, -180, 0, 8), half: 64, top: -180,
      inner: box(54, -170, -16, 5), glass: "#eee7de", opacity: 0.94, liquid: "#c98a4a", fill: -160,
      behind: solid(box(23, -196, -176, 1), STEEL, 23) + solid(box(35, -242, -192, 5, 2), GUNMETAL, 35) + ribs(35, -230, -204, 10, "#2a2b35", 0.6) + rect(-35, -199, 70, 3, "#c4c8d6"),
      front: rect(-64, -164, 128, 126, "#201a22") + grain(-64, -164, 64, -38, "#51485a", 7) + rect(-64, -164, 128, 3, "#6d6475") + rect(-64, -41, 128, 3, "#0f0a13") + rect(-42, -116, 84, 38, "#201a22") + print(-109, [34], "#e6e8ef", 7) + print(-94, [24], "#c4c8d6", 5)
        + rect(-64, -13, 128, 3, "#ffffff"),
      shine: false,
    }),
  },
  // A leaning curve of glass with a poppy standing in it.
  "kenzo-flower-by-kenzo-edp": {
    sure: false, note: "Curved glass and poppy documented; cap from memory.",
    draw: () => ({
      body: "M-34 -4C-44 -76 -36 -150 -8 -218Q-6 -222 -2 -221L36 -210Q40 -209 39 -205C22 -140 22 -72 34 -5Q35 0 30 0H-30Q-34 0 -34 -4Z", half: 40, top: -221,
      inner: "M-26 -14C-34 -80 -27 -146 -3 -209L30 -200C14 -138 15 -74 25 -14Z", glass: "#eef3f6", opacity: 0.94, liquid: "#f6e8dc", fill: -188,
      behind: place(solid(box(16, -14, 6, 1), STEEL, 16) + solid(box(20, -42, -8, 3, 1), paint("#dfe6ea"), 20), 17, -214, 16),
      front: line("M4 -8C-12 -60 -10 -110 5 -156", "#1d1226", 4) + rect(-60, -10, 120, 3, "#ffffff")
        + shape("M5 -150C-22 -146 -24 -172 -12 -184C-4 -192 6 -184 10 -190C22 -192 30 -178 25 -166C22 -154 14 -150 5 -150Z", "#d81e2c") + shape("M5 -150C-14 -150 -20 -162 -16 -174C-8 -164 6 -162 24 -168C22 -154 14 -150 5 -150Z", "#9c0f22") + shape(circle(5, -168, 5), "#1d1226"),
      shine: "M-25 -122Q-30 -94 -29 -62",
    }),
  },
  // A black glass inkwell with a block of wood for a stopper.
  "lalique-encre-noire-edt": {
    sure: true, note: "Black glass and wood stopper documented; proportions from memory.",
    draw: () => ({
      body: box(76, -150, 0, 7), half: 76, top: -150, glass: "#1b161f",
      behind: solid(box(29, -168, -146, 1), BLACK, 29) + solid(box(42, -236, -164, 2), WOOD, 42) + line("M-33 -236V-164M-10 -236C-4 -214 -14 -190 -8 -164M8 -236V-164M31 -236V-164", "#6b3b1c", 2, 0.8) + rect(-42, -236, 84, 4, "#d69a66"),
      front: frame(66, -140, -10, "#4a4152", 2) + shape("M-66 -140H10L-66 -34Z", "#3a3341") + rect(-76, -7, 152, 7, "#0b080d") + print(-54, [36], "#e6e0e8", 5) + print(-42, [20], "#a49bab", 3),
      shine: "M-55 -127V-80",
    }),
  },
};
