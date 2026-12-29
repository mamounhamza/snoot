import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint,
  PAPER, place, polygon, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

const SILVER_PRINT = "#dfe5f0";

/** Flat stripes from top to bottom: how lacquer that fades from one color to another is drawn here. */
const bands = (top: number, bottom: number, colors: readonly string[]) => {
  const step = (bottom - top) / colors.length;
  return colors.map((color, i) => rect(-104, top + i * step, 208, step + 0.5, color)).join("");
};

/** Clear glass that bends light along both edges and at the thick foot. */
const thickGlass = (half: number, top: number, foot: number, tint: string) =>
  rect(-half + 5, top + 16, 3, -top - 30, tint, 0.6) + rect(half - 8, top + 16, 3, -top - 30, tint, 0.8)
  + rect(-half + 12, -foot + 5, 2 * half - 24, 3, tint, 0.8);

/** Dior Sauvage: a round-shouldered lacquered flacon, a steel ring and a heavy black cap. */
export const sauvage = (sure: boolean, lacquer: readonly string[], note?: string): Drawing => ({
  sure, note,
  draw: () => ({
    body: mirrored([[62, -178, 27], [62, 0, 11]]), half: 62, top: -178, glass: lacquer[0],
    behind: solid(box(29, -190, -172, 2), STEEL, 29) + solid(box(39, -250, -192, 5, 2), BLACK, 39)
      + rect(-39, -198, 78, 4, STEEL.base) + rect(-39, -198, 26, 4, "#ffffff") + rect(-39, -243, 78, 2, "#5d5566"),
    front: bands(-178, 0, lacquer) + shape(polygon([[36, -178, 2], [62, -178, 2], [62, 0, 2], [46, 0, 2]]), "#05070f", 0.35)
      + rect(-52, -14, 104, 3, mix(lacquer[0], "#ffffff", 0.35), 0.7)
      + print(-94, [36], SILVER_PRINT, 7) + print(-80, [15], SILVER_PRINT, 3) + print(-32, [12], SILVER_PRINT, 3),
    shine: "M-48 -146V-74",
  }),
});

interface PrivateBlend { glass: string; plate: Material; ink?: string; rim?: string }
/** Tom Ford Private Blend: a chess piece with cut shoulders, a stepped neck, a block cap and a metal plate. */
export const privateBlend = ({ glass, plate, ink = INK, rim = mix(glass, "#ffffff", 0.35) }: PrivateBlend, note?: string): Drawing => ({
  sure: !note, note,
  draw: () => {
    const dark = mix(glass, INK, 0.4);
    return {
      body: mirrored([[27, -190, 2], [31, -178, 3], [57, -158, 4], [57, -150, 2], [55, -147, 2], [55, 0, 4]]), half: 56, top: -190, glass,
      behind: solid(box(23, -200, -186, 1), plate, 23)
        + solid(mirrored([[33, -252, 3], [33, -198, 2]]), paint(glass), 33) + rect(-33, -246, 66, 2, rim, 0.8) + rect(-33, -203, 66, 2, dark),
      front: shape(polygon([[31, -178, 0], [58, -158, 0], [58, 0, 0], [42, 0, 0], [42, -150, 0], [20, -178, 0]]), dark, 0.75)
        + line("M-58 -149H58", dark, 2.5) + line("M-56 -155H42", rim, 2, 0.8)
        + rect(-46, -138, 3, 122, rim, 0.7) + rect(-57, -11, 114, 2.5, rim, 0.6)
        + rect(-35, -110, 74, 60, dark) + rect(-37, -113, 74, 60, plate.base) + rect(-37, -113, 74, 3, plate.lit) + rect(-37, -56, 74, 3, plate.shade)
        + line("M-32 -107H32V-61H-32Z", plate.shade, 1.5) + print(-99, [22], ink, 5) + print(-86, [26, 14], ink, 4, 5),
      shine: false,
    };
  },
});

/** Chanel's plain slab: clear walls, a printed face, a metal neck and a square cap. */
const slab = (half: number, top: number) => mirrored([[half - 1, top, 9], [half, 0, 7]]);

const SPARKLES = Array.from({ length: 60 }, (_, i) => {
  const x = ((i * 47) % 113) - 56, y = -8 - ((i * 71) % 163);
  return rect(x, y, i % 3 ? 3 : 4.5, i % 3 ? 3 : 4.5, i % 4 ? "#6f6678" : "#cfc4d4", 0.85);
}).join("");

