import {
  BLACK, box, circle, clipped, CRYSTAL, type Corner, type Drawings, GOLD, IVORY, line, type Material, mirrored, n, oval, paint, polygon, type Portrait,
  print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";

const BRONZE = paint("#9a6236");
const steps = (count: number) => Array.from({ length: count }, (_, i) => i);
const diamond = (x: number, y: number, rx: number, ry = rx) => polygon([[x, y - ry, 0], [x + rx, y, 0], [x, y + ry, 0], [x - rx, y, 0]]);
const triangle = (a: readonly [number, number], b: readonly [number, number], c: readonly [number, number]) => polygon([[...a, 0], [...b, 0], [...c, 0]]);

/** A cut gem: lit on the upper left, dark on the lower right. */
const gem = (x: number, y: number, rx: number, ry: number, { base, lit, shade }: Material) =>
  shape(diamond(x, y, rx, ry), base) + shape(triangle([x, y - ry], [x, y], [x - rx, y]), lit) + shape(triangle([x + rx, y], [x, y + ry], [x, y]), shade);

/** An eight-pointed star, the plain geometric kind used in tilework. */
const star = (x: number, y: number, r: number) =>
  polygon(steps(16).map((i): Corner => {
    const reach = i % 2 ? r * 0.72 : r;
    return [x + Math.sin((i * Math.PI) / 8) * reach, y - Math.cos((i * Math.PI) / 8) * reach, 0];
  }));

/** Crossing diagonal lines over an area, for engraved lattices. */
const lattice = (half: number, top: number, bottom: number, step: number, color: string, width = 2, opacity = 1) => {
  const tall = bottom - top;
  const lines = steps(Math.ceil((2 * half + tall) / step) + 1).map((i) => {
    const x = -half - tall + i * step;
    return `M${n(x)} ${n(bottom)}L${n(x + tall)} ${n(top)}M${n(x)} ${n(top)}L${n(x + tall)} ${n(bottom)}`;
  }).join("");
  return clipped(box(half, top, bottom, 0), line(lines, color, width, opacity));
};

/** A thin metal frame that catches the light on its top and left edges. */
const frame = (half: number, top: number, bottom: number, metal: Material, width = 4) =>
  line(`M${-half} ${top}H${half}V${bottom}H${-half}Z`, metal.shade, width) + line(`M${-half} ${bottom}V${top}H${half}`, metal.lit, width / 2);

/** A pointed arch, as on a doorway. */
const arch = (x: number, half: number, top: number, bottom: number) =>
  `M${n(x - half)} ${bottom}V${n(top + half * 1.1)}Q${n(x - half)} ${n(top + half * 0.5)} ${n(x)} ${top}Q${n(x + half)} ${n(top + half * 0.5)} ${n(x + half)} ${n(top + half * 1.1)}V${bottom}Z`;

/** A clear block on a gold neck, with a square cap set with rows of stones. */
function anaAbiyedh(cap: Material, stone: Material, liquid: string): Portrait {
  return {
    body: box(66, -156, 0, 7), half: 66, top: -156, inner: box(56, -147, -20, 4), glass: "#f3f7fa", opacity: 0.85, liquid, fill: -134,
    behind: solid(box(20, -174, -152, 1), GOLD, 20) + rect(-20, -164, 40, 2, GOLD.shade) + solid(box(38, -244, -172, 4, 2), cap, 38)
      + steps(4).map((row) => steps(5).map((i) => gem(-28 + i * 14, -233 + row * 15, 5.5, 6, stone)).join("")).join(""),
    front: shape(box(35, -112, -52, 2), GOLD.shade) + shape(box(33, -110, -54, 1), GOLD.base) + shape(polygon([[-33, -110, 0], [-8, -110, 0], [-33, -78, 0]]), GOLD.lit)
      + frame(28, -105, -59, GOLD, 2) + print(-94, [19, 12, 16], GOLD.shade, 5, 5) + rect(-56, -14, 112, 3, "#ffffff", 0.7),
  };
}

/** A round, flat flask with an embossed rim and a raised shield in the middle. */
export function fakharRound(glass: string, metal: Material, cap: Material, ring: string): Portrait {
  const flask = `M-27 -158Q-24 -164 -18 -164H18Q24 -164 27 -158A82 82 0 0 1 46 -8Q38 0 28 0H-28Q-38 0 -46 -8A82 82 0 0 1 -27 -158Z`;
  return {
    body: flask, half: 82, top: -164, glass,
    behind: solid(box(19, -180, -160, 1), metal, 19) + solid(box(32, -240, -177, 5, 2), cap, 32) + solid(box(32, -188, -177, 1), metal, 32) + solid(box(32, -240, -232, 4, 0), metal, 32),
    front: line(circle(0, -80, 70), metal.shade, 4) + line(circle(0, -80, 70), metal.lit, 1.5)
      + steps(28).map((i) => shape(circle(Math.sin((i * Math.PI) / 14) * 61, -80 - Math.cos((i * Math.PI) / 14) * 61, 2.6), i > 3 && i < 16 ? metal.shade : metal.base)).join("")
      + shape(circle(0, -80, 51), ring) + line(circle(0, -80, 51), metal.base, 2.5)
      + shape(polygon([[-27, -112, 3], [0, -120, 2], [27, -112, 3], [25, -74, 14], [0, -46, 3], [-25, -74, 14]]), metal.shade)
      + shape(polygon([[-22, -108, 2], [0, -114, 2], [22, -108, 2], [20, -75, 12], [0, -53, 3], [-20, -75, 12]]), metal.base)
      + shape(polygon([[-22, -108, 2], [0, -114, 0], [0, -53, 0], [-20, -75, 12]]), metal.lit) + print(-95, [13, 9], metal.shade, 5, 6),
    shine: "M-73 -98Q-68 -122 -50 -138",
  };
}

export const lattafa: Drawings = {
  // A heavy cut-crystal tumbler with a gold band and a faceted lid.
  "lattafa-khamrah-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[78, -138, 10], [82, -124, 8], [76, 0, 10]]), half: 82, top: -138,
      inner: mirrored([[69, -128, 7], [71, -118, 6], [66, -22, 8]]), glass: "#f1e6d8", opacity: 0.88, liquid: "#b8601f", fill: -118,
      behind: solid(box(34, -156, -134, 2), GOLD, 34) + solid(box(52, -166, -150, 2), GOLD, 52)
        + shape(mirrored([[38, -232, 3], [54, -212, 2], [52, -164, 2]]), "#b5652a") + shape(polygon([[-38, -232, 0], [-26, -212, 0], [-54, -212, 0]]), "#ffdcae") + shape(polygon([[38, -232, 0], [26, -212, 0], [54, -212, 0]]), "#74391b")
        + shape(polygon([[-38, -232, 0], [38, -232, 0], [26, -212, 0], [-26, -212, 0]]), "#f0bd80")
        + steps(4).map((i) => gem(-39 + i * 26, -188, 13, 23, paint(i > 2 ? "#a85a24" : "#d08a45"))).join(""),
      front: steps(7).map((i) => gem(-72 + i * 24, -28, 12, 22, paint("#cf7a30"))).join("")
        + steps(6).map((i) => shape(triangle([-72 + i * 24, -50], [-48 + i * 24, -50], [-60 + i * 24, -31]), "#f6cf9d", 0.75)).join("")
        + rect(-84, -54, 168, 4, "#ffe9c9") + rect(-84, -8, 168, 8, "#ffffff", 0.55)
        + shape(box(40, -108, -66, 2), GOLD.shade) + shape(box(38, -106, -68, 1), GOLD.base) + rect(-38, -106, 76, 4, GOLD.lit) + print(-94, [25, 15], GOLD.shade, 6, 6),
    }),
  },
  // Matte black slab, gold trim, and a cap nearly as wide as the bottle.
  "lattafa-asad-edp": {
    sure: false, note: "Matte black with gold print and an oversized black cap is described; the exact outline and trim are a guess.",
    draw: () => ({
      body: box(62, -164, 0, 9), half: 62, top: -164, glass: "#29222b",
      behind: solid(box(44, -176, -160, 1), GOLD, 44) + solid(box(50, -244, -174, 6, 2), BLACK, 50) + rect(-50, -184, 100, 4, GOLD.base) + rect(-50, -184, 34, 4, GOLD.lit),
      front: shape(polygon([[-62, -164, 0], [-50, -152, 0], [-50, -12, 0], [-62, 0, 0]]), "#5b515f") + shape(polygon([[62, -164, 0], [50, -152, 0], [50, -12, 0], [62, 0, 0]]), "#120d15")
        + rect(-50, -152, 100, 2, "#5b515f") + print(-118, [34, 26, 34], GOLD.base, 9, 7) + rect(-34, -118, 12, 9, GOLD.lit) + rect(-12, -58, 24, 3, GOLD.base) + print(-42, [22, 14], GOLD.shade, 3, 4),
      shine: "M-42 -142V-128",
    }),
  },
  // Milky pink, wider at the shoulder, wrapped in crossed silver bands with a medallion.
  "lattafa-yara-edp": {
    sure: true, note: "Crossed bands and medallion come from a description of the Yara Elixir edition of the same bottle.",
    draw: () => {
      const body = mirrored([[56, -176, 14], [59, -150, 20], [48, 0, 10]]);
      const band = "M-66 -160Q-10 -112 58 -24M66 -160Q10 -112 -58 -24";
      return {
        body, half: 58, top: -176, glass: "#f5b3c8",
        behind: solid(box(36, -190, -170, 2), STEEL, 36) + solid(mirrored([[45, -248, 6], [42, -186, 2]]), paint("#f2a3bd"), 44) + rect(-42, -194, 84, 5, STEEL.base) + rect(-42, -194, 26, 5, "#ffffff"),
        front: line(band, STEEL.shade, 13) + line(band, STEEL.base, 9) + line("M-68 -162Q-12 -114 56 -26M64 -162Q8 -114 -60 -26", "#ffffff", 2.5)
          + shape(circle(0, -101, 26), STEEL.shade) + shape(circle(0, -102, 24), STEEL.base) + shape(circle(0, -102, 18), "#f9c9d8") + line(circle(0, -102, 18), "#ffffff", 2)
          + print(-109, [11, 7], STEEL.shade, 5, 5) + rect(-60, -13, 120, 4, STEEL.base),
        shine: "M-43 -134V-112",
      };
    },
  },
  // Dark amber glass with cut corners and gold corner mounts.
  "lattafa-raghba-edp": {
    sure: false, note: "Angular dark amber glass with gold accents is described; the cap and the plate are a guess.",
    draw: () => ({
      body: polygon([[-46, -168, 2], [46, -168, 2], [66, -146, 2], [66, -20, 2], [50, 0, 2], [-50, 0, 2], [-66, -20, 2], [-66, -146, 2]]), half: 66, top: -168,
      inner: polygon([[-41, -158, 2], [41, -158, 2], [56, -141, 2], [56, -26, 2], [44, -14, 2], [-44, -14, 2], [-56, -26, 2], [-56, -141, 2]]), glass: "#5b2c16", opacity: 0.98, liquid: "#7a3a16", fill: -146,
      behind: solid(box(22, -184, -164, 1), GOLD, 22) + solid(polygon([[-26, -240, 1], [26, -240, 1], [36, -228, 1], [36, -182, 1], [-36, -182, 1], [-36, -228, 1]]), BLACK, 36) + rect(-36, -192, 72, 6, GOLD.base) + rect(-36, -192, 22, 6, GOLD.lit),
      front: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => {
        const y = sy < 0 ? -168 : 0;
        return shape(polygon([[sx * 66, y, 0], [sx * 34, y, 0], [sx * 50, y - sy * 24, 0], [sx * 66, y - sy * 48, 0]]), sx < 0 ? GOLD.base : GOLD.shade);
      }).join("")
        + shape(polygon([[-36, -122, 0], [-26, -132, 0], [26, -132, 0], [36, -122, 0], [36, -56, 0], [26, -46, 0], [-26, -46, 0], [-36, -56, 0]]), GOLD.shade)
        + shape(polygon([[-32, -120, 0], [-24, -128, 0], [24, -128, 0], [32, -120, 0], [32, -58, 0], [24, -50, 0], [-24, -50, 0], [-32, -58, 0]]), "#331709")
        + shape(star(0, -102, 15), GOLD.base) + shape(star(0, -102, 8), "#331709") + print(-78, [22, 14], GOLD.base, 6, 5),
      shine: "M-49 -128V-96",
    }),
  },
  // A black block in a gold engraved frame.
  "lattafa-badee-al-oud-oud-for-glory-edp": {
    sure: false, note: "A heavy black cuboid is described; the gold frame, plate and cap pattern are from memory.",
    draw: () => ({
      body: box(68, -160, 0, 4), half: 68, top: -160, glass: "#251a20",
      behind: solid(box(24, -174, -156, 1), GOLD, 24) + solid(box(42, -240, -172, 3, 1), BLACK, 42) + lattice(42, -226, -186, 14, GOLD.base, 2.5) + rect(-42, -229, 84, 4, GOLD.base) + rect(-42, -187, 84, 5, GOLD.base),
      front: rect(-68, -160, 136, 26, GOLD.base) + rect(-68, -26, 136, 26, GOLD.base) + rect(-68, -160, 40, 26, GOLD.lit) + rect(-68, -26, 40, 26, GOLD.lit)
        + steps(8).map((i) => shape(star(-59.5 + i * 17, -147, 8), "#251a20") + shape(star(-59.5 + i * 17, -13, 8), "#251a20")).join("")
        + rect(-68, -134, 136, 3, GOLD.shade) + rect(-68, -29, 136, 3, GOLD.shade)
        + shape(box(39, -112, -50, 2), GOLD.shade) + shape(box(36, -109, -53, 1), GOLD.base) + rect(-36, -109, 72, 4, GOLD.lit) + print(-94, [25, 17, 21], "#251a20", 7, 5),
      shine: "M-54 -120V-70",
    }),
  },
  // Deep amber juice in heavy glass behind a pierced metal screen.
  "lattafa-al-awsaaf-edp": {
    sure: false, note: "A dark, heavy bottle with an ornate cap and deep amber juice is described; the layout is a guess.",
    draw: () => ({
      body: mirrored([[56, -162, 14], [70, -140, 12], [70, 0, 7]]), half: 70, top: -162,
      inner: mirrored([[48, -152, 10], [60, -135, 9], [60, -20, 5]]), glass: "#6b3418", opacity: 0.96, liquid: "#9b4715", fill: -140,
      behind: solid(box(24, -178, -158, 1), GOLD, 24) + solid(mirrored([[18, -248, 5], [34, -230, 8], [40, -204, 6], [40, -176, 2]]), GOLD, 40) + rect(-40, -190, 80, 3, GOLD.shade)
        + line("M-17 -240V-196M0 -244V-196M17 -240V-196", GOLD.shade, 3) + steps(5).map((i) => shape(circle(-28 + i * 14, -183, 3), GOLD.lit)).join(""),
      front: rect(-70, -58, 140, 58, GOLD.base) + rect(-70, -58, 38, 58, GOLD.lit, 0.7) + lattice(70, -52, -8, 22, GOLD.shade, 3) + rect(-70, -60, 140, 5, GOLD.lit) + rect(-70, -8, 140, 8, GOLD.shade)
        + shape(oval(0, -98, 34, 27), GOLD.shade) + shape(oval(0, -99, 30, 23), GOLD.base) + line(oval(0, -99, 25, 18), GOLD.lit, 2) + print(-108, [16, 11], "#3c1c0c", 6, 5),
    }),
  },
  // A heavy matte black oval with a gold marbled face.
  "lattafa-al-qiam-gold-edp": {
    sure: false, note: "The black oval body with a gold marbled front is described; the cap is a guess.",
    draw: () => {
      const face = oval(0, -89, 53, 74);
      return {
        body: "M-26 -178H26C54 -166 68 -130 68 -92C68 -50 54 -16 32 0H-32C-54 -16 -68 -50 -68 -92C-68 -130 -54 -166 -26 -178Z", half: 68, top: -178, glass: "#241c26",
        behind: solid(box(20, -194, -174, 1), GOLD, 20) + solid(box(33, -250, -191, 8, 2), BLACK, 33) + rect(-33, -202, 66, 6, GOLD.base) + rect(-33, -202, 22, 6, GOLD.lit),
        front: shape(face, "#d9a441") + clipped(face, shape("M-70 -150L-6 -158L-34 -112L-58 -84L-70 -60Z", GOLD.lit) + shape("M72 -118L34 -96L20 -52L38 -10L74 -20Z", "#ad751f")
          + line("M-62 -44L-30 -62L-14 -100L22 -122L38 -160M-30 -62L-4 -40L4 -10M22 -122L46 -104L70 -108M-4 -40L30 -34L54 -52", "#fff3cd", 3) + line("M-66 -96L-44 -108L-34 -140M12 -16L26 -34M-50 -26L-24 -34", "#7a4b10", 2.5))
          + line(face, GOLD.shade, 4) + shape(box(29, -104, -68, 2), "#241c26") + print(-94, [20, 13], GOLD.base, 6, 6),
        shine: false,
      };
    },
  },
  // Clear block, gold plaque, square cap set with stones: white first, then burgundy.
  "lattafa-ana-abiyedh-edp": {
    sure: false, note: "Drawn as the Rouge bottle with a white cap; the white edition's own bottle is not described.",
    draw: () => anaAbiyedh(IVORY, STEEL, "#f3dfb0"),
  },
  "lattafa-ana-abiyedh-rouge-edp": { sure: true, draw: () => anaAbiyedh(paint("#8d1730"), paint("#e8a3ae"), "#e6a35c") },
  // Round flasks with a raised shield: black and silver, then white and rose gold.
  "lattafa-fakhar-black-edp": {
    sure: true, note: "Round black bottle and silver crest are described; the cap proportions are from memory.",
    draw: () => fakharRound("#29232d", STEEL, BLACK, "#17111b"),
  },
  // The older Fakhar: low, broad and black with an oversized patterned cap.
  "lattafa-fakhar-edp": {
    sure: false, note: "Follows a description of the original broad black bottle; the name is also used for newer round editions.",
    draw: () => ({
      body: box(84, -132, 0, 5), half: 84, top: -132, glass: "#231b22",
      behind: solid(box(30, -146, -128, 1), GOLD, 30) + solid(box(58, -228, -143, 3, 1), BLACK, 58)
        + steps(3).map((row) => steps(5).map((i) => ((row + i) % 2 ? shape(diamond(-44 + i * 22, -206 + row * 21, 6), GOLD.base) : rect(-53 + i * 22, -215 + row * 21, 18, 18, GOLD.base)
          + shape(star(-44 + i * 22, -206 + row * 21, 7), "#231b22"))).join("")).join("")
        + rect(-58, -224, 116, 4, GOLD.lit) + rect(-58, -151, 116, 5, GOLD.base),
      front: frame(74, -122, -10, GOLD, 4) + [[-1, -122], [1, -122], [-1, -10], [1, -10]].map(([side, y]) => gem(side * 74, y, 10, 10, GOLD)).join("")
        + line("M-52 -92H52M-52 -38H52", GOLD.shade, 2) + print(-80, [42, 28], GOLD.base, 11, 8) + rect(-42, -80, 20, 11, GOLD.lit),
      shine: "M-64 -106V-76",
    }),
  },
  "lattafa-fakhar-rose-edp": {
    sure: true, note: "Round white and rose gold bottle is described; the cap proportions are from memory.",
    draw: () => fakharRound("#fdf3f0", ROSE_GOLD, paint("#f1c3c0"), "#f6d3cf"),
  },
  // Black and gold under a massive cap.
  "lattafa-mohra-edp": {
    sure: false, note: "Black and gold with a very large cap is described; the shapes are a guess.",
    draw: () => ({
      body: mirrored([[60, -128, 4], [72, -108, 4], [72, -20, 4], [60, 0, 4]]), half: 72, top: -128, glass: "#251c24",
      behind: solid(box(40, -140, -124, 1), GOLD, 40) + solid(mirrored([[48, -248, 4], [66, -224, 4], [66, -156, 4], [54, -137, 3]]), GOLD, 66)
        + shape(polygon([[-48, -248, 0], [48, -248, 0], [34, -224, 0], [-34, -224, 0]]), GOLD.lit) + rect(-66, -224, 132, 3, GOLD.shade) + rect(-66, -159, 132, 3, GOLD.shade)
        + steps(5).map((i) => gem(-52 + i * 26, -190, 11, 26, BLACK)).join(""),
      front: rect(-72, -110, 144, 4, GOLD.base) + rect(-72, -22, 144, 4, GOLD.base) + rect(-72, -110, 44, 4, GOLD.lit)
        + steps(2).map((i) => gem(-52 + i * 104, -64, 11, 30, GOLD)).join("") + print(-84, [31, 21, 27], GOLD.base, 9, 6),
      shine: false,
    }),
  },
  // Thick clear glass tied with a white braid under a heavy gold cap.
  "lattafa-musk-mood-edp": {
    sure: false, note: "Based on a review of its sister Oud Mood: thick glass, white braided ribbon, heavy gold cap.",
    draw: () => ({
      body: mirrored([[62, -160, 20], [66, -20, 16], [62, 0, 8]]), half: 66, top: -160, inner: mirrored([[50, -148, 14], [53, -30, 12]]), glass: "#ffffff", opacity: 0.84, liquid: "#f4dfc0", fill: -136,
      behind: solid(box(22, -180, -156, 1), GOLD, 22) + solid(box(37, -246, -176, 4, 2), GOLD, 37) + rect(-37, -236, 74, 3, GOLD.shade) + rect(-37, -190, 74, 3, GOLD.shade),
      front: rect(-70, -112, 140, 26, "#cbbfae") + rect(-70, -110, 140, 22, "#fffdf8")
        + steps(11).map((i) => line(`M${-72 + i * 14} -90L${-65 + i * 14} -99L${-72 + i * 14} -108`, "#b9aa96", 3)).join("")
        + shape(circle(0, -99, 19), GOLD.shade) + shape(circle(0, -100, 17), GOLD.base) + line(circle(0, -100, 12), GOLD.lit, 2) + shape(star(0, -100, 7), GOLD.shade) + print(-68, [28, 18], GOLD.shade, 5, 5) + rect(-54, -20, 108, 4, "#ffffff", 0.9),
      shine: "M-48 -78V-42",
    }),
  },
  // Clear glass and pale blue juice; the cap is banded with a carved pattern.
  "lattafa-najdia-edp": {
    sure: false, note: "Only the Arabic pattern around the cap is described; glass, juice and outline are a guess.",
    draw: () => ({
      body: mirrored([[50, -172, 10], [62, -156, 10], [62, 0, 6]]), half: 62, top: -172, inner: mirrored([[44, -162, 7], [52, -150, 7], [52, -24, 4]]), glass: "#e6f1f7", opacity: 0.86, liquid: "#7fb9d6", fill: -146,
      behind: solid(box(18, -188, -168, 1), STEEL, 18) + solid(box(34, -250, -185, 4, 2), paint("#27466e"), 34) + rect(-34, -232, 68, 30, STEEL.base) + rect(-34, -232, 20, 30, "#ffffff")
        + steps(4).map((i) => shape(star(-25.5 + i * 17, -217, 8), "#27466e")).join("") + rect(-34, -234, 68, 2, STEEL.shade) + rect(-34, -202, 68, 2, STEEL.shade),
      front: shape(box(36, -118, -58, 2), "#27466e") + frame(32, -114, -62, STEEL, 2) + print(-101, [22, 14, 18], "#ffffff", 6, 5) + rect(-54, -16, 108, 3, "#ffffff", 0.9),
    }),
  },
  // Warm orange juice in a plain tall block with a dark cap.
  "lattafa-nasheet-edp": {
    sure: false, note: "No description of this bottle was found; the whole drawing is a guess.",
    draw: () => ({
      body: box(54, -174, 0, 6), half: 54, top: -174, inner: box(45, -165, -22, 4), glass: "#fff4e2", opacity: 0.86, liquid: "#e0862e", fill: -148,
      behind: solid(box(18, -190, -170, 1), GOLD, 18) + solid(box(33, -248, -187, 3, 1), paint("#5a3222"), 33) + ribs(33, -248, -196, 8, "#2c150d", 0.6) + rect(-33, -196, 66, 9, GOLD.base) + rect(-33, -196, 20, 9, GOLD.lit),
      front: shape(box(32, -128, -54, 2), "#fff6e4") + frame(28, -124, -58, GOLD, 2) + shape(star(0, -106, 11), GOLD.base) + print(-87, [20, 13, 17], "#5a3222", 6, 4) + rect(-46, -15, 92, 3, "#ffffff", 0.8),
      shine: "M-41 -146V-104",
    }),
  },
  // Deep red glass in gold mounts.
  "lattafa-opulent-red-edp": {
    sure: false, note: "Deep red glass, gold details and a gold cap are described; the outline is a guess.",
    draw: () => ({
      body: mirrored([[44, -170, 6], [64, -148, 12], [64, 0, 5]]), half: 64, top: -170, inner: mirrored([[39, -160, 5], [54, -143, 9], [54, -26, 4]]), glass: "#8e0f22", opacity: 0.97, liquid: "#c01c32", fill: -146,
      behind: solid(box(22, -186, -166, 1), GOLD, 22) + solid(mirrored([[26, -250, 4], [38, -236, 3], [38, -183, 2]]), GOLD, 38) + rect(-38, -236, 76, 3, GOLD.shade) + rect(-38, -193, 76, 3, GOLD.shade)
        + steps(3).map((i) => gem(-24 + i * 24, -214, 10, 16, paint("#b3162d"))).join(""),
      front: rect(-64, -20, 128, 20, GOLD.base) + rect(-64, -20, 38, 20, GOLD.lit) + ribs(64, -16, -4, 12, GOLD.shade, 0.8) + shape(polygon([[0, -132, 2], [36, -84, 4], [0, -36, 2], [-36, -84, 4]]), GOLD.shade)
        + shape(polygon([[0, -127, 1], [32, -84, 3], [0, -41, 1], [-32, -84, 3]]), GOLD.base) + shape(triangle([0, -127], [0, -84], [-32, -84]), GOLD.lit) + shape(polygon([[0, -118, 1], [25, -84, 3], [0, -50, 1], [-25, -84, 3]]), "#8e0f22")
        + print(-92, [15, 10], GOLD.lit, 6, 5),
      shine: "M-46 -132V-96",
    }),
  },
  // A cast tree under a clear dome, and the same tree on the front.
  "lattafa-pride-eternal-oud-edp": {
    sure: false, note: "The bronze tree under a clear dome and the tree on the front are described; the body shape and color are a guess.",
    draw: () => {
      const tree = (x: number, y: number, size: number, { base, lit, shade }: Material) => {
        const at = (a: number, b: number) => `${n(x + a * size)} ${n(y + b * size)}`;
        return shape(`M${at(-9, 0)}Q${at(-1, -8)} ${at(-6, -18)}Q${at(-10, -26)} ${at(-1, -36)}L${at(5, -34)}Q${at(-1, -25)} ${at(3, -18)}Q${at(7, -8)} ${at(10, 0)}Z`, shade)
          + line(`M${at(-4, -20)}L${at(-17, -31)}M${at(2, -23)}L${at(16, -35)}`, shade, 3.5 * size)
          + shape(oval(x - 17 * size, y - 34 * size, 13 * size, 7 * size), base) + shape(oval(x + 17 * size, y - 38 * size, 13 * size, 7 * size), shade)
          + shape(oval(x, y - 46 * size, 17 * size, 9 * size), base) + shape(oval(x - 5 * size, y - 49 * size, 9 * size, 4 * size), lit) + shape(oval(x - 20 * size, y - 37 * size, 7 * size, 3 * size), lit);
      };
      const dome = "M-42 -160V-212A42 42 0 0 1 42 -212V-160Z";
      return {
        body: mirrored([[62, -146, 8], [66, 0, 8]]), half: 66, top: -146, inner: mirrored([[53, -137, 5], [56, -20, 5]]), glass: "#4a2716", opacity: 0.97, liquid: "#83431d", fill: -122,
        behind: solid(box(24, -156, -142, 1), BRONZE, 24) + shape(dome, "#eef4f7", 0.72) + tree(0, -164, 1.12, BRONZE) + line(dome, "#ffffff", 3) + line("M-32 -178V-210A32 32 0 0 1 -22 -234", "#ffffff", 4, 0.9)
          + solid(box(48, -167, -153, 2), BRONZE, 48),
        front: shape(oval(0, -76, 41, 45), BRONZE.shade) + shape(oval(0, -77, 37, 41), "#2e170d") + tree(0, -52, 1.05, paint("#c08650")) + print(-45, [15], BRONZE.lit, 4) + rect(-60, -13, 120, 3, "#c98d63", 0.7),
      };
    },
  },
  // Like a genie's flask: full belly, narrow neck, pointed stopper.
  "lattafa-pride-thouq-edp": {
    sure: false, note: "Sellers only liken it to an ancient genie's vessel; shape and colors are a guess.",
    draw: () => ({
      body: "M-19 -166H19Q18 -146 40 -134Q78 -112 78 -72Q78 -32 42 -12Q36 0 28 0H-28Q-36 0 -42 -12Q-78 -32 -78 -72Q-78 -112 -40 -134Q-18 -146 -19 -166Z", half: 78, top: -166, glass: "#1d6a6b",
      behind: solid("M0 -262Q8 -246 5 -240Q30 -226 30 -204Q30 -190 21 -184H-21Q-30 -190 -30 -204Q-30 -226 -5 -240Q-8 -246 0 -262Z", paint("#1d6a6b"), 30) + line("M-15 -186Q-23 -212 0 -238Q23 -212 15 -186", GOLD.base, 3) + shape(circle(0, -240, 5), GOLD.base) + solid(box(27, -186, -172, 3), GOLD, 27) + solid(box(21, -174, -160, 1), GOLD, 21),
      front: rect(-24, -166, 48, 7, GOLD.base) + line("M-80 -96Q0 -76 80 -96M-80 -48Q0 -28 80 -48", GOLD.base, 4) + line("M-80 -99Q0 -79 80 -99", GOLD.lit, 1.5)
        + steps(7).map((i) => gem(-60 + i * 20, -64 - Math.abs(i - 3) ** 2, 8, 13, i % 2 ? GOLD : paint("#4db1a8"))).join("")
        + line("M-46 -124L-31 -108L-16 -122L0 -106L16 -122L31 -108L46 -124", "#4db1a8", 4) + rect(-46, -12, 92, 12, GOLD.base) + rect(-46, -12, 28, 12, GOLD.lit),
      shine: "M-55 -110Q-49 -118 -40 -123",
    }),
  },
  // Short, clear and thick, with gold trim and a rosy juice.
  "lattafa-qasaed-al-sultan-edp": {
    sure: false, note: "A clear bottle with gold accents and pink-toned juice is described once; outline and cap are a guess.",
    draw: () => ({
      body: mirrored([[74, -142, 26], [78, 0, 14]]), half: 78, top: -142, inner: mirrored([[62, -131, 20], [65, -26, 10]]), glass: "#fdf6f2", opacity: 0.86, liquid: "#eca58f", fill: -116,
      behind: solid(box(26, -160, -138, 1), GOLD, 26) + solid(mirrored([[24, -240, 3], [44, -222, 3], [40, -157, 2]]), BLACK, 43) + rect(-44, -222, 88, 4, GOLD.base) + rect(-41, -166, 82, 8, GOLD.base) + rect(-41, -166, 26, 8, GOLD.lit),
      front: ribs(78, -24, 0, 13, "#d9b8a9", 0.7) + rect(-78, -27, 156, 4, GOLD.base) + shape(polygon([[-40, -108, 8], [0, -118, 4], [40, -108, 8], [40, -56, 8], [0, -46, 4], [-40, -56, 8]]), GOLD.shade)
        + shape(polygon([[-36, -105, 7], [0, -114, 4], [36, -105, 7], [36, -59, 7], [0, -50, 4], [-36, -59, 7]]), GOLD.base) + shape(polygon([[-36, -105, 7], [0, -114, 0], [-36, -72, 0]]), GOLD.lit) + print(-93, [24, 16, 20], "#6b3f12", 6, 5),
    }),
  },
  // Emerald glass with gold webbing over the upper half.
  "lattafa-qimmah-for-women-edp": {
    sure: false, note: "Emerald glass, gold webbing over the top half and an ornamental cap are described; the outline is a guess.",
    draw: () => ({
      body: mirrored([[32, -172, 8], [66, -132, 24], [62, 0, 10]]), half: 65, top: -172, glass: "#0f6b4a",
      behind: solid(box(20, -188, -168, 1), GOLD, 20) + solid(mirrored([[10, -258, 5], [16, -240, 4], [32, -222, 6], [28, -186, 2]]), GOLD, 31) + line("M-21 -190L-10 -238M21 -190L10 -238M0 -190V-242", GOLD.shade, 2.5) + solid(box(33, -194, -184, 2), GOLD, 33) + shape(circle(0, -218, 6), "#0f6b4a"),
      front: shape("M-70 -174H70V-96L47 -76L23 -96L0 -68L-23 -96L-47 -76L-70 -96Z", "#0a4a34") + line("M-24 -172L-70 -100M-12 -172L-47 -76M0 -172V-68M12 -172L47 -76M24 -172L70 -100", GOLD.base, 3)
        + line("M-60 -138L-30 -146L0 -140L30 -146L60 -138M-70 -112L-40 -120L0 -108L40 -120L70 -112", GOLD.base, 3) + line("M-70 -96L-47 -76L-23 -96L0 -68L23 -96L47 -76L70 -96", GOLD.lit, 4)
        + [-47, 0, 47].map((x) => shape(circle(x, x ? -73 : -64, 5), GOLD.base)).join("") + print(-44, [27, 17], GOLD.base, 7, 6),
      shine: "M-50 -64V-34",
    }),
  },
  // Pink, like a little domed building with pointed arches.
  "lattafa-rave-now-women-edp": {
    sure: false, note: "A pink bottle that a buyer likened to an Arabian building; arches and cap are a guess.",
    draw: () => ({
      body: polygon([[-54, -168, 2], [54, -168, 2], [64, -154, 2], [64, 0, 3], [-64, 0, 3], [-64, -154, 2]]), half: 64, top: -168, glass: "#ee8fae",
      behind: solid(box(26, -184, -164, 1), ROSE_GOLD, 26) + solid(box(40, -244, -181, 3, 1), paint("#e4799c"), 40) + steps(4).map((i) => shape(arch(-30 + i * 20, 7, -234, -194), i > 2 ? "#96405f" : "#f9c4d4")).join("") + rect(-40, -190, 80, 5, ROSE_GOLD.base),
      front: rect(-64, -154, 128, 4, "#f9c4d4") + steps(3).map((i) => shape(arch(-42 + i * 42, 18, -142, -20), "#c9587f") + shape(arch(-42 + i * 42, 13, -132, -20), "#f9c4d4")).join("")
        + steps(3).map((i) => gem(-42 + i * 42, -97, 7, 10, ROSE_GOLD)).join("") + shape(box(48, -76, -36, 2), "#fff2f5") + print(-65, [34, 22], "#a83d63", 8, 6) + rect(-64, -20, 128, 4, "#c9587f") + rect(-64, -16, 128, 16, "#f3a5be"),
      shine: false,
    }),
  },
  // Soft-shouldered heavy glass under a jewelled gold disc cap.
  "lattafa-sutoor-edp": {
    sure: false, note: "Soft-curved heavy glass in pink and gold with a jewelled-looking cap is described; details are a guess.",
    draw: () => ({
      body: "M-26 -164H26Q62 -160 66 -122Q68 -80 62 -14Q60 0 48 0H-48Q-60 0 -62 -14Q-68 -80 -66 -122Q-62 -160 -26 -164Z", half: 67, top: -164,
      inner: "M-24 -153H24Q52 -150 55 -120Q57 -80 52 -32Q51 -24 43 -24H-43Q-51 -24 -52 -32Q-57 -80 -55 -120Q-52 -150 -24 -153Z", glass: "#fbe3e4", opacity: 0.9, liquid: "#ec9dab", fill: -134,
      behind: solid(box(20, -182, -160, 1), GOLD, 20) + solid(box(34, -224, -179, 3), GOLD, 34) + ribs(34, -218, -186, 9, GOLD.shade, 0.7) + solid(box(42, -240, -222, 6), GOLD, 42) + shape("M-32 -240Q-26 -252 0 -252Q26 -252 32 -240Z", "#d65f7f")
        + shape("M-32 -240Q-26 -252 -8 -252L-12 -240Z", "#ffc7d2") + steps(6).map((i) => gem(-32.5 + i * 13, -231, 5, 6, CRYSTAL)).join(""),
      front: shape(oval(0, -88, 37, 31), GOLD.shade) + shape(oval(0, -89, 34, 28), GOLD.base) + shape(oval(0, -89, 28, 22), "#fff4f1") + print(-98, [18, 12, 15], GOLD.shade, 5, 4) + line("M-46 -14H46", "#ffffff", 4, 0.9),
      shine: "M-50 -126V-88",
    }),
  },
};
