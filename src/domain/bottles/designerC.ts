import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, PAPER, paint, place, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL, WOOD,
} from "./kit";
import { facet } from "./designerB";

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

/** A clear block on two small feet with orange soles. `wall` tints the thick sides. */
export const terre = (juice: string, wall = "#f7f3ec"): Portrait => ({
  body: "M-74 -178H74Q78 -178 78 -174V0H46V-10H-46V0H-78V-174Q-78 -178 -74 -178Z", half: 78, top: -178,
  inner: mirrored([[64, -168, 4], [60, -26, 12]]), glass: wall, opacity: 0.95, liquid: juice, fill: -156,
  behind: solid(box(16, -200, -174, 1), STEEL, 16) + solid(box(27, -262, -197, 3, 2), BLACK, 27),
  front: rect(-78, -178, 156, 4, mix(wall, INK, 0.35)) + rect(-78, -9, 34, 9, "#e2661f") + rect(44, -9, 34, 9, "#e2661f") + print(-128, [30], "#d9622a", 6, 5, -6) + print(-117, [26], "#d9622a", 6, 5, 8) + rect(-44, -18, 88, 3, "#ffffff", 0.9),
  shine: "M-52 -142V-86",
});

/** The garden lantern: glass that deepens in color towards the foot, a champagne collar and a clear mushroom cap. */
export const lantern = (tint: string, juice: string): Portrait => {
  const collar = paint("#cbb593");
  return {
    body: mirrored([[24, -194, 4], [30, -186, 6], [54, -168, 20], [56, 0, 7]]), half: 56, top: -194,
    inner: mirrored([[18, -184, 3], [44, -160, 16], [42, -26, 16]]), glass: mix(tint, "#ffffff", 0.8), opacity: 0.95, liquid: juice, fill: -168,
    behind: solid(box(20, -216, -190, 1), collar, 20) + solid(box(10, -244, -214, 3, 1), collar, 10) + shape("M-32 -218Q-38 -222 -34 -230Q-32 -260 0 -262Q32 -260 34 -230Q38 -222 32 -218Z", "#e6edf2", 0.72) + line("M-32 -218Q-38 -222 -34 -230Q-32 -260 0 -262Q32 -260 34 -230Q38 -222 32 -218Z", "#a9bccd", 2) + line("M-24 -234Q-20 -250 -6 -254", "#ffffff", 4),
    front: rect(-60, -104, 120, 104, mix(tint, "#ffffff", 0.45), 0.4) + rect(-60, -70, 120, 70, mix(tint, "#ffffff", 0.2), 0.45) + rect(-60, -36, 120, 36, tint, 0.6) + rect(-60, -14, 120, 14, mix(tint, INK, 0.15), 0.8) + print(-142, [24, 17], mix(tint, INK, 0.4), 4, 5) + print(-34, [14], mix(tint, INK, 0.6), 3.5),
    shine: "M-37 -146V-92",
  };
};

/** Valentino's round black cap on a collar of studs. */
const studCap = (lift = 0) => solid(polygon([[-26, -196 + lift, 2], [26, -196 + lift, 2], [38, -182 + lift, 2], [28, -162 + lift, 2], [-28, -162 + lift, 2], [-38, -182 + lift, 2]]), BLACK, 36)
  + [-19, 0, 19].map((x) => facet([[x, -194 + lift], [x + 9, -181 + lift], [x, -167 + lift], [x - 9, -181 + lift]], x > 0 ? BLACK.base : BLACK.lit)).join("") + solid(box(29, -238 + lift, -195 + lift, 4, 2), BLACK, 29);

