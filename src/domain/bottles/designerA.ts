import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint,
  place, polygon, print, rect, ribs, shape, solid, STEEL,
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

/** Dior Sauvage: a dark cylinder that clears towards a thick glass foot, under a heavy black cap with a seam. */
export const sauvage = (sure: boolean, lacquer: readonly string[], note?: string, squat = false): Drawing => ({
  sure, note,
  draw: () => {
    const half = squat ? 66 : 57, top = squat ? -152 : -174, foot = lacquer[lacquer.length - 1];
    return {
      body: mirrored([[half, top, 15], [half, 0, 9]]), half, top, glass: lacquer[0],
      behind: solid(box(27, top - 9, top + 4, 1), paint("#4b4f5c"), 27) + solid(box(37, top - 72, top - 6, 5, 2), BLACK, 37)
        + [-54, -30].map((y) => rect(-37, top + y, 74, 2.5, "#0f0a13") + rect(-37, top + y + 2.5, 74, 1.5, "#5d5566")).join("") + rect(-37, top - 9, 74, 2.5, "#8b90a0"),
      front: bands(top, -16, lacquer) + rect(-104, -16, 208, 16, mix(foot, "#ffffff", 0.45)) + rect(-104, -17, 208, 3, mix(foot, "#ffffff", 0.75))
        + shape(polygon([[half - 20, top, 0], [half, top, 0], [half, 0, 0], [half - 12, 0, 0]]), "#05070f", 0.35)
        + print(top + 62, [37], SILVER_PRINT, 7) + print(top + 76, [14], SILVER_PRINT, 3) + print(-32, [13], SILVER_PRINT, 4),
      shine: `M${-half + 13} ${top + 26}V${top + 92}`,
    };
  },
});

interface PrivateBlend { glass: string; plate: Material; ink?: string; rim?: string }
/** Tom Ford Private Blend: a chess piece. The cap flares out from a slim neck, the shoulders flare back, and a plate sits low. */
export const privateBlend = ({ glass, plate, ink = INK, rim = mix(glass, "#ffffff", 0.35) }: PrivateBlend, note?: string): Drawing => ({
  sure: !note, note,
  draw: () => {
    const dark = mix(glass, INK, 0.4);
    return {
      body: mirrored([[25, -196, 1], [29, -182, 10], [54, -170, 7], [54, 0, 4]]), half: 54, top: -196, glass,
      behind: solid(mirrored([[40, -256, 4], [40, -230, 4], [27, -214, 8], [25, -194, 1]]), paint(glass), 40) + rect(-40, -231, 80, 2, rim, 0.7) + rect(-26, -199, 52, 3, dark),
      front: shape(polygon([[22, -196, 0], [58, -170, 0], [58, 0, 0], [40, 0, 0], [40, -160, 0]]), dark, 0.75)
        + line("M-50 -166H42", rim, 2, 0.8) + rect(-45, -154, 3, 140, rim, 0.7) + rect(-55, -11, 110, 2.5, rim, 0.6)
        + rect(-33, -116, 70, 76, dark) + rect(-35, -119, 70, 76, plate.base) + rect(-35, -119, 70, 3, plate.lit) + rect(-35, -46, 70, 3, plate.shade)
        + print(-106, [23], ink, 5) + print(-88, [25, 17], ink, 5, 6) + print(-59, [12], ink, 3),
      shine: false,
    };
  },
});

