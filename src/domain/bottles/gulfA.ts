import {
  BLACK, box, circle, clipped, type Drawings, GOLD, INK, line, type Material, mirrored, mix, n, oval, paint, place, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

const NICKEL: Material = { base: "#aeb4c4", lit: "#f4f6fb", shade: "#666c82" };
export const ONYX: Material = { base: "#2c2633", lit: "#7d7488", shade: "#120d17" };
export const CHAMPAGNE: Material = { base: "#e3c48c", lit: "#fff0cc", shade: "#a07c42" };
const CORAL_GOLD: Material = { base: "#e6c19a", lit: "#fff0dc", shade: "#a87c54" };

export const steps = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Flat straight-edged shape from x, y pairs. */
export const cut = (...points: number[]) => points.reduce((path, value, i) => path + (i % 2 ? ` ${value}` : `${i ? "L" : "M"}${value}`), "") + "Z";

/** Flat bands that step from one color to another, for glass that fades. */
export const fade = (half: number, top: number, bottom: number, from: string, to: string, count = 6) =>
  steps(count).map((i) => rect(-half, top + ((bottom - top) * i) / count, 2 * half, (bottom - top) / count + 1, mix(from, to, i / (count - 1)))).join("");

/** Flowing strokes that suggest script without spelling anything. */
export const script = (y: number, half: number, color: string, width = 3) =>
  line(`M${-half} ${y}q${n(half * 0.2)} 9 ${n(half * 0.45)} 0t${n(half * 0.4)} -3q${n(half * 0.1)} 12 ${n(half * 0.45)} 4t${n(half * 0.6)} -9M${n(-half * 0.3)} ${y - 9}h${n(half * 0.25)}`, color, width);

// Armaf Club de Nuit: a flat square slab, a block of a cap with two set studs, and a round medal on one chain.
interface Club {
  glass: string; cap: Material; medal: Material; ink: string;
  /** Juice seen through clear glass. */
  liquid?: string;
  /** Drawn on the slab under the medal. */
  decor?: string;
  /** Color showing through the gap around a medal hung in a ring. */
  ring?: string;
  /** Drawn on the medal, such as a lion. */
  relief?: string;
  /** Drawn on the cap. */
  capFront?: string;
}
export function club(c: Club): Portrait {
  const stud = (x: number, y: number) => shape(circle(x + 0.7, y + 0.9, 4.6), INK, 0.35) + shape(circle(x, y, 4.2), "#c3c8d6") + shape(circle(x - 1, y - 1, 2), "#ffffff");
  const links = steps(7).map((i) => line(oval(0, -186 + i * 10, i % 2 ? 1.4 : 3, 5), i % 2 ? c.medal.shade : c.medal.lit, 1.8)).join("");
  return {
    body: box(70, -178, 0, 4, 5), half: 70, top: -178, glass: c.glass,
    ...(c.liquid ? { inner: box(59, -168, -17, 9), liquid: c.liquid, fill: -160, opacity: 0.9 } : {}),
    behind: solid(box(22, -196, -174, 1), c.cap, 22) + rect(-22, -188, 44, 2.5, c.cap.shade) + solid(box(39, -254, -194, 2, 2), c.cap, 39) + (c.capFront ?? "")
      + rect(-39, -254, 78, 2.5, c.cap.lit, 0.8) + stud(-29, -204) + stud(29, -244),
    front: (c.decor ?? "") + rect(-70, -178, 140, 3, "#ffffff", 0.35) + print(-38, [40, 24], c.ink, 6, 5),
    over: (c.ring ? shape(circle(0, -92, 34), c.medal.shade) + shape(circle(-0.7, -93, 32.5), c.medal.lit) + shape(circle(0, -92, 30), c.ring) : "")
      + links + shape(circle(1.5, -89, c.ring ? 26 : 30), INK, 0.35) + shape(circle(0, -92, c.ring ? 26 : 30), c.medal.shade) + shape(circle(-0.8, -93, c.ring ? 24.5 : 28.5), c.medal.base)
      + (c.relief ?? line(`M-20 -87A21 21 0 0 1 4 -113`, c.medal.lit, 3) + print(-95, [15], c.medal.shade, 5) + stud(12, -77)),
    shine: "M-60 -164V-118",
  };
}

/** Straight cracks over the whole slab, as on Sillage. */
const shatter = (ink: string) => ["M-70 -150L-22 -178M-70 -128L70 -160M-46 -141L-70 -96M-46 -141L-8 -96L70 -128M20 -150L70 -96M-8 -96L-70 -70M-70 -52L4 -58L70 -70M-8 -96L4 -58L-32 0M4 -58L46 0M40 -114L48 -66L70 -38M-40 -84L-46 -54L-70 -24M-46 -54L-16 -28M48 -66L28 -24M0 -178L-14 -142M44 -178L20 -150"]
  .map((path) => line(path, ink, 3)).join("");

/** Fine curves sweeping from one lower corner, as on Iconic. */
const sweeps = (ink: string) => steps(8).map((i) => line(`M${70 - i * 9} 0Q${40 - i * 12} -70 ${70 - i * 4} ${-104 - i * 9}`, ink, 1.6, 0.85)).join("")
  + steps(4).map((i) => line(`M-70 ${-160 + i * 16}L${-10 + i * 12} -178`, ink, 1.4, 0.6)).join("");

// Afnan 9PM: a tall slab under a metal ball, with one huge narrow numeral down the front.
interface Nine { panel: string; mark: string; ball: Material; glass?: string; decor?: string }
export const nine = ({ panel, mark, ball, glass = "#eef1f5", decor = "" }: Nine): Portrait => ({
  body: box(55, -190, 0, 13, 9), half: 55, top: -190, glass,
  behind: solid(box(14, -212, -186, 1), ball, 14) + rect(-14, -200, 28, 2.5, ball.shade) + shape(circle(0, -237, 28), ball.shade)
    + shape(circle(-2, -239, 25.5), ball.base) + shape("M-24 -229A26 26 0 0 0 20 -221A40 40 0 0 1 -24 -229Z", ball.shade, 0.8) + shape(oval(-10, -249, 7, 5), "#ffffff", 0.9),
  front: shape(box(47, -181, -12, 7), panel) + clipped(box(47, -181, -12, 7), decor + shape(cut(-47, -181, 10, -181, -47, -96), "#ffffff", 0.1))
    + line("M-13 -146A13 13 0 0 1 13 -146V-121A13 13 0 0 1 -13 -121Z", mark, 9) + line("M13 -146V-68A13 13 0 0 1 -13 -68V-73", mark, 9) + rect(-21, -99, 26, 4, mark) + rect(-21, -92, 18, 4, mark)
    + print(-38, [17], mark, 4) + print(-28, [24], mark, 2),
  shine: "M-40 -168V-134",
});

// Afnan Supremacy: a flat flask, a slim post for a neck with a big open ring around it, and a small crest set to one side.
interface Supreme { glass: string; metal: Material; crest: Material; ink: string; decor?: string }
export const supremacy = (s: Supreme): Portrait => ({
  body: mirrored([[62, -166, 12], [67, -110, 60], [64, 0, 6]]), half: 66, top: -166, glass: s.glass,
  behind: line(circle(0, -226, 33), s.metal.shade, 9) + line(circle(-0.6, -227, 33), s.metal.base, 6.5) + line("M-32 -236A33 33 0 0 1 -6 -259", s.metal.lit, 3)
    + solid(box(15, -227, -162, 2, 1), s.metal, 15) + rect(-15, -177, 30, 2.5, s.metal.shade),
  front: (s.decor ?? "") + rect(-67, -166, 14, 166, "#ffffff", 0.25)
    + shape(circle(30, -113, 22), s.crest.shade) + steps(14).map((i) => shape(circle(29 + Math.cos(i * 0.449) * 19, -114 + Math.sin(i * 0.449) * 19, 3.2), i > 4 && i < 11 ? s.crest.lit : s.crest.base)).join("")
    + shape(circle(29, -114, 16), s.crest.base) + shape(polygon([[21, -123, 1], [37, -123, 1], [36, -111, 5], [29, -103, 1], [22, -111, 5]]), s.crest.lit) + shape(cut(29, -123, 37, -123, 36, -111, 29, -103), s.crest.shade)
    + print(-54, [38, 18], s.ink, 5, 6) + print(-26, [15], s.ink, 3),
  shine: "M-49 -148V-104",
});

// Al Haramain Amber Oud: a brushed metal plate over a glass block, with a corner arc and one groove low down.
interface Amber { plate: Material; side: string; ink: string; cap?: Material; front?: string }
export const amberOud = ({ plate, side, ink, cap = plate, front = "" }: Amber): Portrait => ({
  body: box(66, -194, 0, 3, 3), half: 66, top: -194, glass: side,
  behind: solid(box(26, -208, -190, 1), cap, 26) + solid(box(33, -262, -204, 3, 2), cap, 33) + rect(-33, -224, 66, 3, cap.shade) + rect(-33, -221, 66, 2.5, cap.lit),
  front: rect(-66, -194, 132, 5, "#ffffff", 0.55) + rect(-55, -188, 121, 188, plate.base) + steps(15).map((i) => rect(-51 + i * 8, -188, i % 3 ? 1.2 : 2.4, 188, i % 2 ? plate.shade : plate.lit, 0.22)).join("") + front
    + shape("M-55 -188H-31A24 24 0 0 1 -55 -164Z", side) + line("M-31 -188A24 24 0 0 1 -55 -164", plate.shade, 2) + line("M-28 -188A27 27 0 0 1 -55 -161", plate.lit, 1.5)
    + rect(-55, -52, 121, 4, plate.shade) + rect(-55, -48, 121, 7, plate.lit) + rect(-55, -41, 121, 2, plate.shade, 0.6)
    + rect(2, -108, 54, 7, ink) + rect(14, -96, 42, 6, ink, 0.8) + rect(26, -85, 30, 6, ink, 0.8) + print(-22, [20], ink, 3, 5, 5),
  shine: "M-60 -180V-120",
});

// Al Haramain L'Aventure: a metal cube with a dark six-sided window at the left, and a stepped square cap.
export const laventure = (metal: Material, cap: Material, lid: string, glass = "#2b2830"): Portrait => ({
  body: box(76, -152, 0, 3, 4), half: 76, top: -152, glass: metal.base,
  behind: solid(box(50, -164, -148, 1), metal, 50) + solid(box(38, -178, -160, 1), metal, 38) + rect(-38, -170, 76, 2.5, metal.shade) + solid(box(46, -232, -176, 2), cap, 46)
    + shape(cut(-46, -231, -36, -245, 36, -245, 46, -231), cap.lit) + shape(cut(-33, -234, -27, -242, 27, -242, 33, -234), lid),
  front: rect(-76, -152, 152, 5, metal.lit) + rect(52, -152, 24, 152, metal.shade, 0.35) + line("M12 -80H76", metal.shade, 3) + line("M12 -77.500H76", metal.lit, 1.5)
    + shape(cut(-76, -112, -4, -112, 16, -79, -4, -46, -76, -46), metal.shade) + shape(cut(-76, -108, -6, -108, 11, -79, -6, -50, -76, -50), glass) + shape(cut(-76, -108, -30, -108, -62, -50, -76, -50), "#ffffff", 0.16)
    + rect(22, -66, 44, 5, mix(metal.shade, INK, 0.4)) + print(-24, [34], mix(metal.shade, INK, 0.4), 4),
  shine: "M-62 -140V-120",
});

// Rasasi Hawas: a flat cushion of glass with bowed sides, under a neck wound with a braided snake.
interface HawasLook { top: string; bottom?: string; cap: Material; ink: string; clear?: boolean }
export function hawas({ top, bottom = top, cap, ink, clear = false }: HawasLook): Portrait {
  const outline = (inset: number, foot: number) => mirrored([[58 - inset, -196 + inset, 18 - inset / 2], [70 - inset, -130, 70], [69 - inset, -60, 60], [55 - inset, foot, 20]]);
  const coil = (y: number, half: number) => solid(box(half, y, y + 9, 4.5), cap, half) + steps(9).map((i) => line(`M${n(-half + 5 + i * (half / 4.6))} ${y + 8}l4 -7`, cap.shade, 1.6, 0.8)).join("");
  return {
    body: outline(0, 0), half: 67, top: -196, glass: clear ? "#f1f5f8" : mix(top, "#ffffff", 0.12), opacity: clear ? 0.95 : 1,
    behind: solid(mirrored([[28, -238, 1], [21, -192, 1]]), cap, 25) + coil(-262, 28) + coil(-253, 32) + coil(-244, 31) + line("M-18 -234C-4 -224 14 -238 16 -229S2 -222 6 -216", cap.lit, 4) + line("M-18 -233C-4 -223 14 -237 16 -228", cap.shade, 1.5),
    front: clipped(clear ? outline(8, -20) : outline(4, -5), fade(72, -196, clear ? -20 : 0, top, bottom)) + line(outline(clear ? 8 : 6, clear ? -20 : -8), "#ffffff", 1.6, clear ? 0.7 : 0.22)
      + script(-132, 28, ink) + print(-112, [27], ink, 6) + print(-99, [9], ink, 2.5) + print(-84, [18], ink, 4) + print(-30, [14], ink, 4),
    shine: "M-55 -160Q-61 -130 -60 -104",
  };
}

// Rasasi La Yuqawam: a tall straight block, a broad leather cap and a maple leaf climbing one corner.
export const yuqawam = (glass: string, leather: Material, leaf: string, ink = "#f1e6d4"): Portrait => ({
  body: box(56, -180, 0, 5, 4), half: 56, top: -180, glass,
  behind: solid(box(25, -202, -176, 1), STEEL, 25) + solid(box(39, -262, -198, 3, 3), leather, 39),
  front: rect(-56, -180, 112, 4, "#ffffff", 0.18) + rect(42, -180, 14, 180, INK, 0.3) + print(-143, [40, 20], ink, 6, 6)
    + place(shape("M0 0L-5 -20L-27 -14L-22 -25L-46 -42L-37 -47L-42 -64L-25 -58L-20 -67L-11 -49L-8 -92L4 -80L12 -106L22 -82L34 -90L29 -48L42 -62L46 -52L62 -54L55 -38L62 -31L36 -17L40 -8L10 -17L6 0Z", leaf)
      + line("M2 0L12 -92M5 -22L48 -44M4 -22L-30 -48", mix(leaf, INK, 0.45), 2), 8, -8, 8),
  shine: "M-46 -164V-126",
});

export const gulfA: Drawings = {
  "armaf-club-de-nuit-intense-man-edt": {
    sure: true,
    draw: () => club({ glass: "#2b2930", cap: BLACK, medal: paint("#3a373f"), ink: "#c9ccd6" }),
  },
  "armaf-club-de-nuit-milestone-edp": {
    sure: true,
    draw: () => club({ glass: "#efd2ae", cap: CORAL_GOLD, medal: CORAL_GOLD, ring: "#f8f3df", ink: "#6e4a2c" }),
  },
  "armaf-club-de-nuit-iconic-edp": {
    sure: true,
    draw: () => club({ glass: "#1f4fc4", cap: STEEL, medal: STEEL, ink: "#aebfe8", decor: rect(-70, -178, 22, 178, "#5b8bf0", 0.6) + sweeps("#c5d3ee") }),
  },
  "armaf-club-de-nuit-sillage-edp": {
    sure: true,
    draw: () => club({ glass: "#edf1f5", cap: STEEL, medal: paint("#eef0f4"), ink: "#39424f", decor: rect(24, -178, 46, 178, "#c9d3de", 0.6) + shatter("#33506b") }),
  },
  "armaf-club-de-nuit-untold-edp": {
    sure: false, note: "The slab, cap and medal were checked on sister bottles; the rainbow finish with gold accents is only described.",
    draw: () => club({ glass: "#f0cfe0", cap: GOLD, medal: GOLD, ink: "#7d4a86",
      decor: ["#fbe0a6", "#f9c0c9", "#e9b3e2", "#c3b1f0", "#a9d3f0", "#bfeadb"].map((color, i) => shape(cut(-70, -178 + i * 40, 70, -238 + i * 40, 70, -196 + i * 40, -70, -136 + i * 40), color)).join("") }),
  },
  "armaf-club-de-nuit-urban-man-elixir-edp": {
    sure: true,
    draw: () => club({ glass: "#dfe3e2", liquid: "#b9beaf", cap: BLACK, medal: BLACK, ink: "#26222c" }),
  },
  "armaf-club-de-nuit-woman-edp": {
    sure: true,
    draw: () => club({ glass: "#fbf3ee", liquid: "#f6dfd0", cap: CHAMPAGNE, medal: CHAMPAGNE, ink: "#b08a4e" }),
  },
  "armaf-tres-nuit-edt": {
    sure: true,
    draw: () => ({
      body: polygon([[-14, -176, 14], [18, -176, 16], [92, -14, 18], [84, 0, 12], [-84, 0, 12], [-92, -14, 18]]), half: 88, top: -176, glass: "#2a2a5c",
      behind: solid(box(16, -206, -170, 1), paint("#dfe4ec"), 16, 2) + place(solid(box(30, -256, -202, 2), STEEL, 30), 2, 0) + rect(-28, -256, 60, 3, "#ffffff"),
      front: shape(cut(-18, -180, 0, -180, -76, 0, -100, 0), "#4a2a24") + shape(cut(0, -180, 6, -180, -70, 0, -76, 0), "#24160f") + shape(cut(20, -176, 96, -8, 80, -8, 8, -168), "#4b4b86", 0.6)
        + place(rect(-38, -11, 76, 22, STEEL.shade) + rect(-39, -12, 76, 21, "#e7e9ee") + rect(-26, -4, 46, 5, "#5d4a48"), -51, -76, -66)
        + line("M-36 -44C-24 -72 -20 -20 -8 -46S6 -30 14 -46S28 -28 40 -48S48 -32 62 -44", "#ffffff", 3.5) + print(-24, [17], "#c9cbe6", 3, 4, 40),
      shine: false,
    }),
  },
  "armaf-ventana-pour-homme-edp": {
    sure: false, note: "Smartphone-like dark slab, steel accents and a huge cap are described; stripe layout and cap shape are guesses.",
    draw: () => ({
      body: box(62, -172, 0, 14), half: 62, top: -172, glass: NICKEL.base,
      behind: solid(box(30, -186, -166, 2), ONYX, 30) + solid(box(46, -250, -182, 8, 3), STEEL, 46) + ribs(46, -236, -196, 12, NICKEL.shade, 0.65) + rect(-46, -238, 92, 2, NICKEL.shade) + rect(-46, -196, 92, 3, NICKEL.shade),
      front: shape(box(60, -170, -2, 12), STEEL.lit) + shape(box(58, -168, -3, 11), NICKEL.shade) + shape(box(53, -162, -10, 8), "#1f1b26")
        + clipped(box(53, -162, -10, 8), steps(11).map((i) => rect(-49 + i * 9, -162, 3.5, 152, i < 5 ? "#6d6b7a" : "#474454")).join("") + shape(cut(-53, -162, -4, -162, -53, -70), "#ffffff", 0.14))
        + rect(-40, -112, 82, 56, "#0f0b14") + rect(-41, -114, 82, 56, NICKEL.base) + rect(-41, -114, 82, 3, "#ffffff") + rect(-41, -61, 82, 3, NICKEL.shade) + print(-101, [31, 20, 12], "#26212e", 7, 5),
      shine: false,
    }),
  },
  "afnan-9pm-edp": {
    sure: true,
    draw: () => nine({ panel: "#17141b", mark: "#f3f4f7", ball: { base: "#8d919c", lit: "#ffffff", shade: "#3f424c" } }),
  },
  "afnan-supremacy-in-oud-edp": {
    sure: false, note: "The flask, ring and crest were checked on sister bottles; the dark glass and gold metal are only described.",
    draw: () => supremacy({ glass: "#2d2226", metal: GOLD, crest: GOLD, ink: "#e9bd5c" }),
  },
  "afnan-supremacy-incense-edp": {
    sure: false, note: "The flask, ring and crest were checked on sister bottles. Sellers disagree on the color: some say blue, some say matte black.",
    draw: () => supremacy({ glass: "#1c2f66", metal: STEEL, crest: STEEL, ink: "#ccd6ee" }),
  },
  "afnan-supremacy-not-only-intense-edp": {
    sure: true,
    draw: () => supremacy({ glass: "#9b9591", metal: STEEL, crest: paint("#b9b5b1"), ink: "#f3f1ee", decor: fade(67, -166, 0, "#a9a39e", "#7f7a78") }),
  },
  "rasasi-hawas-for-him-edp": {
    sure: true,
    draw: () => hawas({ top: "#7189c4", bottom: "#6379b8", cap: paint("#5c5d63"), ink: "#ffffff", clear: true }),
  },
  "rasasi-la-yuqawam-edp": {
    sure: false, note: "Drawn on the Tobacco Blaze bottle, which was checked; the gold leaf and wood-brown cap are only described.",
    draw: () => yuqawam("#4a3020", paint("#8a5a36"), "#dba53a"),
  },
  "al-haramain-amber-oud-gold-edition-edp": {
    sure: true,
    draw: () => amberOud({ plate: { base: "#dca552", lit: "#ffe0a0", shade: "#96652a" }, side: "#f3e6c4", ink: "#a06d2c" }),
  },
  "al-haramain-laventure-edp": {
    sure: true, note: "Compared with the tall 200 ml size; drawn as the square 100 ml one, which shares every detail.",
    draw: () => laventure(STEEL, BLACK, "#3a3440"),
  },
  "al-haramain-amber-oud-rouge-edp": {
    sure: false, note: "The block was checked on sister bottles; the red plate with gold is only described.",
    draw: () => amberOud({ plate: { base: "#a51c30", lit: "#e0697a", shade: "#5c0a18" }, side: "#f1ddb0", ink: "#f3cf7a", cap: GOLD }),
  },
  "al-haramain-detour-noir-edp": {
    sure: true,
    draw: () => {
      const flask = "M-34 -224Q-30 -190 -40 -160C-58 -124 -92 -92 -92 -44Q-92 0 -62 0H62Q92 0 92 -44C92 -92 58 -124 40 -160Q30 -190 34 -224Z";
      return {
        body: flask, half: 90, top: -224, glass: "#f3efc9", opacity: 0.97, shine: "M-72 -72Q-70 -84 -62 -96",
        // The collar runs down one side and wraps the neck like a cloak.
        front: shape("M-92 -30Q0 -4 92 -30V0H-92Z", "#ffffff", 0.5) + shape("M-60 -230H60V-150L96 -66C52 -74 -14 -96 -60 -140Z", STEEL.base) + shape("M-60 -230H-14C-20 -190 -22 -160 -34 -121L-70 -140Z", STEEL.lit, 0.9)
          + shape("M10 -230H50V-160L100 -62C72 -66 52 -74 38 -84C40 -130 20 -170 10 -230Z", ONYX.base) + shape("M-40 -204C-14 -192 14 -176 26 -150C10 -166 -20 -176 -40 -178Z", ONYX.base)
          + line("M-50 -132C-14 -96 52 -74 92 -67", STEEL.shade, 2.5) + print(-58, [28, 36], INK, 6, 5) + line("M4 -36q10 -12 14 0t14 -2t14 0", INK, 2.5),
        over: shape(oval(0, -224, 34, 7), STEEL.lit) + shape(oval(0, -223, 27, 4.5), ONYX.base),
      };
    },
  },
};
