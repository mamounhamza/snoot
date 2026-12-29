import { BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, polygon, print, rect, ribs, shape, solid, STEEL, WOOD } from "./kit";

type Point = readonly [x: number, y: number];

/** A flat facet with sharp corners. */
const facet = (points: readonly Point[], fill: string, opacity = 1) =>
  shape(`M${points.map(([x, y]) => `${x} ${y}`).join("L")}Z`, fill, opacity);

/** A plate with a dark edge and a bright inner rim. */
const plate = (half: number, top: number, bottom: number, { base, lit, shade }: Material, radius = 3) =>
  shape(box(half, top, bottom, radius), shade) + shape(box(half - 2, top + 2, bottom - 2, radius), lit)
  + shape(box(half - 4, top + 4, bottom - 4, radius), base);

/** The clear slab of glass under the juice, with the light it catches. */
const foot = (half: number, height: number, tint: string) =>
  rect(-half, -height, 2 * half, 3, "#ffffff", 0.75) + facet([[-half, 0], [-half + 16, -height + 3], [-half + 34, -height + 3], [-half + 22, 0]], "#ffffff", 0.55)
  + facet([[half, 0], [half, -height + 3], [half - 26, -height + 3]], tint, 0.4);

/** A row of small studs. */
const studs = (y: number, half: number, count: number, r: number, color: string) =>
  Array.from({ length: count }, (_, i) => shape(circle(-half + (2 * half * i) / (count - 1), y, r), color)).join("");

/** An eight-pointed star made of two squares, a common pattern in Gulf ornament. */
const star = (x: number, y: number, r: number, fill: string) => {
  const s = Math.round(r * 7.1) / 10;
  return facet([[x, y - r], [x + r, y], [x, y + r], [x - r, y]], fill) + rect(x - s, y - s, 2 * s, 2 * s, fill);
};

/** Flowing strokes that suggest script without spelling anything. */
const flourish = (y: number, color: string, half: number, width = 3) =>
  line(`M${-half} ${y}q${half * 0.25} 13 ${half * 0.5} 0t${half * 0.5} -2t${half * 0.5} 2t${half * 0.5} -4`, color, width);

/** One tick of the ring around the gold medallion. */
function tick(index: number): string {
  const angle = (index * Math.PI) / 8;
  return shape(circle(Math.cos(angle) * 35.5, -98 + Math.sin(angle) * 35.5, 2.2), "#8f5a12");
}

interface EmirLook { glass: string; juice: string; cap: Material; label: string; ink: string }

/** The Emir line: a heavy flat slab, a thick clear foot and a tall square cap with a metal ring. */
const emir = ({ glass, juice, cap, label, ink }: EmirLook) => ({
  body: mirrored([[62, -172, 9], [62, 0, 6]]), half: 62, top: -172,
  inner: mirrored([[53, -162, 6], [53, -24, 5]]), glass, liquid: juice, fill: -148,
  behind: solid(box(17, -186, -168, 1), STEEL, 17) + solid(box(29, -246, -190, 3, 1), cap, 29)
    + facet([[-27, -244], [27, -244], [22, -238], [-22, -238]], cap.lit, 0.7) + solid(box(30, -194, -184, 1), STEEL, 30),
  front: rect(-62, -172, 9, 152, "#ffffff", 0.45) + rect(53, -172, 9, 152, mix(glass, INK, 0.35), 0.45) + rect(-53, -164, 106, 2, mix(glass, INK, 0.35), 0.4)
    + foot(62, 20, mix(glass, INK, 0.3)) + rect(-37, -122, 74, 76, mix(label, INK, 0.45)) + rect(-35.5, -120.5, 71, 73, label)
    + line("M-30 -115H30V-53H-30Z", ink, 1.5) + print(-102, [18], ink, 6) + print(-86, [22, 14], ink, 3, 5) + rect(-7, -64, 14, 3, ink),
});