/** Dior Poison: a glass apple, high in the shoulder and narrow at the foot, with a round stopper. */
export const poisonApple = (glass: string, stopper: Material, collar: Material, ink: string, edge = mix(glass, INK, 0.5)) => ({
  body: "M-20 -148C-36 -160 -84 -156 -86 -100C-88 -56 -58 -14 -36 -3Q-30 0 -22 0H22Q30 0 36 -3C58 -14 88 -56 86 -100C84 -156 36 -160 20 -148Z", half: 86, top: -154, glass,
  behind: solid(box(19, -170, -140, 2), collar, 19) + rect(-19, -163, 38, 2, collar.shade) + solid(mirrored([[14, -226, 10], [34, -214, 14], [36, -188, 14], [18, -168, 5]]), stopper, 36) + shape(oval(-13, -207, 9, 6), "#ffffff", 0.45),
  front: shape("M50 -160C80 -120 68 -40 24 0H92V-160Z", edge, 0.7) + shape("M-62 -150C-88 -110 -76 -40 -30 0H-92V-160Z", edge, 0.35) + shape("M-20 -148C-10 -138 10 -138 20 -148V-156H-20Z", edge)
    + shape(oval(-40, -116, 15, 20), mix(glass, "#ffffff", 0.4), 0.6) + print(-94, [30, 40], ink, 6, 6) + print(-40, [12], ink, 4),
  shine: "M-58 -118V-92",
});

/** Miss Dior: a clear square with a crystal cap and a satin bow at the neck. The silver plate is on the chest. */
export const missDior = (half: number, top: number, juice: string, bow: Material) => ({
  body: box(half, top, 0, 7), half, top, inner: box(half - 11, top + 10, -19, 5), glass: mix(juice, "#ffffff", 0.78), opacity: 0.94, liquid: juice, fill: top + 26,
  behind: solid(box(17, top - 58, top + 2, 2), STEEL, 17) + shape(box(35, top - 68, top - 14, 5), CRYSTAL.base, 0.7) + rect(-31, top - 62, 5, 40, "#ffffff", 0.9) + rect(25, top - 64, 8, 46, CRYSTAL.shade, 0.7) + line(box(35, top - 68, top - 14, 5), CRYSTAL.shade, 1.5),
  front: rect(half - 22, top + 26, 11, -top - 45, mix(juice, INK, 0.25), 0.4) + rect(-half + 11, -12, 2 * half - 22, 3, "#ffffff", 0.9)
    + rect(-33, top * 0.62, 66, 42, "#8d92a4") + rect(-31, top * 0.62 + 2, 62, 38, "#eceef4") + print(top * 0.62 + 12, [22, 13], INK, 6, 6),
  over: shape(polygon([[-4, top - 8, 2], [10, top - 8, 2], [-22, top + 34, 1], [-34, top + 24, 1]]), bow.base) + shape(polygon([[4, top - 8, 2], [-6, top - 8, 2], [30, top + 36, 1], [40, top + 24, 1]]), bow.shade)
    + shape(polygon([[0, top - 8, 3], [-46, top - 32, 7], [-58, top - 8, 7], [-46, top + 12, 7]]), bow.lit) + shape(polygon([[0, top - 8, 3], [46, top - 32, 7], [58, top - 8, 7], [46, top + 12, 7]]), bow.base)
    + line(`M-9 ${top - 9}L-38 ${top - 15}M9 ${top - 9}L38 ${top - 15}`, bow.shade, 2) + shape(box(10, top - 19, top + 3, 4), bow.base),
  shine: `M${-half + 17} ${top + 34}V${top + 72}`,
});

/** Coco Mademoiselle: a clear slab, a broad rounded crystal stopper, and a tall framed label set to the left. */
export const mademoiselle = (juice: string) => ({
  body: slab(67, -176), half: 67, top: -176, inner: box(56, -165, -13, 6), glass: mix(juice, "#ffffff", 0.75), opacity: 0.94, liquid: juice, fill: -132,
  behind: solid(box(18, -200, -172, 1), paint("#d9a79b"), 18) + rect(-18, -188, 36, 2.5, "#9c6458") + solid(mirrored([[47, -250, 12], [47, -212, 12], [26, -198, 5]]), paint(mix(juice, "#eef3f7", 0.7)), 47) + line("M-32 -242H32M-32 -212H32", "#ffffff", 3, 0.9) + shape(box(11, -238, -198, 3), "#d9a79b", 0.55),
  front: rect(43, -132, 13, 119, mix(juice, INK, 0.25), 0.4) + rect(-0.8, -176, 1.6, 150, "#ffffff", 0.7)
    + rect(-45, -136, 50, 74, mix(juice, "#ffffff", 0.65)) + line("M-45 -136H5V-62H-45Z", "#c08a5a", 2) + print(-123, [15, 18], "#a86f52", 4, 5, -20) + print(-91, [18, 9], "#a86f52", 5, 6, -20),
  shine: false as const,
});