const CHECKS = Array.from({ length: 24 }, (_, i) => {
  const x = -60 + (i % 12) * 10 + (i > 11 ? 5 : 0), y = i > 11 ? -8 : -17;
  return shape(`M${x} ${y}h5v-3l4 -3v6h-4v5h-5Z`, "#cf7f97", 0.75);
}).join("");

const ribbonDots = (spots: readonly (readonly [number, number])[]) =>
  spots.map(([x, y], i) => shape(circle(x, y, 3), ["#e2477f", "#f6c64a", "#4f9a72", "#7f79c9"][i % 4])).join("");

export const designerA: Drawings = {
  "dior-sauvage-edt": sauvage(false, ["#31578a", "#2b4d7e", "#234170", "#1b3460", "#14284f", "#0f1d3e", "#0b152f", "#080f23"],
    "Blue tint confirmed; whether the lacquer is darkest at the foot or the shoulder is from memory."),
  "dior-sauvage-edp": sauvage(false, ["#1b2a4c", "#172442", "#131d37", "#0f172d", "#0c1224", "#090d1b", "#070a15", "#05070f"],
    "Darker than the EDT, as described; the direction of the fade is from memory."),
  "dior-jadore-edp": {
    sure: true,
    draw: () => {
      const curve = (w: number, top: number, foot: number) =>
        `M-10 ${top}C-12 -138 ${-w} -124 ${-w} -62C${-w} -24 ${-w * 0.66} ${foot} ${-w * 0.36} ${foot}H${w * 0.36}C${w * 0.66} ${foot} ${w} -24 ${w} -62C${w} -124 12 -138 10 ${top}Z`;
      const ring = (y: number, half: number) => solid(box(half, y, y + 8, 4), GOLD, half);
      return {
        body: curve(67, -178, 0), half: 67, top: -170, inner: curve(57, -164, -13), glass: "#fff3d6", liquid: "#eeb041", fill: -128,
        behind: solid(box(9, -212, -160, 1), GOLD, 9) + shape(circle(0, -230, 21), "#fff7e2") + clipped(circle(0, -230, 21), rect(-22, -223, 44, 20, GOLD.base) + rect(6, -223, 16, 20, GOLD.shade) + rect(-22, -223, 44, 2.5, GOLD.lit) + shape("M10 -250C22 -236 20 -220 8 -208H26V-250Z", GOLD.shade, 0.3))
          + line("M-14 -234A15 15 0 0 1 -5 -244", "#ffffff", 4)
          + line(circle(0, -230, 20), GOLD.shade, 1.5),
        front: shape("M34 -110C54 -84 54 -34 22 -14C40 -44 44 -78 34 -110Z", "#c67f1a", 0.7) + shape(oval(0, -5, 24, 3), "#c67f1a", 0.8),
        over: [0, 1, 2, 3, 4, 5].map((i) => ring(-210 + i * 8, 13 + i * 0.9)).join("") + solid(box(20, -162, -156, 3), GOLD, 20),
        shine: "M-46 -76V-46",
      };
    },
  },
  "dior-fahrenheit-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[37, -200, 17], [54, -178, 24], [57, -90, 60], [52, 0, 13]]), half: 56, top: -200, glass: "#7a1414",
      behind: solid(box(20, -210, -192, 2), BLACK, 20) + solid(mirrored([[27, -256, 13], [31, -202, 3]]), BLACK, 31),
      front: bands(-200, 0, ["#3d0d12", "#5c1013", "#7e1514", "#a31f15", "#c53317", "#dd4f1b", "#ec7022", "#f4922d", "#f9b03c", "#fbc850"])
        + shape("M30 -200C48 -150 48 -50 32 0H60V-200Z", "#2a0710", 0.28) + rect(-42, -11, 84, 3, "#fff0b0", 0.85)
        + print(-112, [27], "#ffe9c4", 5) + print(-32, [11], "#5c1013", 3),
      shine: "M-42 -158V-84",
    }),
  },
  "dior-dior-homme-intense-edp": {
    sure: true,
    draw: () => ({
      body: box(60, -172, 0, 5), half: 60, top: -172, inner: box(48, -160, -20, 3), glass: "#d9cfd3", opacity: 0.92, liquid: "#b5653f", fill: -150,
      behind: solid(box(17, -184, -168, 1), STEEL, 17) + solid(box(33, -244, -182, 4), CRYSTAL, 33) + solid(box(26, -238, -188, 2), BLACK, 26)
        + print(-218, [13], SILVER_PRINT, 3),
      front: rect(-48, -150, 12, 130, "#d38a5e", 0.8) + rect(36, -150, 12, 130, "#7c3b2a", 0.8)
        + rect(-10, -172, 20, 152, "#1b1520") + rect(-6, -172, 4, 152, "#7a7082") + rect(-14, -168, 28, 8, "#747b93")
        + thickGlass(60, -172, 20, "#8d7f8b") + print(-82, [34], PAPER, 6) + print(-70, [17], PAPER, 3),
      shine: "M-53 -150V-70",
    }),
  },
  "dior-hypnotic-poison-edt": {
    sure: false, note: "Red apple shape confirmed; the black stopper and gold collar are from memory.",
    draw: () => ({
      body: "M-20 -156C-34 -150 -84 -150 -84 -82C-84 -34 -52 0 -26 0H26C52 0 84 -34 84 -82C84 -150 34 -150 20 -156Z", half: 84, top: -156, glass: "#c3132b",
      behind: solid(box(18, -172, -148, 2), GOLD, 18)
        + solid(mirrored([[17, -232, 10], [31, -216, 9], [27, -184, 6], [17, -168, 3]]), BLACK, 30) + line("M-22 -190H22", "#5d5566", 2),
      front: shape("M46 -146C76 -110 64 -30 14 0H90V-150Z", "#7d0a20", 0.75) + shape("M-20 -156C-12 -146 12 -146 20 -156V-160H-20Z", "#7d0a20")
        + shape(oval(-42, -104, 17, 24), "#e8425a", 0.7) + line("M-64 -48C-50 -20 -34 -12 -18 -9", "#e8425a", 3)
        + print(-82, [38], "#f2c56b", 6) + print(-68, [24, 12], "#f2c56b", 4, 5),
      shine: "M-56 -112V-88",
    }),
  },
  "dior-miss-dior-edp": {
    sure: true,
    draw: () => ({
      body: box(70, -146, 0, 9), half: 70, top: -146, inner: box(59, -136, -26, 6), glass: "#ffe9ee", opacity: 0.92, liquid: "#f7a9b8", fill: -122,
      behind: solid(box(19, -166, -142, 1), STEEL, 19) + solid(box(32, -230, -172, 3), STEEL, 32) + rect(-32, -180, 64, 2, STEEL.shade),
      front: CHECKS + rect(-58, -24, 116, 2, "#ffffff", 0.9) + rect(48, -120, 11, 94, "#e27f98", 0.6)
        + rect(-31, -88, 62, 44, "#e4e6ee") + ribs(31, -88, -44, 14, "#b3b9c9", 0.5) + rect(-25, -78, 50, 24, "#eef0f5") + print(-74, [20, 12], INK, 5, 6),
      over: shape(polygon([[-6, -160, 2], [-14, -160, 2], [-46, -98, 1], [-33, -103, 1], [-26, -92, 1]]), "#f3bccb")
        + shape(polygon([[6, -160, 2], [14, -160, 2], [46, -98, 1], [33, -103, 1], [26, -92, 1]]), "#dc95ab")
        + shape(polygon([[0, -162, 3], [-50, -184, 8], [-56, -162, 8], [-50, -140, 8]]), "#fbd3dd") + shape(polygon([[0, -162, 3], [50, -184, 8], [56, -162, 8], [50, -140, 8]]), "#efadc0")
        + line("M-10 -161L-38 -167M10 -161L38 -167", "#c56f8a", 2) + shape(box(10, -172, -151, 4), "#d9849d")
        + ribbonDots([[-46, -170], [-34, -152], [-28, -172], [44, -154], [32, -170], [47, -171], [-30, -112], [31, -113], [-21, -132], [20, -131], [-48, -154], [28, -153]]),
      shine: "M-60 -124V-86",
    }),
  },
  "chanel-bleu-de-chanel-edp": {
    sure: true,
    draw: () => ({
      body: slab(62, -182), half: 62, top: -182, glass: "#101a33",
      behind: solid(box(17, -196, -178, 1), paint("#6b7386"), 17) + solid(box(33, -248, -192, 3), paint("#141a2b"), 33) + rect(-33, -244, 66, 2, "#59647f"),
      front: rect(-62, -182, 9, 182, "#2c4a86") + rect(-53, -182, 4, 182, "#1c305d") + rect(50, -182, 12, 182, "#070b18")
        + rect(-62, -182, 124, 6, "#38589a") + rect(-50, -13, 100, 3, "#38589a")
        + print(-108, [30], SILVER_PRINT, 5) + print(-96, [22], SILVER_PRINT, 5) + print(-32, [18], "#9aa6c0", 3),
      shine: "M-40 -160V-112",
    }),
  },
  "chanel-coco-mademoiselle-edp": {
    sure: true,
    draw: () => ({
      body: slab(66, -164), half: 66, top: -164, inner: box(54, -153, -19, 6), glass: "#f8f3f0", opacity: 0.94, liquid: "#f3a783", fill: -140,
      behind: solid(box(17, -180, -160, 1), STEEL, 17) + solid(box(21, -186, -174, 1), STEEL, 21)
        + solid(box(35, -240, -182, 4), CRYSTAL, 35) + line("M-27 -233H27V-190H-27Z", "#8ea3b8", 2) + shape("M-27 -233L-35 -240M27 -233L35 -240", "#8ea3b8")
        + rect(-13, -222, 26, 32, STEEL.base) + rect(4, -222, 9, 32, STEEL.shade),
      front: rect(42, -140, 12, 121, "#d97f60", 0.65) + thickGlass(66, -164, 19, "#c3a79d") + rect(-1.5, -164, 3, 140, "#fff3ec", 0.6)
        + print(-98, [32], INK, 6) + print(-84, [21], INK, 4) + print(-38, [15], INK, 3),
      shine: "M-46 -130V-74",
    }),
  },
  "chanel-chance-eau-tendre-edt": {
    sure: true,
    draw: () => ({
      body: "M-28 0A84 84 0 1 1 28 0Z", half: 84, top: -163, inner: circle(0, -79, 68), glass: "#c9cfdb", opacity: 1, liquid: "#f79bb0", fill: -128,
      behind: solid(box(18, -180, -156, 1), STEEL, 18) + solid(box(30, -236, -176, 3), CRYSTAL, 30) + solid(box(21, -228, -180, 2), STEEL, 21),
      front: line(circle(0, -79, 78), "#8f97ab", 2) + line(circle(0, -79, 82), "#ffffff", 3) + line(circle(0, -79, 68), "#8f97ab", 2.5)
        + clipped(circle(0, -79, 67), shape("M30 -150C62 -110 56 -40 14 -8H80V-150Z", "#e0708c", 0.6)) + print(-92, [36], INK, 7) + print(-77, [24], INK, 4) + print(-50, [13], INK, 3),
      shine: "M-46 -108V-66",
    }),
  },
  "chanel-allure-homme-sport-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[51, -188, 12], [53, 0, 9]]), half: 53, top: -188, glass: "#c5cad6",
      behind: solid(box(27, -252, -186, 6, 2), BLACK, 27) + solid(box(30, -200, -186, 2), STEEL, 30) + rect(-27, -238, 54, 2, "#5d5566"),
      front: rect(-53, -188, 11, 188, "#eef1f7") + rect(33, -188, 20, 188, "#9299ad") + rect(24, -188, 9, 188, "#b0b6c6")
        + rect(-42, -11, 75, 3, "#8a91a6") + print(-122, [27], INK, 6) + print(-109, [20], INK, 5) + print(-97, [14], "#d3202f", 5) + print(-34, [14], INK, 3),
      shine: "M-34 -166V-128",
    }),
  },
  "chanel-platinum-egoiste-edt": {
    sure: false, note: "Silver rectangular prism confirmed; the cap and the exact finish of the glass are from memory.",
    draw: () => ({
      body: box(49, -178, 0, 4), half: 49, top: -178, glass: "#e6edf0", opacity: 0.96,
      behind: solid(box(16, -194, -174, 1), STEEL, 16) + solid(box(49, -244, -190, 3), paint("#8d94a6"), 49) + rect(-49, -196, 98, 3, "#eef1f7") + rect(-49, -238, 98, 2, "#dfe3ec"),
      front: rect(-39, -168, 78, 150, "#a4acbd") + rect(-39, -168, 13, 150, "#dce1ea") + rect(22, -168, 17, 150, "#7a8297")
        + line("M-39 -168H39V-18H-39Z", "#5f667c", 1.5) + rect(-40, -10, 80, 3, "#9fb0b8")
        + print(-112, [22], INK, 5) + print(-100, [28], INK, 6) + print(-40, [13], INK, 3),
      shine: false,
    }),
  },
  "yves-saint-laurent-black-opium-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[42, -180, 8], [62, -164, 14], [62, 0, 8]]), half: 62, top: -180, glass: "#1d1722",
      behind: solid(box(19, -194, -174, 1), BLACK, 19) + solid(box(30, -248, -190, 4), BLACK, 30) + rect(-30, -196, 60, 3, "#77707f"),
      front: SPARKLES + shape(circle(0, -88, 43), "#0b070f") + shape(circle(0, -88, 38), "#f0a493") + shape("M0 -126A38 38 0 0 1 0 -50A58 58 0 0 0 0 -126Z", "#d67b74")
        + line(circle(0, -88, 39), "#8a7f90", 2) + line("M-28 -98A30 30 0 0 1 -12 -114", "#ffe3da", 4) + print(-98, [23], INK, 6) + print(-86, [28, 12], INK, 5, 5),
      shine: "M-52 -144V-112",
    }),
  },
  "yves-saint-laurent-libre-edp": {
    sure: true,
    draw: () => ({
      body: box(55, -182, 0, 4), half: 55, top: -182, inner: box(45, -172, -18, 3), glass: "#fff1e4", opacity: 0.94, liquid: "#f2a765", fill: -160,
      behind: solid(box(16, -200, -178, 1), GOLD, 16) + solid(polygon([[-31, -234, 2], [31, -256, 2], [31, -194, 2], [-31, -194, 2]]), BLACK, 31) + line("M-29 -231L29 -252", "#77707f", 2),
      front: rect(33, -160, 12, 142, "#d27f43", 0.7) + shape("M55 -120L22 -82L55 -44Z", "#fff3e6", 0.75) + line("M55 -120L22 -82L55 -44", "#c98a52", 2)
        + thickGlass(55, -182, 18, "#d6a887") + print(-34, [17], INK, 4),
      over: [-24, -12, 0, 12, 24].map((x) => line(oval(x, -187, 5.5, 4), GOLD.shade, 3.5)).join("") + [-18, -6, 6, 18].map((x) => rect(x - 4, -189, 8, 4, GOLD.lit)).join("")
        + shape("M-57 -148H-30L-8 -98L-30 -48H-57V-60H-38L-21 -98L-38 -136H-57Z", GOLD.shade) + shape("M-57 -151H-31L-9 -101L-31 -51H-57V-62H-39L-22 -101L-39 -140H-57Z", GOLD.base)
        + shape("M-57 -122H-44L-33 -100L-44 -78H-57V-87H-50L-43 -100L-50 -113H-57Z", GOLD.shade) + shape("M-57 -124H-45L-34 -102L-45 -80H-57V-89H-51L-44 -102L-51 -115H-57Z", GOLD.base)
        + rect(-60, -151, 6, 11, GOLD.shade) + rect(-60, -62, 6, 11, GOLD.shade) + rect(-60, -124, 6, 9, GOLD.shade) + rect(-60, -89, 6, 9, GOLD.shade)
        + line("M-54 -150H-32L-10 -101", GOLD.lit, 2.5) + line("M-54 -123H-46L-35 -102", GOLD.lit, 2),
      shine: "M10 -150V-122",
    }),
  },
  "yves-saint-laurent-la-nuit-de-lhomme-edt": {
    sure: false, note: "Dark fade, hexagonal glass and black hexagonal cap confirmed; the violet tint and the direction of the fade are from memory.",
    draw: () => ({
      body: mirrored([[46, -176, 5], [57, -160, 4], [53, 0, 4]]), half: 57, top: -176, glass: "#40264f",
      behind: solid(box(19, -190, -170, 1), STEEL, 19)
        + shape(polygon([[-30, -248, 2], [30, -248, 2], [36, -243, 2], [36, -188, 2], [-36, -188, 2], [-36, -243, 2]]), BLACK.base)
        + rect(-36, -242, 18, 54, BLACK.lit) + rect(18, -242, 18, 54, BLACK.shade) + rect(-32, -246, 62, 2.5, "#8a8092") + rect(-36, -192, 72, 2, "#8a8092"),
      front: bands(-176, 0, ["#7a4a80", "#6a3d73", "#583164", "#462654", "#351c43", "#271533", "#1a0e24", "#110918"])
        + shape(polygon([[-57, -164, 0], [-32, -164, 0], [-30, 0, 0], [-57, 0, 0]]), "#ffffff", 0.14) + shape(polygon([[32, -164, 0], [57, -164, 0], [57, 0, 0], [30, 0, 0]]), "#08040c", 0.42)
        + line("M-57 -161H57", "#a981ad", 2) + rect(-42, -10, 84, 2.5, "#7a4a80") + print(-100, [22], SILVER_PRINT, 5) + print(-88, [18, 11], SILVER_PRINT, 4, 5),
      shine: "M-45 -146V-96",
    }),
  },
  "yves-saint-laurent-y-edp": {
    sure: false, note: "Fading deep blue glass and the silver-lined notch confirmed; the direction of the fade and the black cap are from memory.",
    draw: () => ({
      body: box(58, -184, 0, 4), half: 58, top: -184, glass: "#1c3f8a",
      behind: solid(box(18, -200, -180, 1), STEEL, 18) + solid(box(31, -250, -196, 3), BLACK, 31) + rect(-31, -201, 62, 4, STEEL.base),
      front: bands(-184, 0, ["#0b1531", "#0e1c42", "#122655", "#17316b", "#1c3d82", "#234b99", "#2d5cad", "#3b70bf"])
        + rect(40, -184, 18, 184, "#060b1c", 0.4) + shape("M-46 -184L0 -100L46 -184Z", "#0a1024") + shape("M-34 -184L0 -122L34 -184Z", "#aeb6c8")
        + shape("M0 -122L34 -184H12Z", "#747b93") + line("M-46 -184L0 -100L46 -184", "#e9edf5", 5)
        + rect(-46, -14, 92, 3, "#8fb4e6") + print(-58, [21], SILVER_PRINT, 5) + print(-46, [12], SILVER_PRINT, 3),
      shine: "M-46 -140V-74",
    }),
  },
  "tom-ford-black-orchid-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[24, -186, 3], [30, -174, 4], [68, -160, 10], [60, 0, 6]]), half: 67, top: -186, glass: "#1a141f",
      behind: solid(box(19, -198, -182, 1), BLACK, 19) + solid(mirrored([[35, -250, 5], [31, -194, 2]]), BLACK, 35) + ribs(32, -243, -196, 8, "#8a8092", 0.7),
      front: Array.from({ length: 11 }, (_, i) => line(`M${(i - 5) * 12.4} -166L${(i - 5) * 11} -12`, i > 6 ? "#4b4353" : "#887e90", 2.5)).join("")
        + line("M-68 -157H68", "#5d5566", 2) + rect(-62, -11, 124, 3, "#5d5566")
        + rect(-29, -108, 60, 50, "#0b070f") + rect(-31, -111, 60, 50, GOLD.base) + rect(-31, -111, 60, 3, GOLD.lit) + rect(-31, -64, 60, 3, GOLD.shade)
        + line("M-26 -105H24V-67H-26Z", GOLD.shade, 1.5) + print(-98, [18], INK, 5, 5, -1) + print(-86, [20, 11], INK, 4, 5, -1),
      over: solid(box(26, -192, -187, 2), GOLD, 26) + solid(box(26, -185, -180, 2), GOLD, 26)
        + line("M2 -184C10 -172 9 -162 13 -146M-2 -184C-8 -170 -5 -160 -9 -140", GOLD.base, 3) + shape(circle(0, -185, 5.5), GOLD.lit)
        + place(shape(box(3, 0, 10, 1), GOLD.base), 13, -147) + place(shape(box(3, 0, 10, 1), GOLD.base), -9, -141),
      shine: false,
    }),
  },
  "tom-ford-tobacco-vanille-edp": privateBlend({ glass: "#4a2618", plate: GOLD }),
  "tom-ford-oud-wood-edp": privateBlend({ glass: "#55525a", plate: paint("#cdb98f") },
    "Smoked grey glass confirmed; the color of the plate is from memory."),
  "tom-ford-lost-cherry-edp": privateBlend({ glass: "#a30f2a", plate: paint("#f7c6cf"), ink: "#6d0a1e" }),
  "tom-ford-neroli-portofino-edp": privateBlend({ glass: "#1f9fc4", plate: paint("#e6eef2"), ink: "#0e4d68" },
    "Turquoise glass is from memory; the color of the plate was not confirmed."),
  "tom-ford-bitter-peach-edp": privateBlend({ glass: "#ee6f3c", plate: paint("#f9a77c"), ink: "#8a2f12" }),
};