export const gulfB: Drawings = {
  "swiss-arabian-shaghaf-oud-edp": {
    sure: false, note: "The gold bottle is confirmed; the pattern and cap shape are from memory.",
    draw: () => {
      const spots: Point[] = [[-44, -140], [0, -140], [44, -140], [-44, -20], [0, -20], [44, -20], [-66, -110], [66, -110], [-66, -50], [66, -50]];
      return {
        body: mirrored([[60, -164, 14], [74, -146, 10], [74, 0, 8]]), half: 74, top: -164, glass: "#d9a030",
        behind: solid(box(22, -178, -160, 2), GOLD, 22) + solid(mirrored([[26, -240, 8], [36, -226, 5], [36, -176, 3]]), GOLD, 36)
          + rect(-36, -188, 72, 4, GOLD.shade) + rect(-36, -222, 72, 2.5, GOLD.shade) + shape(circle(0, -245, 7), GOLD.base) + shape(circle(-2, -247, 2.5), GOLD.lit),
        front: spots.map(([x, y]) => star(x, y, 17, "#a96f18") + star(x, y, 12, "#f0c257") + star(x, y, 5, "#a96f18")).join("")
          + shape(circle(0, -80, 45), "#8f5a12") + shape(circle(0, -80, 41), "#ffe5a0") + shape(circle(0, -80, 37), "#2b1a1a")
          + star(0, -92, 13, "#dba53a") + star(0, -92, 6, "#2b1a1a") + print(-70, [22, 13], "#ffe5a0", 5, 5),
        shine: "M-64 -134V-92",
      };
    },
  },
  "ajmal-amber-wood-edp": {
    sure: false, note: "Amber glass with gold detail is confirmed; the wood cap and proportions are guesses.",
    draw: () => ({
      body: mirrored([[56, -176, 7], [60, 0, 6]]), half: 60, top: -176,
      inner: mirrored([[47, -166, 5], [50, -22, 5]]), glass: "#a24f14", opacity: 0.95, liquid: "#c9681a", fill: -154,
      behind: solid(box(18, -190, -172, 1), GOLD, 18) + solid(box(36, -248, -192, 3), WOOD, 36)
        + line("M-28 -246Q-18 -220 -26 -194M-8 -246Q2 -222 -6 -194M12 -246Q4 -218 14 -194", WOOD.shade, 2) + solid(box(37, -196, -187, 1), GOLD, 37),
      front: foot(60, 18, "#5b2408") + facet([[-60, -176], [-47, -160], [-50, -20], [-60, 0]], "#ffffff", 0.2) + facet([[60, -176], [47, -160], [50, -20], [60, 0]], "#5b2408", 0.5)
        + plate(33, -124, -52, GOLD) + rect(-24, -112, 48, 2, GOLD.shade) + print(-102, [20, 14], "#4a1d08", 6, 6) + star(0, -68, 7, "#4a1d08"),
    }),
  },
  "ajmal-sacrifice-for-her-edp": {
    sure: false, note: "A buyer calls the bottle tablet-shaped; the purple and the cap are guesses.",
    draw: () => ({
      body: box(74, -158, 0, 46, 40), half: 74, top: -158,
      inner: box(60, -144, -20, 36, 28), glass: "#a988d4", opacity: 0.9, liquid: "#9a63cc", fill: -122,
      behind: solid(box(20, -176, -150, 2), GOLD, 20) + solid(box(30, -240, -178, 14, 3), paint("#5c2f86"), 30)
        + facet([[-10, -240], [6, -240], [-2, -186], [-16, -186]], "#c7a2e4", 0.55) + solid(box(31, -188, -176, 2), GOLD, 31) + rect(-31, -183, 62, 2, GOLD.shade),
      front: line(box(66, -150, -8, 40, 34), "#ffffff", 2.5, 0.6) + facet([[-14, -122], [10, -122], [-34, -20], [-58, -20]], "#ffffff", 0.16)
        + shape(box(38, -106, -46, 28), GOLD.shade) + shape(box(36, -104, -48, 26), GOLD.lit) + shape(box(33, -101, -51, 24), "#5c2f86")
        + print(-86, [21, 13], GOLD.lit, 6, 6) + star(0, -62, 5, GOLD.base) + shape(oval(0, -10, 34, 4), "#ffffff", 0.5),
      shine: "M-60 -112V-70",
    }),
  },
  "arabian-oud-kalemat-edp": {
    sure: false, note: "Arabic script on the glass and a semi-transparent cap are reported; colors and proportions are from memory.",
    draw: () => ({
      body: box(58, -170, 0, 7), half: 58, top: -170,
      inner: box(49, -160, -20, 5), glass: "#f6e3b5", opacity: 0.88, liquid: "#d88a22", fill: -148,
      behind: solid(box(17, -186, -166, 1), GOLD, 17) + rect(-12, -206, 24, 22, GOLD.shade) + shape(box(37, -246, -180, 5, 2), "#e9b765", 0.85)
        + facet([[-37, -246], [37, -246], [30, -238], [-30, -238]], "#fff0cd", 0.9) + rect(-30, -234, 7, 48, "#fff0cd", 0.9) + rect(25, -238, 12, 56, "#a35f16", 0.6),
      front: foot(58, 17, "#a35f16") + [-140, -48].map((y) => rect(-49, y, 98, 28, "#8a4a12") + rect(-49, y, 98, 2, GOLD.lit) + rect(-49, y + 26, 98, 2, GOLD.lit)
          + flourish(y + 14, GOLD.lit, 40, 3.5) + studs(y + 6, 30, 4, 2, GOLD.lit)).join("") + plate(41, -104, -56, GOLD) + print(-93, [28, 18], "#4a1d08", 7, 6),
    }),
  },
  "arabian-oud-madawi-edp": {
    sure: false, note: "No description of the regular bottle could be found; the gold and rose look is a guess.",
    draw: () => ({
      body: mirrored([[30, -174, 12], [64, -150, 22], [56, -80, 40], [68, 0, 14]]), half: 66, top: -174,
      inner: mirrored([[24, -163, 8], [53, -143, 18], [46, -80, 34], [56, -18, 10]]), glass: "#f1b3a4", opacity: 0.9, liquid: "#de7466", fill: -140,
      behind: solid(box(18, -188, -170, 2), GOLD, 18) + solid(mirrored([[8, -252, 7], [15, -236, 5], [32, -222, 10], [30, -186, 3]]), GOLD, 31)
        + rect(-31, -196, 62, 3, GOLD.shade) + studs(-208, 22, 5, 3, "#c4483f"),
      front: shape("M-68 0V-34Q-34 -10 0 -34Q34 -10 68 -34V0Z", GOLD.base) + line("M-68 -34Q-34 -10 0 -34Q34 -10 68 -34", GOLD.lit, 3)
        + shape("M-66 -174H66V-150Q30 -118 0 -150Q-30 -118 -66 -150Z", GOLD.base) + line("M-66 -150Q-30 -118 0 -150Q30 -118 66 -150", GOLD.lit, 3)
        + star(0, -92, 27, GOLD.shade) + star(0, -92, 23, GOLD.lit) + star(0, -92, 19, "#8f2f35") + print(-98, [11, 7], GOLD.lit, 5, 5),
      shine: "M-43 -124V-104",
    }),
  },
  "ahmed-al-maghribi-kaaf-edp": {
    sure: false, note: "Clear glass with gold lettering is reported once; the cap and blue tint are guesses.",
    draw: () => ({
      body: mirrored([[60, -160, 24], [70, -120, 16], [70, 0, 14]]), half: 70, top: -160,
      inner: mirrored([[50, -149, 18], [59, -118, 12], [59, -23, 9]]), glass: "#e8f4fb", liquid: "#8fcbe6", fill: -134,
      behind: solid(box(19, -178, -156, 1), GOLD, 19) + solid(box(33, -238, -178, 8, 2), paint("#1f4f8f"), 33) + solid(box(34, -186, -175, 1), GOLD, 34)
        + shape(oval(0, -238, 22, 5), GOLD.base),
      front: foot(70, 19, "#6fa8c9") + line(box(48, -122, -36, 10), GOLD.shade, 3)
        + star(0, -122, 9, GOLD.shade) + star(0, -122, 5, GOLD.lit) + print(-97, [34], GOLD.shade, 12) + print(-75, [26, 16], GOLD.shade, 5, 6) + star(0, -48, 4, GOLD.shade),
    }),
  },
  "arabiyat-prestige-marwa-edp": {
    sure: false, note: "A silver faceted bottle is confirmed; the facet layout and cap are guesses.",
    draw: () => ({
      body: mirrored([[42, -176, 2], [68, -146, 2], [68, -30, 2], [50, 0, 2]]), half: 68, top: -176, glass: "#c3c8d6",
      behind: solid(box(18, -190, -172, 1), STEEL, 18) + solid(mirrored([[22, -248, 2], [34, -236, 2], [34, -188, 2]]), STEEL, 34)
        + facet([[-22, -248], [22, -248], [16, -236], [-16, -236]], "#ffffff") + facet([[-16, -236], [16, -236], [10, -188], [-10, -188]], "#9aa1b6"),
      front: facet([[-42, -176], [42, -176], [30, -146], [-30, -146]], "#ffffff") + facet([[-42, -176], [-30, -146], [-68, -146]], "#e6e9f1") + facet([[42, -176], [30, -146], [68, -146]], "#8d94ab")
        + facet([[-68, -146], [-30, -146], [-44, -88]], "#aab0c3") + facet([[-68, -146], [-44, -88], [-68, -30]], "#f4f6fa") + facet([[-68, -30], [-44, -88], [-30, -30]], "#d7dbe6")
        + facet([[68, -146], [30, -146], [44, -88]], "#d7dbe6") + facet([[68, -146], [44, -88], [68, -30]], "#747b93") + facet([[68, -30], [44, -88], [30, -30]], "#9aa1b6")
        + facet([[-30, -146], [30, -146], [44, -88], [30, -30], [-30, -30], [-44, -88]], "#dfe3ec") + facet([[-30, -30], [30, -30], [50, 0], [-50, 0]], "#9aa1b6")
        + line("M-26 -138H26L38 -88L26 -38H-26L-38 -88Z", "#747b93", 2) + print(-100, [26, 16], "#3b4258", 6, 7),
      shine: false,
    }),
  },
  "fragrance-world-ador-edp": {
    sure: false, note: "Drawn after the amphora it alludes to; its own bottle could not be confirmed.",
    draw: () => ({
      body: mirrored([[9, -190, 4], [13, -160, 14], [44, -112, 40], [62, -48, 38], [32, 0, 16]]), half: 54, top: -190,
      inner: mirrored([[6, -168, 4], [35, -108, 34], [51, -50, 31], [24, -17, 12]]), glass: "#fbe7b4", opacity: 0.88, liquid: "#e9b03f", fill: -128,
      behind: solid(box(8, -226, -186, 1), GOLD, 8) + shape(circle(0, -241, 15), GOLD.base)
        + clipped(circle(0, -241, 15), rect(6, -258, 12, 34, GOLD.shade)) + shape(circle(-5, -246, 4), GOLD.lit),
      front: shape(oval(0, -9, 26, 5), "#ffffff", 0.7) + print(-66, [22, 13], "#7c4a0e", 4, 6),
      over: [-216, -207, -198, -189, -180, -171].map((y, i) => solid(box(11 + i * 1.4, y - 4, y + 4, 4), GOLD, 11 + i * 1.4)).join(""),
      shine: "M-34 -78V-48",
    }),
  },
  "fragrance-world-barakkat-rouge-540-extrait-extrait": {
    sure: false, note: "The bright red bottle is confirmed; the gold plate and cap could not be.",
    draw: () => ({
      body: box(56, -170, 0, 5), half: 56, top: -170,
      inner: box(47, -161, -24, 3), glass: "#c4161f", opacity: 0.96, liquid: "#e02a2c", fill: -161,
      behind: solid(box(18, -186, -166, 1), GOLD, 18) + solid(box(29, -242, -184, 2), GOLD, 29)
        + facet([[-29, -242], [29, -242], [23, -235], [-23, -235]], GOLD.lit) + line("M-23 -234V-190H23V-234", GOLD.shade, 1.5),
      front: foot(56, 22, "#6d0713") + rect(47, -170, 9, 170, "#6d0713", 0.55) + rect(-56, -170, 9, 170, "#ff8a7a", 0.5)
        + plate(33, -112, -62, GOLD, 1) + print(-100, [22], "#6d0713", 6) + print(-86, [16, 20], "#6d0713", 3, 5),
    }),
  },
  "fragrance-world-imperium-edp": {
    sure: false, note: "No description of this bottle could be found; drawn after the jeweled style of the scent it follows.",
    draw: () => ({
      body: box(68, -146, 0, 5), half: 68, top: -146,
      inner: box(57, -135, -23, 4), glass: "#eef7f4", liquid: "#bfdcc0", fill: -120,
      behind: solid(box(24, -162, -142, 1), GOLD, 24) + solid(box(40, -226, -160, 4), GOLD, 40) + rect(-34, -214, 68, 40, GOLD.shade)
        + [-24, -8, 8, 24].map((x) => [-204, -184].map((y) => facet([[x, y - 8], [x + 7, y], [x, y + 8], [x - 7, y]], "#ffffff") + facet([[x, y - 8], [x + 7, y], [x, y + 8]], CRYSTAL.shade)).join("")).join("")
        + solid(box(28, -236, -224, 3), GOLD, 28),
      front: foot(68, 20, "#8fb8a8") + plate(42, -114, -42, GOLD) + shape(box(34, -106, -50, 2), "#17385c") + print(-92, [24, 15], GOLD.lit, 6, 7)
        + star(0, -62, 6, GOLD.base) + studs(-110, 36, 7, 2, "#ffffff") + studs(-46, 36, 7, 2, "#ffffff"),
    }),
  },
  "fragrance-world-mark-and-victor-eau-de-spice-extreme-edp": {
    sure: false, note: "Drawn as the grenade it imitates; its own bottle could not be confirmed.",
    draw: () => {
      const body = mirrored([[32, -174, 12], [64, -138, 24], [66, -56, 30], [38, 0, 10]]);
      const row = (y: number, half: number) => [-1.5, -0.5, 0.5, 1.5].map((i) => {
        const x = i * half * 0.5, w = half * 0.21;
        return shape(polygon([[x - w, y, 4], [x + w, y, 4], [x + w, y + 25, 4], [x - w, y + 25, 4]]), "#7a3a1c")
          + facet([[x - w + 3, y + 21], [x - w + 3, y + 3], [x + w - 3, y + 3], [x + w - 7, y + 7], [x - w + 7, y + 7]], "#b8683a");
      }).join("");
      return {
        body, half: 64, top: -174, glass: "#3a1a14", opacity: 0.98,
        behind: solid(box(24, -194, -168, 2), BLACK, 24) + ribs(24, -192, -170, 8, "#5d5566")
          + solid(mirrored([[18, -240, 4], [30, -230, 4], [30, -192, 2]]), BLACK, 30) + rect(-30, -204, 60, 3, "#5d5566"),
        front: row(-150, 52) + row(-120, 61) + row(-60, 60) + row(-30, 48) + rect(-68, -92, 136, 29, "#150b0d") + rect(-68, -92, 136, 2, "#b8683a")
          + rect(-68, -65, 136, 2, "#b8683a") + print(-85, [36, 22], "#f0d9b8", 6, 5),
        over: line("M24 -222H42", STEEL.shade, 5) + line(circle(57, -212, 15), STEEL.shade, 6) + line(circle(56, -213, 15), STEEL.base, 3.5)
          + line("M-22 -232H-40Q-54 -230 -58 -206L-66 -160", "#5d5566", 7) + line("M-22 -233H-40Q-55 -231 -59 -206", "#a39cab", 2),
        shine: false,
      };
    },
  },
  "fragrance-world-orchid-nera-edp": {
    sure: false, note: "Drawn after the fluted black bottle it imitates; its own bottle could not be confirmed.",
    draw: () => ({
      body: mirrored([[24, -184, 5], [46, -166, 12], [60, -138, 14], [52, 0, 5]]), half: 58, top: -184, glass: "#1c1520",
      behind: solid(box(19, -200, -180, 1), GOLD, 19) + ribs(19, -199, -184, 7, GOLD.shade)
        + solid(mirrored([[24, -248, 5], [30, -238, 4], [27, -198, 2]]), BLACK, 29) + ribs(27, -240, -200, 8, "#6a6172"),
      front: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => facet([[i * 6, -184], [i * 6 + 2, -184], [i * 9.4 + 3, 0], [i * 9.4, 0]], i < 1 ? "#6a6172" : "#443b4c")).join("")
        + plate(30, -112, -58, GOLD, 2) + print(-98, [18, 12], "#1c1520", 6, 6) + rect(-60, -8, 120, 3, "#6a6172"),
      shine: "M-45 -128V-88",
    }),
  },
  "paris-corner-emir-camp-fire-edp": {
    sure: false, note: "A minimalist bottle with a metal cap is reported; colors and label are guesses.",
    draw: () => emir({ glass: "#fdf0e2", juice: "#d9803a", cap: STEEL, label: "#fbf5ea", ink: "#3b2620" }),
  },
  "paris-corner-emir-cedrat-essence-edp": {
    sure: false, note: "No description of this bottle could be found; colors are taken from the scent.",
    draw: () => {
      const bottle = emir({ glass: "#f2d64b", juice: "#f5c92c", cap: GOLD, label: "#1f4a3a", ink: "#f3d98a" });
      // This one is the smaller 75 ml size, so it is drawn squatter.
      return { ...bottle, body: box(66, -158, 0, 12), half: 66, top: -158, inner: box(56, -148, -24, 8), fill: -132,
        behind: solid(box(18, -174, -154, 1), GOLD, 18) + solid(box(33, -230, -176, 10, 2), GOLD, 33) + solid(box(34, -182, -172, 1), BLACK, 34) };
    },
  },
  "paris-corner-emir-rich-santal-edp": {
    sure: false, note: "No description of this bottle could be found; the wood cap is a guess.",
    draw: () => {
      const bottle = emir({ glass: "#f7efe4", juice: "#e6c79c", cap: WOOD, label: "#6b3b1c", ink: "#f6e3c4" });
      return { ...bottle, behind: bottle.behind + line("M-20 -236Q-12 -214 -18 -196M-2 -236Q6 -216 0 -196", WOOD.shade, 2) };
    },
  },
  "paris-corner-emir-vibrant-vetiver-delight-edp": {
    sure: false, note: "No description of this bottle could be found; the green is taken from the scent.",
    draw: () => emir({ glass: "#6fae6a", juice: "#8cc56e", cap: BLACK, label: "#f7f3df", ink: "#24523a" }),
  },
  "maison-alhambra-toro-pour-homme-edp": {
    sure: false, note: "Metal shoulders are reported; the orange foot and cap follow the bottle it imitates.",
    draw: () => ({
      body: mirrored([[62, -178, 5], [66, 0, 5]]), half: 65, top: -178,
      inner: mirrored([[51, -166, 3], [54, -24, 3]]), glass: "#fbeee0", liquid: "#f0a65c", fill: -148,
      behind: solid(box(21, -196, -174, 1), STEEL, 21) + solid(box(34, -244, -192, 3), paint("#8d929d"), 34) + rect(-34, -204, 68, 3, "#3d414b")
        + facet([[-34, -244], [34, -244], [27, -237], [-27, -237]], "#e6e9f1"),
      front: rect(-68, -26, 136, 26, "#e2621b") + rect(-68, -28, 136, 3, "#ffc58a") + facet([[-68, 0], [-46, -25], [-22, -25], [-40, 0]], "#ff9a4d")
        + facet([[-66, -178], [66, -178], [66, -148], [50, -148], [32, -164], [-32, -164], [-50, -148], [-66, -148]], "#a9aebb") + facet([[34, -178], [66, -178], [66, -148], [50, -148], [32, -164]], "#6d7280")
        + line("M-66 -147H-50L-32 -163H32L50 -147H66", "#4d525e", 2.5) + rect(-66, -177, 100, 2.5, "#ffffff", 0.8) + print(-104, [32, 20, 14], "#5a2c12", 6, 7),
      shine: "M-46 -138V-86",
    }),
  },
  "maison-alhambra-versencia-crystal-edp": {
    sure: false, note: "A crystal-like design is reported; the pink glass and gem cap follow the bottle it imitates.",
    draw: () => ({
      body: mirrored([[58, -146, 18], [74, -110, 16], [74, -28, 18], [56, 0, 10]]), half: 74, top: -146,
      inner: mirrored([[48, -134, 14], [61, -106, 12], [61, -36, 13], [46, -20, 8]]), glass: "#f9bfd0", opacity: 0.88, liquid: "#f191ae", fill: -122,
      behind: solid(box(25, -162, -140, 2), STEEL, 25) + shape(mirrored([[34, -246, 3], [54, -218, 3], [50, -180, 3], [28, -158, 3]]), "#dfe9f2")
        + facet([[-34, -246], [34, -246], [22, -220], [-22, -220]], "#ffffff") + facet([[-34, -246], [-22, -220], [-54, -218]], "#c4d6e6") + facet([[34, -246], [22, -220], [54, -218]], "#94abc1")
        + facet([[-54, -218], [-22, -220], [-26, -184], [-50, -180]], "#f4f9fd") + facet([[54, -218], [22, -220], [26, -184], [50, -180]], "#a9bccd")
        + facet([[-22, -220], [22, -220], [26, -184], [-26, -184]], "#cfdeeb") + facet([[-26, -184], [26, -184], [0, -158]], "#f4f9fd") + facet([[-50, -180], [-26, -184], [0, -158], [-28, -158]], "#b4c8da") + facet([[50, -180], [26, -184], [0, -158], [28, -158]], "#8299b1"),
      front: facet([[-74, -120], [-54, -108], [-54, -36], [-74, -28]], "#ffffff", 0.45) + facet([[74, -120], [54, -108], [54, -36], [74, -28]], "#c04f77", 0.4)
        + facet([[-54, -36], [54, -36], [40, 0], [-40, 0]], "#ffffff", 0.3) + shape(circle(0, -88, 21), STEEL.shade) + shape(circle(0, -88, 18), "#ffffff")
        + shape(circle(0, -88, 14), STEEL.base) + star(0, -88, 8, "#ffffff") + print(-56, [30, 18], "#8c2c50", 5, 5),
      shine: "M-46 -104V-64",
    }),
  },
  "maison-alhambra-versencia-oro-edp": {
    sure: false, note: "The gold color and medallion follow the name and the bottle it imitates; neither could be confirmed.",
    draw: () => ({
      body: mirrored([[60, -176, 16], [72, -150, 12], [72, 0, 11]]), half: 72, top: -176,
      inner: mirrored([[50, -165, 10], [61, -145, 8], [61, -19, 7]]), glass: "#e3ac38", opacity: 0.96, liquid: "#f0c04c", fill: -156,
      behind: solid(box(20, -190, -170, 1), GOLD, 20) + solid(box(33, -242, -188, 6, 2), GOLD, 33) + rect(-33, -198, 66, 3, GOLD.shade)
        + shape(circle(0, -219, 13), GOLD.shade) + shape(circle(0, -219, 10), GOLD.lit) + star(0, -219, 5, GOLD.shade),
      front: foot(72, 16, "#8f5a12") + shape(circle(0, -98, 43), "#8f5a12") + shape(circle(0, -98, 39), "#ffe5a0") + shape(circle(0, -98, 32), "#c98a1d")
        + Array.from({ length: 16 }, (_, i) => tick(i)).join("") + shape(polygon([[-16, -117, 4], [16, -117, 4], [15, -94, 8], [0, -76, 4], [-15, -94, 8]]), "#ffe5a0")
        + shape(polygon([[-10, -111, 3], [10, -111, 3], [9, -95, 6], [0, -84, 3], [-9, -95, 6]]), "#8f5a12") + print(-42, [32, 19], "#6b3d08", 5, 5),
    }),
  },
  "maison-alhambra-victoria-flower-edp": {
    sure: false, note: "Drawn after the faceted grenade it imitates; its own bottle could not be confirmed.",
    draw: () => ({
      body: mirrored([[36, -164, 3], [76, -98, 4], [68, -52, 4], [38, 0, 3]]), half: 76, top: -164, glass: "#f4a9bb",
      behind: solid(box(22, -182, -160, 2), paint("#d98aa0"), 22) + solid(mirrored([[20, -234, 6], [27, -224, 4], [27, -180, 2]]), BLACK, 27) + rect(-27, -192, 54, 3, "#5d5566"),
      front: facet([[-36, -164], [0, -164], [-28, -118]], "#fde3ea") + facet([[36, -164], [0, -164], [28, -118]], "#e788a1") + facet([[0, -164], [28, -118], [-28, -118]], "#f7bccb")
        + facet([[-36, -164], [-28, -118], [-76, -98]], "#f7bccb") + facet([[36, -164], [28, -118], [76, -98]], "#c9607f")
        + facet([[-28, -118], [28, -118], [44, -74], [0, -36], [-44, -74]], "#f5b0c1") + facet([[-76, -98], [-28, -118], [-44, -74]], "#fff0f4") + facet([[76, -98], [28, -118], [44, -74]], "#e788a1")
        + facet([[-76, -98], [-44, -74], [-68, -52]], "#e995ab") + facet([[76, -98], [44, -74], [68, -52]], "#b54c6e") + facet([[-68, -52], [-44, -74], [0, -36], [-38, 0]], "#fbd3dd")
        + facet([[68, -52], [44, -74], [0, -36], [38, 0]], "#d8708d") + facet([[0, -36], [-38, 0], [38, 0]], "#eb96ac"),
      over: line("M23 -210H36", STEEL.shade, 4) + line(circle(48, -203, 12), STEEL.shade, 5) + line(circle(47.5, -203.5, 12), STEEL.lit, 2.5)
        + shape(circle(1, -88, 23), "#7d2744") + shape(circle(0, -90, 22), "#211a26") + line(circle(0, -90, 17), "#f7bccb", 2) + print(-95, [10, 6], "#fde3ea", 4, 5),
      shine: false,
    }),
  },
  "maison-alhambra-yeah-edp": {
    sure: false, note: "Reviewers say it copies the bottle of the scent it follows; the exact color and cap could not be confirmed.",
    draw: () => ({
      body: box(56, -180, 0, 5), half: 56, top: -180,
      inner: box(47, -170, -21, 3), glass: "#16294f", opacity: 0.97, liquid: "#24508f", fill: -170,
      behind: solid(box(21, -194, -176, 1), STEEL, 21) + solid(box(33, -248, -192, 2), paint("#1a2036"), 33) + solid(box(33, -201, -191, 1), STEEL, 33),
      front: facet([[-56, -180], [56, -180], [0, -100]], "#3f78bf") + facet([[-56, -180], [-20, -180], [0, -100]], "#6fa3dc") + facet([[-47, -170], [0, -98], [0, -21], [-47, -21]], "#3f78bf", 0.35) + facet([[-56, -18], [56, -18], [56, 0], [-56, 0]], "#0c1834", 0.7)
        + line("M-60 -186L0 -100L60 -186", STEEL.shade, 9) + line("M-60 -188L0 -102L60 -188", STEEL.base, 6) + line("M-60 -189L0 -104", "#ffffff", 2)
        + foot(56, 18, "#3f78bf") + print(-72, [26, 16], "#dfe6f2", 6, 6),
      shine: "M-43 -142V-92",
    }),
  },
};