/** Chanel's plain slab: clear walls, a printed face, a metal neck and a square cap. */
const slab = (half: number, top: number) => mirrored([[half - 1, top, 9], [half, 0, 7]]);

const SPARKLES = Array.from({ length: 60 }, (_, i) => {
  const x = ((i * 47) % 113) - 56, y = -8 - ((i * 71) % 163);
  return rect(x, y, i % 3 ? 3 : 4.5, i % 3 ? 3 : 4.5, i % 4 ? "#6f6678" : "#cfc4d4", 0.85);
}).join("");

/** Gold bars that cross over the lower half of Libre and grip its left edge. */
const crossedBars = (path: string) => line(path, GOLD.shade, 9) + place(line(path, GOLD.base, 7), -0.8, -1) + place(line(path, GOLD.lit, 1.8), -1.6, -2.6);

export const designerA: Drawings = {
  "dior-sauvage-edt": sauvage(true, ["#0e111b", "#121726", "#182036", "#212c4a", "#2d3c60", "#3d4e78", "#50638f", "#6b7ea6"]),
  "dior-sauvage-edp": sauvage(true, ["#080b14", "#0b101d", "#0f172b", "#14203d", "#1a2c54", "#223a6b", "#2f4e86", "#4d70a6"]),
  "dior-jadore-edp": {
    sure: true,
    draw: () => {
      const curve = (w: number, top: number, foot: number) =>
        `M-10 ${top}C-12 -146 ${-w} -112 ${-w} -56C${-w} -22 ${-w * 0.7} ${foot} ${-w * 0.42} ${foot}H${w * 0.42}C${w * 0.7} ${foot} ${w} -22 ${w} -56C${w} -112 12 -146 10 ${top}Z`;
      return {
        body: curve(55, -182, 0), half: 55, top: -176, inner: curve(46, -168, -12), glass: "#f7ecd6", liquid: "#f3dda3", fill: -112,
        behind: solid(box(8, -222, -160, 1), GOLD, 8) + shape(circle(0, -239, 21), "#f4f6f8") + shape("M8 -258C22 -246 20 -230 6 -219A21 21 0 0 0 8 -258Z", CRYSTAL.shade, 0.7) + line(circle(0, -239, 20), "#b9ab8c", 1.5) + line("M-13 -243A14 14 0 0 1 -4 -252", "#ffffff", 4),
        front: shape("M28 -110C46 -80 46 -32 18 -12C33 -42 36 -78 28 -110Z", "#d2a75c", 0.55),
        over: solid("M-10 -220H10C11 -190 15 -166 22 -140Q0 -128 -22 -140C-15 -166 -11 -190 -10 -220Z", GOLD, 17) + [0, 1, 2, 3, 4, 5, 6].map((i) => line(`M${-9.5 - i * 1.1} ${-212 + i * 9}Q0 ${-207 + i * 9} ${9.5 + i * 1.1} ${-212 + i * 9}`, GOLD.shade, 2)).join(""),
        shine: "M-37 -70V-40",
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
      body: box(60, -164, 0, 4), half: 60, top: -164, inner: box(50, -158, -16, 2), glass: "#d9cfd3", opacity: 0.92, liquid: "#e0982c", fill: -140,
      behind: shape(box(60, -254, -167, 4), CRYSTAL.base, 0.85) + rect(-56, -250, 4, 80, "#ffffff") + rect(50, -250, 8, 80, CRYSTAL.shade) + solid(box(43, -246, -172, 3), BLACK, 43) + print(-222, [20, 24], SILVER_PRINT, 5, 7),
      front: rect(-50, -140, 12, 124, "#f0b955", 0.8) + rect(38, -140, 12, 124, "#a9651a", 0.8)
        + rect(-10, -164, 20, 134, "#1b1520") + rect(-6, -164, 4, 134, "#7a7082") + rect(-14, -164, 28, 7, "#747b93") + rect(-48, -9, 96, 3, "#ffffff", 0.8),
      shine: "M-44 -128V-66",
    }),
  },
  "dior-hypnotic-poison-edt": { sure: true, draw: () => poisonApple("#8f1220", paint("#7a1019"), paint("#3a1418"), "#e8b98f") },
  "dior-miss-dior-edp": { sure: true, draw: () => missDior(80, -132, "#f6b3a6", paint("#c4c4cf")) },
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
  "chanel-coco-mademoiselle-edp": { sure: true, draw: () => mademoiselle("#f2a9b0") },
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
      body: mirrored([[70, -160, 9], [70, 0, 9]]), half: 70, top: -160, glass: "#1d1722",
      behind: solid(box(16, -206, -156, 2), BLACK, 16) + rect(-16, -186, 32, 2, "#77707f") + solid(mirrored([[13, -248, 12], [26, -236, 13], [26, -212, 6], [17, -204, 3]]), BLACK, 26) + rect(-22, -168, 44, 10, BLACK.base) + rect(-22, -168, 30, 2, "#77707f"),
      front: SPARKLES + line("M-70 -82H70", "#4a4150", 1.5) + shape(circle(0, -82, 47), "#0b070f") + shape(circle(0, -82, 41), "#f0a493") + shape("M0 -123A41 41 0 0 1 0 -41A62 62 0 0 0 0 -123Z", "#d67b74")
        + line(circle(0, -82, 42), "#8a7f90", 2) + line("M-30 -93A32 32 0 0 1 -13 -110", "#ffe3da", 4) + print(-94, [24], INK, 6) + print(-81, [30, 13], INK, 6, 6),
      shine: "M-59 -142V-112",
    }),
  },
  "yves-saint-laurent-libre-edp": {
    sure: true,
    draw: () => ({
      body: box(54, -180, 0, 4), half: 54, top: -180, inner: box(44, -172, -15, 3), glass: "#fff4e2", opacity: 0.94, liquid: "#f4d79c", fill: -162,
      behind: solid(box(22, -202, -176, 1), GOLD, 22) + [-198, -192, -186].map((y) => rect(-22, y, 44, 1.8, GOLD.shade, 0.8)).join("") + solid(polygon([[-26, -262, 2], [24, -248, 2], [26, -201, 2], [-26, -201, 2]]), BLACK, 26) + line("M-24 -259L23 -246", "#8a8092", 2),
      front: rect(32, -162, 12, 147, "#d27f43", 0.35) + thickGlass(54, -180, 15, "#d6a887"),
      over: crossedBars("M-57 -88V-30M-57 -76L56 -34M-57 -40L56 -76M-40 -70Q2 -104 44 -72"),
      shine: "M-34 -150V-104",
    }),
  },
  "yves-saint-laurent-la-nuit-de-lhomme-edt": {
    sure: false, note: "The round glass and the wide black hexagonal cap are right. The violet tint and the direction of the fade are from memory.",
    draw: () => ({
      body: mirrored([[34, -180, 2], [38, -168, 8], [58, -152, 14], [56, 0, 13]]), half: 58, top: -180, glass: "#40264f",
      behind: shape(polygon([[-62, -240, 2], [-34, -250, 2], [34, -250, 2], [62, -240, 2], [62, -178, 2], [-62, -178, 2]]), BLACK.base)
        + rect(-62, -240, 28, 62, BLACK.lit) + rect(34, -240, 28, 62, BLACK.shade) + shape("M-62 -240L-34 -250H34L62 -240Z", "#8a8092") + rect(-34, -240, 68, 2, "#5d5566"),
      front: bands(-180, 0, ["#110918", "#1a0e24", "#271533", "#351c43", "#462654", "#583164", "#6a3d73", "#7a4a80"])
        + rect(-58, -152, 20, 152, "#ffffff", 0.12) + rect(36, -160, 26, 160, "#08040c", 0.42)
        + rect(-46, -15, 92, 3, "#a981ad") + print(-112, [38], SILVER_PRINT, 7) + print(-98, [30, 13], SILVER_PRINT, 4, 6),
      shine: "M-46 -132V-84",
    }),
  },
  "yves-saint-laurent-y-edp": {
    sure: true,
    draw: () => ({
      body: box(60, -178, 0, 5), half: 60, top: -178, glass: "#1c3f8a",
      behind: solid(box(23, -192, -174, 1), STEEL, 23) + solid(box(34, -254, -188, 4, 2), BLACK, 34) + ribs(34, -248, -194, 12, "#5d5566", 0.5),
      front: rect(-60, -178, 120, 178, "#c3cee6") + clipped(box(51, -169, -14, 5), bands(-178, 0, ["#090d1a", "#0c1120", "#111829", "#1a2440", "#2b3a60", "#465986", "#6b7fae", "#93a5cd"]))
        + rect(42, -169, 9, 155, "#060b1c", 0.35) + rect(-60, -178, 120, 9, "#1a2440") + rect(-24, -138, 90, 30, "#0c1120") + rect(-22, -136, 90, 26, "#eef1f7") + rect(-22, -136, 90, 3, "#ffffff") + print(-126, [28], INK, 6, 5, 18),
      shine: "M-42 -152V-90",
    }),
  },
  "tom-ford-black-orchid-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[16, -186, 3], [18, -172, 10], [62, -160, 30], [62, 0, 6]]), half: 62, top: -186, glass: "#1a141f",
      behind: solid("M-19 -192V-244A19 18 0 0 1 19 -244V-192Z", BLACK, 19) + ribs(19, -250, -194, 6, "#8a8092", 0.6),
      front: Array.from({ length: 13 }, (_, i) => rect((i - 6) * 9.6 - 1, -172 + Math.abs(i - 6) * 1.6, 2, 160, i > 7 ? "#4b4353" : "#77707f", 0.8)).join("")
        + rect(-62, -9, 124, 3, "#5d5566") + rect(-31, -98, 66, 64, "#0b070f") + rect(-33, -101, 66, 64, GOLD.base) + rect(-33, -101, 66, 3, GOLD.lit) + rect(-33, -40, 66, 3, GOLD.shade)
        + print(-82, [20], INK, 5) + print(-70, [23, 12], INK, 4, 5),
      over: solid(box(21, -194, -186, 2), GOLD, 21) + line("M6 -186C20 -178 24 -166 20 -146M2 -186C10 -172 12 -160 8 -146", GOLD.base, 2.5) + place(shape(box(3, 0, 11, 1), GOLD.base), 20, -147) + place(shape(box(3, 0, 11, 1), GOLD.base), 8, -147),
      shine: false,
    }),
  },
  "tom-ford-tobacco-vanille-edp": privateBlend({ glass: "#4a2618", plate: GOLD }, "The shape was compared with a picture of the line. The colors are from memory."),
  "tom-ford-oud-wood-edp": privateBlend({ glass: "#4d4e50", plate: paint("#2f3033"), ink: "#e8e6e0" }),
  "tom-ford-lost-cherry-edp": privateBlend({ glass: "#a30f2a", plate: paint("#f7c6cf"), ink: "#6d0a1e" }, "The shape was compared with a picture of the line. The colors are from memory."),
  "tom-ford-neroli-portofino-edp": privateBlend({ glass: "#1f9fc4", plate: paint("#e6eef2"), ink: "#0e4d68" },
    "Turquoise glass is from memory; the color of the plate was not confirmed."),
  "tom-ford-bitter-peach-edp": privateBlend({ glass: "#ee6f3c", plate: paint("#f9a77c"), ink: "#8a2f12" }, "The shape was compared with a picture of the line. The colors are from memory."),
};