export const designerC: Drawings = {
  // A clear block standing on two orange-soled feet, with a plain black cap on a steel neck.
  "hermes-terre-dhermes-edt": { sure: true, draw: () => terre("#efe6bf") },
  // A soft-shouldered lantern whose glass goes from clear to green, under a clear mushroom cap.
  "hermes-un-jardin-sur-le-nil-edt": { sure: false, note: "The lantern and cap were checked on other Jardin bottles; this one's exact green is from memory.", draw: () => lantern("#4f8f35", "#eef0d0") },
  // Clear square-shouldered glass, a black Saffiano strip down one side and a steel cap.
  "prada-lhomme-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[34, -194, 4], [62, -178, 6], [62, 0, 8]]), half: 62, top: -194, glass: "#c3c8d6",
      behind: solid(box(20, -214, -190, 1), GUNMETAL, 20) + solid(box(27, -252, -212, 3, 1), STEEL, 27),
      front: rect(-62, -194, 24, 194, "#231d28") + grain(-62, -194, -38, 0, "#5b5363", 7) + rect(-38, -194, 5, 194, "#ffffff") + shape(box(30, -176, -16, 8), "#eef2f4") + rect(8, -176, 7, 160, "#8b91a6", 0.7) + rect(-14, -176, 9, 160, "#ffffff") + rect(46, -194, 16, 194, "#8b91a6") + rect(-38, -12, 100, 4, "#ffffff", 0.8)
        + print(-152, [22, 12], "#494452", 5, 6, 4),
      shine: false,
    }),
  },
  // Smoky gray glass over a matte charcoal foot, with a red strip down the front and a clear cap.
  "prada-luna-rossa-carbon-edt": {
    sure: true,
    draw: () => ({
      body: box(78, -168, 0, 6, 9), half: 78, top: -168, glass: "#aeb4c0", opacity: 0.97,
      behind: solid(box(26, -196, -164, 1), STEEL, 26) + solid(box(17, -234, -194, 3), STEEL, 17) + shape(box(31, -248, -192, 9, 3), CRYSTAL.base, 0.6) + line(box(31, -248, -192, 9, 3), CRYSTAL.shade, 2),
      front: rect(-70, -152, 140, 88, "#2a2730", 0.42) + facet([[-70, -152], [30, -152], [-70, -74]], "#4b4854", 0.4) + rect(-78, -64, 156, 64, "#17141b", 0.82) + rect(-78, -64, 156, 3, "#6d7080") + rect(-11, -168, 22, 96, "#d3202e") + [-154, -139, -124, -109, -94].map((y) => rect(-5, y, 10, 8, "#e6e8ef")).join("") + print(-34, [28], "#c3c8d6", 4),
      shine: "M-61 -148V-84",
    }),
  },
  // A tall round-footed cylinder with a pink band at the shoulders, a gold neck and a flat black dome.
  "prada-candy-edp": {
    sure: true,
    draw: () => ({
      body: box(47, -202, 0, 7, 12), half: 47, top: -202,
      inner: box(39, -160, -28, 5), glass: "#ffd9a0", opacity: 0.95, liquid: "#f39a3c", fill: -150,
      behind: solid(box(9, -236, -198, 1), GOLD, 9) + solid(box(15, -212, -198, 2), GOLD, 15) + solid("M-42 -231Q-40 -250 0 -254Q40 -250 42 -231Z", BLACK, 42) + rect(-42, -233, 84, 3.5, GOLD.base),
      front: rect(-50, -202, 100, 40, "#a80f4c") + rect(-50, -199, 100, 34, "#f0287a") + grain(-50, -199, 50, -165, "#ff7bac", 9) + rect(-50, -165, 100, 4, "#dba53a") + rect(-34, -192, 68, 18, "#f0287a") + print(-187, [28], "#ffe5a0", 9) + rect(20, -160, 19, 132, "#f0287a", 0.3) + rect(-50, -24, 100, 24, "#e2701a", 0.75) + line("M-47 -24Q0 -12 47 -24", "#ffd9a0", 3),
      shine: "M-31 -142V-70",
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
  // Broad-shouldered olive-gold glass with a hinged, copper-toned metal cap set low between the shoulders.
  "calvin-klein-eternity-for-men-edt": {
    sure: true,
    draw: () => {
      const metal = paint("#b98a78");
      return {
        body: mirrored([[38, -188, 10], [44, -172, 6], [82, -156, 16], [84, 0, 14]]), half: 84, top: -188,
        inner: mirrored([[32, -178, 8], [38, -162, 6], [71, -146, 12], [72, -18, 10]]), glass: "#e6d88c", opacity: 0.95, liquid: "#c9ac34", fill: -138,
        behind: solid(box(38, -250, -188, 4, 2), metal, 38) + rect(-38, -220, 76, 3, metal.shade),
        front: print(-96, [52], "#4a3a14", 11) + print(-76, [22], "#4a3a14", 3.5) + rect(-84, -11, 168, 3, "#ffffff", 0.6),
        over: solid("M-40 -196H40V-176A40 34 0 0 1 -40 -176Z", metal, 40) + shape(oval(0, -186, 30, 13), "#3a2a2a") + line("M-28 -190Q0 -204 28 -190", metal.lit, 3),
        shine: "M-62 -124V-66",
      };
    },
  },
  // A frosted slab, a white band and a sky blue cap, all exactly as wide as each other.
  "dolce-and-gabbana-light-blue-edt": {
    sure: true,
    draw: () => ({
      body: box(50, -182, 0, 3, 4), half: 50, top: -182,
      inner: box(42, -176, -11, 3), glass: "#e6eef2", opacity: 0.97, liquid: "#f3f7ee", fill: -158,
      behind: solid(box(50, -212, -181, 1), paint("#eceff2"), 50) + solid(box(51, -254, -211, 4, 1), paint("#8fc3e6"), 51) + rect(-51, -254, 102, 4, "#d3ebf9"),
      front: print(-152, [36], "#6d7f8c", 5) + print(-140, [20], "#3f86bd", 4) + print(-24, [22], "#7fa9c4", 2.5),
      shine: "M-37 -164V-104",
    }),
  },
  // Thick clear walls around amber juice, with a wide wood-brown bar for a cap.
  "dolce-and-gabbana-the-one-for-men-edp": {
    sure: true,
    draw: () => ({
      body: box(72, -178, 0, 5), half: 72, top: -178,
      inner: mirrored([[62, -168, 3], [58, -38, 12]]), glass: "#f1e4d2", opacity: 0.94, liquid: "#b8621d", fill: -164,
      behind: solid(box(12, -194, -174, 1), STEEL, 12) + solid(box(69, -246, -192, 3), paint("#5a2a22"), 69) + line("M-66 -232H66M-66 -216H40M-20 -204H66", "#8a4a3c", 2, 0.6),
      front: shape("M62 -168V-38H12Z", "#7e3a10", 0.4) + rect(-72, -34, 144, 34, "#ffffff", 0.35) + print(-24, [60], INK, 7) + print(-12, [18], INK, 3, 5, 38),
      shine: "M-50 -148V-88",
    }),
  },
  // Rose glass pressed all over with pyramid studs, a small black plate and a black cap on a studded collar.
  "valentino-donna-born-in-roma-edp": {
    sure: true,
    draw: () => ({
      body: box(78, -168, 0, 16, 9), half: 78, top: -168, glass: "#f3a9bd",
      behind: studCap(),
      front: studs(78, -168, 0, 8, 9, "#ffe3ea", "#d9577a") + rect(-78, -28, 156, 28, "#ffffff", 0.45) + rect(-40, -112, 80, 34, "#0f0a13") + rect(-38, -110, 76, 30, "#2b2230") + print(-99, [31], "#f3a9bd", 8),
      shine: false,
    }),
  },
  // The taller one, round-shouldered, in smoke-black studs with a black band across the chest.
  "valentino-uomo-born-in-roma-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[34, -196, 6], [66, -176, 34], [72, -120, 20], [72, 0, 9]]), half: 72, top: -196, glass: "#59525f",
      behind: studCap(-28),
      front: studs(72, -196, -122, 8, 4, "#a59dad", "#211a26") + studs(72, -84, 0, 8, 5, "#a59dad", "#211a26") + rect(-72, -122, 144, 38, "#0f0a13") + rect(-72, -120, 144, 33, "#2a232e") + print(-109, [44], "#d58fb8", 9),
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
  // A blush block with its pale pink cap set over to one side.
  "burberry-her-edp": {
    sure: true,
    draw: () => ({
      body: box(66, -180, 0, 5), half: 66, top: -180,
      inner: box(58, -170, -22, 4), glass: "#fdeef0", opacity: 0.94, liquid: "#f8d3d6", fill: -160,
      behind: `<g transform="translate(-34 0)">${solid(box(22, -188, -176, 1), GOLD, 22) + solid(box(25, -244, -186, 5, 2), paint("#f6d3d6"), 25)}</g>`,
      front: rect(46, -170, 12, 148, "#f0b4be", 0.4) + rect(-66, -20, 132, 4, "#ffffff", 0.8) + print(-40, [44], "#e2a3ac", 7),
      shine: "M-46 -148V-88",
    }),
  },
  // Powder pink porcelain with a tall pink cap and a white label in a wide black frame.
  "gucci-bloom-edp": {
    sure: true,
    draw: () => ({
      body: box(66, -178, 0, 5), half: 66, top: -178, glass: "#efc6c2",
      behind: solid(box(37, -256, -176, 5, 2), paint("#efc6c2"), 37) + rect(-37, -181, 74, 3, "#d99792"),
      front: shape("M66 -178V0H52V-178Z", "#d99792", 0.45) + shape(box(48, -150, -30, 1), "#1d1226") + rect(-39, -141, 78, 102, PAPER) + print(-104, [27], INK, 8) + print(-89, [17], INK, 5),
      shine: "M-57 -162V-104",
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
  // A tall leaning wand of glass with a red poppy blooming in its clear top.
  "kenzo-flower-by-kenzo-edp": {
    sure: true,
    draw: () => ({
      body: "M-26 0Q-34 -96 -18 -182L-12 -196Q-6 -230 2 -258Q22 -264 42 -254Q34 -226 28 -194L24 -180Q18 -90 28 0Z", half: 36, top: -260,
      inner: "M-18 -10Q-26 -96 -10 -178H16Q10 -90 20 -10Z", glass: "#eef3f6", opacity: 0.95, liquid: "#f8efe2", fill: -166,
      front: line("M-2 -6Q-10 -100 8 -204", "#2f6b3a", 3.5) + rect(-40, -186, 80, 3, "#a9bccd") + rect(-40, -10, 80, 3, "#ffffff")
        + shape("M10 -196C-10 -194 -16 -214 -6 -226C0 -234 10 -226 14 -232C28 -234 36 -218 30 -206C26 -198 18 -196 10 -196Z", "#e8402f") + shape("M10 -196C-6 -196 -12 -206 -9 -216C0 -206 16 -204 31 -210C28 -198 18 -196 10 -196Z", "#a81a22") + shape(circle(11, -212, 4), INK),
      shine: "M-20 -146Q-25 -106 -23 -66",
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
