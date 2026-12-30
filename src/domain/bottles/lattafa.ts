import {
  BLACK, box, circle, clipped, type Corner, CRYSTAL, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, polygon, type Portrait,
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
const SILVER_ROSE = paint("#c98f7d");

const SEEN = (draw: () => Portrait, note?: string) => ({ sure: true, ...(note ? { note } : {}), draw });

/** A metal ring or band across the middle, with light on its left. */
const band = (half: number, top: number, bottom: number, metal: Material) => solid(box(half, top, bottom, 1), metal, half);

/** Khamrah: a clear crystal block under an equally wide crystal lid, both cut with slanting strokes. */
function khamrah(juice: string, foot = "#eef1f2", glass = "#eef1f2"): Portrait {
  const cuts = (x: number, y: number, count: number, turn: 1 | -1) => steps(count).map((i) =>
    line(`M${x} ${y + i * 15}L${x + turn * 22} ${y + 17 + i * 15}`, "#a9b6c2", 5) + line(`M${x} ${y - 1 + i * 15}L${x + turn * 22} ${y + 16 + i * 15}`, "#ffffff", 3)).join("");
  const lid = box(69, -254, -154, 4);
  return {
    body: box(72, -152, 0, 5), half: 72, top: -152, inner: box(57, -143, -20, 4), glass, opacity: 0.92, liquid: juice, fill: -134,
    behind: shape(lid, "#dfe5ea") + clipped(lid, rect(-69, -254, 14, 100, "#ffffff", 0.8) + rect(50, -254, 19, 100, "#aebac5")) + solid(box(21, -238, -154, 2), STEEL, 21) + rect(-21, -176, 42, 22, GOLD.base) + rect(-21, -176, 12, 22, GOLD.lit)
      + clipped(lid, cuts(-52, -246, 6, 1) + cuts(-18, -250, 6, 1) + cuts(20, -246, 6, 1)) + line(lid, "#9fadb9", 2),
    front: rect(-72, -30, 144, 30, foot, 0.55) + steps(6).map((i) => line(`M${-64 + i * 22} -6L${-46 + i * 22} -32`, "#ffffff", 5, 0.85) + line(`M${-60 + i * 22} -5L${-42 + i * 22} -31`, mix(juice, INK, 0.3), 2, 0.5)).join("")
      + steps(4).map((i) => line(`M-56 ${-116 + i * 20}L-36 ${-102 + i * 20}M56 ${-116 + i * 20}L36 ${-102 + i * 20}`, "#ffffff", 3.5, 0.6)).join("")
      + shape(box(27, -108, -54, 1), GOLD.shade) + shape(box(25.5, -107, -55.5, 1), "#d9b765") + shape(triangle([-25, -107], [8, -107], [-25, -70]), GOLD.lit, 0.7) + print(-96, [16, 18, 11], "#5a3c12", 5, 6),
    shine: "M-64 -138V-60",
  };
}

/** Yara and Asad: a waisted drum with a lid as wide as itself, belted by two crossing metal bands and a seal. */
function belted(color: string, metal: Material, options: { ink?: string; seal?: string } = {}): Portrait {
  const skin = paint(color), ink = options.ink ?? metal.base;
  const belt = "M-56 -131Q-26 -127 0 -104Q26 -80 56 -77M56 -131Q26 -127 0 -104Q-26 -80 -56 -77";
  return {
    body: mirrored([[50, -187, 3], [50, -110, 60], [40, 0, 5]]), half: 50, top: -187, glass: color,
    behind: solid(box(49, -256, -203, 4, 1), skin, 49) + solid(box(49, -256, -251, 2, 0), metal, 49) + solid(box(43, -204, -197, 0), paint(mix(metal.shade, INK, 0.4)), 43) + band(50, -199, -186, metal),
    front: print(-164, [20, 13], ink, 5, 5) + line("M-17 -146Q0 -138 18 -150", ink, 3) + print(-53, [17], ink, 5) + print(-26, [11], ink, 3),
    over: line(belt, metal.shade, 17) + line(belt, metal.base, 13) + line("M-56 -135Q-26 -131 -4 -109M-56 -80Q-30 -83 -12 -95M56 -135Q34 -132 16 -119", metal.lit, 3)
      + shape(circle(0, -104, 20), metal.shade) + shape(circle(-1, -105, 18), metal.base) + shape(circle(-1, -105, 13), options.seal ?? metal.shade) + line(circle(-1, -105, 13), metal.lit, 1.5) + shape(star(-1, -105, 8), metal.lit),
    shine: "M-40 -176V-142",
  };
}

/** Badee Al Oud: a square-shouldered slab whose whole front is a metal plate worked in lozenges. */
function badee(color: string, metal: Material, plate = mix(color, INK, 0.25), cap = color): Portrait {
  const lozenge = (rx: number, ry: number) => diamond(0, -84, rx, ry);
  return {
    body: mirrored([[56, -186, 4], [66, -176, 5], [66, 0, 5]]), half: 66, top: -186, glass: color,
    behind: solid(box(30, -202, -182, 1), paint(mix(color, INK, 0.3)), 30) + solid(box(39, -256, -200, 6, 3), paint(cap), 39),
    front: rect(-64, -156, 128, 144, plate) + line("M-62 -154H62V-14H-62Z", metal.shade, 3) + line("M-62 -14V-154H62", metal.lit, 1.5)
      + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => steps(3).map((i) => line(`M${x * 57} ${-84 + y * (20 + i * 14)}L${x * (14 + i * 13)} ${-84 + y * 65}`, i ? metal.shade : metal.base, 2)).join("") + shape(circle(x * 53, -84 + y * 61, 3.5), metal.lit)).join("")
      + shape(lozenge(58, 66), metal.shade) + shape(lozenge(55, 62), metal.base) + line("M-55 -84L0 -146L30 -112", metal.lit, 2) + shape(lozenge(50, 56), plate) + line(lozenge(44, 49), metal.base, 1.5)
      + shape(polygon([[0, -164, 0], [10, -152, 0], [0, -140, 0], [-10, -152, 0]]), metal.base) + shape(polygon([[0, -28, 0], [10, -16, 0], [0, -6, 0], [-10, -16, 0]]), metal.base)
      + line("M-17 -108Q0 -96 17 -108M-10 -114Q0 -128 10 -114M-17 -60Q0 -72 17 -60M-10 -54Q0 -40 10 -54", metal.base, 3) + print(-92, [27, 20], plate === "#fffdf9" ? metal.shade : metal.lit, 6, 5),
    shine: "M-55 -172V-162",
  };
}

/** Ana Abiyedh: clear glass with a deep foot, a square engraved plaque, and a lid studded in two corners. */
function anaAbiyedh(cap: Material, liquid: string, metal: Material, plaque: string, thread?: string): Portrait {
  return {
    body: box(48, -188, 0, 4, 6), half: 48, top: -188, inner: mirrored([[37, -180, 2], [37, -58, 12]]), glass: "#f3f7fa", opacity: 0.88, liquid, fill: -174,
    behind: solid(box(20, -201, -184, 1), metal, 20) + rect(-20, -194, 40, 2, metal.shade) + solid(box(28, -258, -200, 1), cap, 28)
      + shape(circle(21, -250, 3.5), STEEL.shade) + shape(circle(20.5, -250.5, 2.5), "#ffffff") + shape(circle(-21, -208, 3.5), STEEL.shade) + shape(circle(-21.5, -208.5, 2.5), "#ffffff"),
    front: (thread ? rect(-1.5, -188, 3, 130, thread) : "") + rect(-20, -160, 41, 48, mix(plaque, INK, 0.4)) + rect(-21, -161, 40, 47, plaque) + shape(triangle([-21, -161], [8, -161], [-21, -126]), "#ffffff", 0.35)
      + line("M-15 -155H13V-120H-15Z", mix(plaque, INK, 0.35), 1.5) + line("M-9 -128Q-1 -150 7 -128M-9 -146Q-1 -134 7 -146", mix(plaque, INK, 0.35), 2)
      + print(-92, [26, 19], thread ?? metal.shade, 5, 5) + shape(diamond(0, -32, 8, 12), metal.base) + shape(triangle([0, -44], [0, -32], [-8, -32]), metal.lit) + rect(-48, -7, 96, 2, "#ffffff", 0.8),
    shine: "M-42 -170V-80",
  };
}

/** Fakhar: a round flask with a beaded face and a crest, a trumpet neck and an upright disc for a cap. */
export function fakharRound(glass: string, metal: Material, cap: Material, ring: string): Portrait {
  const flask = "M-20 -150H20A76 76 0 0 1 36 -8Q30 0 22 0H-22Q-30 0 -36 -8A76 76 0 0 1 -20 -150Z";
  const crest = "M-21 -119Q-8 -110 0 -121Q8 -110 21 -119Q14 -106 23 -98Q14 -90 21 -77Q8 -86 0 -75Q-8 -86 -21 -77Q-14 -90 -23 -98Q-14 -106 -21 -119Z";
  return {
    body: flask, half: 76, top: -150, glass,
    behind: solid(box(18, -166, -146, 1), BLACK, 18) + solid(mirrored([[24, -203, 2], [16, -164, 1]]), metal, 22) + shape(circle(0, -224, 31), metal.shade) + shape(circle(-1, -225, 29.5), metal.base)
      + line("M-24 -240A28 28 0 0 1 10 -252", metal.lit, 3) + shape(circle(0, -224, 24), cap.base) + line("M-9 -216Q-12 -232 -3 -234V-214M4 -214V-238M11 -216Q14 -226 9 -231", metal.base, 3),
    front: line(circle(0, -76, 69), paint(glass).lit, 3) + shape(circle(0, -76, 60), mix(ring, INK, 0.3)) + shape(circle(-1, -77, 59), ring) + clipped(circle(-1, -77, 59), shape("M-70 -60L10 -140H-70Z", "#ffffff", 0.3))
      + steps(32).map((i) => shape(circle(Math.sin((i * Math.PI) / 16) * 53, -77 - Math.cos((i * Math.PI) / 16) * 53, 1.8), metal.shade)).join("")
      + shape(crest, metal.shade) + line("M-12 -109L12 -87M12 -109L-12 -87", metal.lit, 3) + shape(diamond(0, -98, 6), metal.base) + print(-62, [27, 19], metal.shade, 5, 5),
    shine: "M-68 -88Q-64 -114 -48 -130",
  };
}

/** Opulent: broad shoulders narrowing to the foot, a sun pressed into the glass, and a round gold lid. */
function opulent(color: string, tone = paint(color)): Portrait {
  const sun = polygon(steps(24).map((i): Corner => [Math.sin((i * Math.PI) / 12) * (i % 2 ? 36 : 47), -116 - Math.cos((i * Math.PI) / 12) * (i % 2 ? 36 : 47), 2]));
  return {
    body: "M-26 -190H26C62 -186 78 -160 74 -126C70 -84 54 -44 48 -8Q46 0 38 0H-38Q-46 0 -48 -8C-54 -44 -70 -84 -74 -126C-78 -160 -62 -186 -26 -190Z", half: 74, top: -190, glass: color,
    behind: solid(box(25, -215, -186, 1), GOLD, 25) + print(-206, [17], GOLD.shade, 4) + solid("M-20 -214Q-38 -220 -38 -236Q-38 -262 0 -262Q38 -262 38 -236Q38 -220 20 -214Z", GOLD, 37)
      + lattice(28, -254, -224, 9, GOLD.shade, 1.5, 0.7),
    front: line(circle(0, -116, 53), tone.shade, 3) + line(circle(-1, -117, 53), tone.lit, 1.5) + shape(sun, tone.shade, 0.6) + line(sun, tone.lit, 2)
      + shape(circle(1, -115, 24), INK, 0.35) + shape(circle(0, -116, 23), GOLD.shade) + shape(circle(-1, -117, 21), GOLD.base) + line(circle(-1, -117, 15), GOLD.lit, 2) + shape(star(-1, -117, 9), GOLD.shade)
      + print(-48, [30, 13], GOLD.base, 5, 6),
    shine: "M-61 -138Q-61 -160 -48 -171",
  };
}

/** Oud Mood: tall clear glass laced with printed ribbon, a scrolled plaque, and a flared gold lid. */
function mood(ribbon: string, juice: string, plaque: string, ink: string): Portrait {
  const dark = mix(ribbon, INK, 0.3), laces = "M-56 -188L56 -150M56 -188L-56 -150M-56 -138L56 -102M56 -138L-56 -102M-56 -72L56 -34M56 -72L-56 -34";
  return {
    body: box(53, -198, 0, 4), half: 53, top: -198, inner: box(44, -190, -20, 3), glass: "#f6f4ee", opacity: 0.88, liquid: juice, fill: -182,
    behind: solid(box(16, -210, -194, 1), GOLD, 16) + solid(mirrored([[34, -258, 2], [18, -208, 1]]), GOLD, 27) + shape(polygon([[-34, -258, 0], [34, -258, 0], [0, -232, 0]]), GOLD.lit, 0.6),
    front: line(laces, dark, 15) + line(laces, ribbon, 12) + line(laces, ink, 2, 0.55) + rect(-53, -22, 106, 14, ribbon) + rect(-53, -16, 106, 2, ink, 0.55)
      + shape(polygon([[-33, -122, 8], [0, -128, 6], [33, -122, 8], [29, -92, 4], [33, -62, 8], [0, -56, 6], [-33, -62, 8], [-29, -92, 4]]), ink) + shape(polygon([[-29, -118, 7], [0, -123, 6], [29, -118, 7], [25, -92, 4], [29, -66, 7], [0, -61, 6], [-29, -66, 7], [-25, -92, 4]]), plaque)
      + line("M-15 -92Q-8 -108 0 -94Q8 -108 15 -92", ink, 3.5) + print(-83, [15, 9], ink, 4, 4),
    shine: "M-47 -176V-120",
  };
}

/** Haya: a tapered vase in a gold collar of feathers, with a shallow bowl for a lid. */
const haya = (color: string, metal: Material): Portrait => ({
  body: mirrored([[24, -184, 4], [56, -174, 9], [55, -130, 50], [36, 0, 6]]), half: 55, top: -184, glass: color,
  behind: solid(box(24, -202, -180, 2), metal, 24) + rect(-24, -193, 48, 2, metal.shade) + solid(mirrored([[40, -256, 5], [38, -234, 4], [22, -200, 4]]), paint(color), 38)
    + solid(mirrored([[42, -232, 5], [40, -218, 6], [24, -204, 3]]), metal, 41) + steps(8).map((i) => shape(circle(-38.5 + i * 11, -231, 5), i > 5 ? metal.shade : metal.base) + shape(circle(-40 + i * 11, -232.5, 1.8), metal.lit)).join(""),
  front: rect(-56, -178, 112, 11, metal.base) + rect(-56, -178, 40, 11, metal.lit) + steps(13).map((i) => {
    const turn = ((i - 6) * Math.PI) / 15, reach = 64 - Math.abs(i - 6) * 1.6;
    const x = Math.sin(turn) * reach, y = -168 + Math.cos(turn) * reach;
    return line(`M${n((i - 6) * 3.4)} -170L${n(x)} ${n(y)}`, i % 2 ? metal.base : metal.shade, 7) + line(`M${n((i - 6) * 3.4 - 1)} -170L${n(x - 1.5)} ${n(y - 3)}`, metal.lit, 1.8);
  }).join("") + shape(oval(0, -168, 7, 6), metal.shade) + shape(oval(-1, -169, 4, 3.5), color) + print(-74, [22, 14], metal.base, 5, 6),
  shine: "M-47 -152V-104",
});

/** Mayar: a tapering column with chromed shoulders under a wide mushroom cap. */
const mayar = (color: string, metal: Material, ink: string): Portrait => {
  const skin = paint(color);
  return {
    body: mirrored([[40, -194, 5], [48, -170, 5], [37, 0, 5]]), half: 47, top: -194, glass: color,
    behind: solid(box(24, -222, -190, 2), metal, 24) + solid(box(25, -210, -203, 3), skin, 25) + solid("M-20 -221L-42 -234Q-46 -242 -40 -246Q0 -262 40 -246Q46 -242 42 -234L20 -221Z", metal, 43) + shape("M-38 -247Q0 -262 38 -247Q0 -241 -38 -247Z", color),
    front: rect(-50, -196, 100, 29, metal.base) + rect(-50, -196, 24, 29, metal.lit) + rect(22, -196, 30, 29, metal.shade) + shape("M-50 -168Q0 -158 50 -168V-176Q0 -166 -50 -176Z", skin.shade) + rect(-50, -7, 100, 7, metal.base)
      + line("M-22 -118Q-10 -108 0 -122Q8 -108 22 -128", ink, 4) + print(-98, [19], ink, 6) + print(-50, [22, 13], ink, 3, 6),
    shine: "M-38 -152V-84",
  };
};

/** His and Her Confession: a gilded block carrying a sculpted head in a blindfold. */
const confession = (stone: string, head: string): Portrait => {
  const bust = paint(head), at = (dx: number, dy: number, r: number) => circle(dx, dy, r);
  return {
    body: box(38, -122, 0, 2), half: 38, top: -122, glass: stone,
    behind: solid(mirrored([[17, -154, 2], [22, -138, 3], [19, -118, 1]]), GOLD, 21)
      + solid("M-36 -176Q-22 -180 -13 -186L-12 -206H12L13 -186Q24 -180 36 -174Q30 -154 12 -152H-14Q-30 -156 -36 -176Z", bust, 34)
      + solid("M-15 -240Q-21 -226 -19 -218L-25 -211L-19 -208Q-20 -196 -8 -195Q8 -196 15 -212L18 -240Z", bust, 19)
      + [[-13, -243, 9], [-3, -251, 10], [10, -250, 10], [20, -242, 9], [22, -230, 8], [19, -219, 7], [6, -242, 9]].map(([x, y, r]) => shape(at(x, y, r), x > 8 ? bust.shade : bust.base) + line(`M${x - r * 0.5} ${y - 1}Q${x} ${y - r * 0.8} ${x + r * 0.5} ${y - 1}`, bust.lit, 1.8)).join("")
      + shape("M-21 -232L15 -228L16 -218L-20 -221Z", GOLD.base) + shape("M-21 -232L-4 -230L-4 -220L-20 -221Z", GOLD.lit),
    front: shape("M-40 -72Q-22 -70 -20 -52Q-18 -38 -26 -26Q-30 -12 -18 0H-40Z", GOLD.base) + shape("M-40 -72Q-30 -70 -30 -52Q-30 -20 -36 0H-40Z", GOLD.lit) + shape("M40 -106Q24 -104 26 -90Q30 -76 20 -70Q8 -62 14 -52Q22 -46 30 -54Q36 -58 40 -50Z", GOLD.base) + shape("M40 -106Q34 -84 34 -56L40 -50Z", GOLD.shade)
      + line("M-37 -121H37V-1H-37Z", GOLD.base, 2) + print(-105, [13, 16], GOLD.base, 4, 4, -14) + print(-14, [10], GOLD.base, 3, 4, 14),
    shine: false,
  };
};

/** Eclaire: a slim cream bar with molten gold poured over its lid and shoulders. */
const eclaire = (color: string, metal: Material): Portrait => ({
  body: mirrored([[34, -166, 4], [40, -156, 4], [40, 0, 3]]), half: 40, top: -166, glass: color,
  behind: solid(box(22, -206, -160, 3), metal, 22) + steps(4).map((i) => rect(-22, -200 + i * 8, 44, 2, metal.shade)).join("") + solid(mirrored([[28, -254, 5], [25, -206, 2]]), paint(color), 27)
    + shape("M-28 -250Q-12 -262 8 -257Q24 -262 30 -254Q28 -244 16 -242Q4 -240 -2 -226Q-8 -216 -14 -226Q-17 -238 -28 -240Z", metal.base) + line("M-23 -248Q-8 -256 8 -251", metal.lit, 3),
  front: shape("M-42 -168H42V-128Q32 -120 28 -130Q22 -140 16 -124Q10 -98 1 -100Q-6 -102 -8 -122Q-14 -136 -22 -130Q-30 -112 -42 -120Z", metal.base) + shape("M10 -168H42V-128Q32 -120 28 -130Q24 -142 10 -168Z", metal.shade) + line("M-34 -152Q-18 -146 -8 -152M-1 -140V-114", metal.lit, 4)
    + shape("M-42 0V-34Q-36 -10 -22 0ZM42 0V-34Q36 -10 22 0Z", metal.base) + print(-82, [22, 14], metal.shade, 5, 6) + print(-26, [12], metal.shade, 3),
  shine: "M-32 -104V-56",
});

/** Teriaq: rosy glass between milky, waving pillars, on a gold foot. */
const teriaq = (): Portrait => {
  const pillar = (x: number) => `M${x - 8} -182Q${x - 14} -156 ${x - 5} -134Q${x + 1} -118 ${x - 6} -98Q${x - 14} -74 ${x - 5} -50Q${x + 1} -36 ${x - 8} -20H${x + 8}Q${x - 1} -36 ${x + 5} -50Q${x + 14} -74 ${x + 6} -98Q${x - 1} -118 ${x + 5} -134Q${x + 14} -156 ${x + 8} -182Z`;
  return {
    body: box(42, -186, 0, 3), half: 42, top: -186, inner: box(37, -180, -22, 2), glass: "#f3dfd6", opacity: 0.92, liquid: "#e2b09a", fill: -172,
    behind: solid(box(24, -200, -182, 1), SILVER_ROSE, 24) + rect(-24, -193, 48, 2, SILVER_ROSE.shade) + solid(box(31, -240, -198, 3, 5), paint("#efe4de"), 31) + solid("M-37 -238Q-40 -248 -28 -250Q-18 -258 -6 -252Q8 -260 18 -252Q32 -254 37 -246Q40 -238 33 -236H-33Z", BRONZE, 36) + line("M-30 -245Q-10 -252 8 -248", BRONZE.lit, 2.5),
    front: [-28, 0, 28].map((x) => shape(pillar(x), x > 0 ? "#d9c6bd" : "#fbf3ee", x ? 0.95 : 0.7)).join("") + print(-106, [13, 8], BRONZE.shade, 4, 5) + rect(-42, -17, 84, 17, GOLD.base) + rect(-42, -17, 26, 17, GOLD.lit) + rect(18, -17, 24, 17, GOLD.shade) + rect(-42, -19, 84, 3, "#ffffff"),
    shine: false,
  };
};

/** Angham: clear glass split by a ribbed gold bar that runs up through the lid. */
const angham = (): Portrait => ({
  body: mirrored([[66, -184, 3], [62, 0, 5]]), half: 65, top: -184, inner: mirrored([[55, -178, 2], [53, -16, 8]]), glass: "#f6f3ea", opacity: 0.86, liquid: "#eccb82", fill: -170,
  over: solid(mirrored([[26, -250, 8], [26, -194, 1]]), GOLD, 26) + solid(box(26, -192, -14, 1), GOLD, 26) + ribs(26, -250, -14, 13, GOLD.shade, 0.35) + rect(-26, -194, 52, 3, GOLD.shade) + shape(box(19, -146, -112, 1), "#ffe9b4") + print(-135, [13, 9], GOLD.shade, 5, 4)
    + line("M-14 -178H4V-160M14 -100H-6V-82H12M-14 -68V-48H8M-14 -34H12", GOLD.shade, 3),
  shine: "M-58 -160V-70",
});

/** Hayaati: a tall lacquered slab with cut corners and a square lid. */
const hayaati = (): Portrait => ({
  body: polygon([[-34, -190, 4], [34, -190, 4], [46, -174, 6], [46, -14, 6], [36, 0, 4], [-36, 0, 4], [-46, -14, 6], [-46, -174, 6]]), half: 46, top: -190, glass: "#1d1a1f",
  behind: solid(box(23, -204, -186, 1), STEEL, 23) + solid(mirrored([[31, -256, 2], [28, -201, 2]]), BLACK, 30),
  front: shape(polygon([[-29, -178, 5], [29, -178, 5], [37, -164, 6], [37, -20, 6], [28, -8, 4], [-28, -8, 4], [-37, -20, 6], [-37, -164, 6]]), "#2b272e") + line("M-37 -20V-164L-29 -178H20", "#6b6470", 2) + line("M-10 -116Q2 -142 12 -126Q-6 -122 -14 -108Q4 -118 20 -114", "#f4f1f6", 3.5) + print(-88, [15], "#f4f1f6", 5) + print(-32, [11], "#f4f1f6", 3),
  shine: false,
});

/** Nebras: a matte black square around a pleated gold sunburst. */
const nebras = (metal: Material): Portrait => ({
  body: box(78, -168, 0, 4), half: 78, top: -168, glass: "#1f1c22",
  behind: solid(box(22, -204, -164, 1), metal, 22) + rect(-22, -178, 44, 3, metal.shade) + solid(polygon([[-42, -240, 3], [42, -240, 3], [44, -222, 6], [40, -203, 2], [-40, -203, 2], [-44, -222, 6]]), metal, 43) + rect(-42, -234, 84, 2, metal.shade, 0.7) + rect(-42, -212, 84, 2, metal.shade, 0.7),
  front: line("M-70 -160H70V-8H-70Z", "#4b4452", 1.5) + shape(circle(0, -84, 64), metal.shade) + steps(28).map((i) => {
    const a = (i * Math.PI) / 14, b = a + Math.PI / 28;
    return shape(triangle([Math.sin(a) * 65, -84 - Math.cos(a) * 65], [Math.sin(b) * 63, -84 - Math.cos(b) * 63], [Math.sin(a) * 42, -84 - Math.cos(a) * 42]), i > 15 || i < 3 ? metal.lit : metal.base);
  }).join("") + shape(circle(0, -84, 46), "#141117") + steps(20).map((i) => line(`M0 -84L${n(Math.sin((i * Math.PI) / 10) * (i % 2 ? 40 : 36))} ${n(-84 - Math.cos((i * Math.PI) / 10) * (i % 2 ? 40 : 36))}`, i % 3 ? metal.base : metal.lit, 6)).join("")
    + shape(circle(0, -84, 11), metal.shade) + shape(circle(-1, -85, 8), metal.lit),
  shine: false,
});

export const lattafa: Drawings = {
  "lattafa-khamrah-edp": SEEN(() => khamrah("#d9822b")),
  "lattafa-khamrah-qahwa-edp": SEEN(() => khamrah("#c98a2c", "#f3e6cd")),
  // The smoky one runs from amber down to a red foot.
  "lattafa-khamrah-dukhan-edp": SEEN(() => {
    const bottle = khamrah("#e09a35", "#cf2f55", "#f1dfe2");
    return { ...bottle, front: rect(-72, -46, 144, 46, "#d2405a", 0.55) + bottle.front };
  }),
  "lattafa-asad-edp": SEEN(() => belted("#211d22", GOLD)),
  "lattafa-asad-zanzibar-edp": SEEN(() => belted("#26357c", STEEL, { seal: "#26357c" })),
  "lattafa-asad-bourbon-edp": SEEN(() => belted("#5b3022", paint("#a0714a"), { ink: "#e0b45c" })),
  "lattafa-asad-elixir-edp": SEEN(() => belted("#232126", paint("#85838c"))),
  "lattafa-yara-edp": SEEN(() => belted("#efc3d0", STEEL, { ink: "#fdf6f8", seal: "#dca6b8" })),
  "lattafa-yara-moi-edp": SEEN(() => belted("#f1eff0", GOLD, { seal: "#e8d9b0" })),
  "lattafa-yara-tous-edp": SEEN(() => belted("#f59a14", paint("#f0bd7c"), { ink: "#ffe5a0", seal: "#e58a10" })),
  "lattafa-yara-candy-edp": SEEN(() => belted("#e63f6b", paint("#d99a6c"), { ink: "#f2bd92", seal: "#d6406a" })),
  "lattafa-yara-elixir-edp": SEEN(() => belted("#d27f8f", ROSE_GOLD, { ink: "#8a3a49", seal: "#c77484" })),
  "lattafa-badee-al-oud-oud-for-glory-edp": SEEN(() => badee("#232026", paint("#c9b682"))),
  "lattafa-badee-al-oud-amethyst-edp": SEEN(() => badee("#4a2c66", GOLD, "#33204a")),
  "lattafa-badee-al-oud-honor-and-glory-edp": SEEN(() => badee("#f5f2ee", paint("#e3bd74"), "#fffdf9")),
  "lattafa-badee-al-oud-sublime-edp": SEEN(() => badee("#a02430", paint("#dfa88c"), "#861a27")),
  "lattafa-badee-al-oud-noble-blush-edp": SEEN(() => badee("#f3a9ac", STEEL, "#f6bdbf")),
  // Tall glass with a dark printed panel and a drum lid.
  "lattafa-raghba-edp": {
    sure: false, note: "The Wood Intense edition was compared with a picture; this one's own colors are from memory.",
    draw: () => ({
      body: mirrored([[42, -184, 5], [55, -174, 6], [55, 0, 5]]), half: 55, top: -184, inner: box(46, -168, -16, 3), glass: "#f5ede4", opacity: 0.88, liquid: "#c9722a", fill: -166,
      behind: solid(box(33, -194, -180, 1), GOLD, 33) + solid(box(37, -250, -191, 3), paint("#4a2417"), 37) + rect(-37, -250, 74, 3, GOLD.base),
      front: rect(-46, -162, 92, 134, "#5a2a18") + rect(36, -162, 10, 134, INK, 0.3) + print(-150, [20, 13], GOLD.lit, 4, 4) + line("M-34 -84Q-18 -62 2 -88T34 -110", GOLD.lit, 7) + line("M-30 -64Q-6 -46 14 -66T34 -86", GOLD.base, 6) + print(-46, [25, 16], GOLD.base, 4, 4),
      shine: "M-50 -160V-90",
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
  "lattafa-ana-abiyedh-edp": SEEN(() => anaAbiyedh(IVORY, "#f0f0d2", STEEL, "#8f8674")),
  "lattafa-ana-abiyedh-rouge-edp": SEEN(() => anaAbiyedh(paint("#8d1420"), "#eccf7c", GOLD, "#c79a3e", "#b3202c")),
  "lattafa-fakhar-black-edp": SEEN(() => fakharRound("#1f1c22", STEEL, BLACK, "#e9eaee")),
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
  "lattafa-fakhar-rose-edp": SEEN(() => fakharRound("#e9b9a4", paint("#d59a80"), IVORY, "#b87059")),
  "lattafa-fakhar-gold-extrait": SEEN(() => fakharRound("#efc08c", paint("#d79a5c"), BLACK, "#e7ae78")),
  // A black urn with a wine-red shield, a crystal mushroom cap and a red tassel.
  "lattafa-mohra-edp": SEEN(() => ({
    body: mirrored([[42, -178, 4], [68, -156, 14], [66, -110, 50], [40, 0, 8]]), half: 67, top: -178, glass: "#231a1e",
    behind: solid(box(39, -194, -174, 2), GOLD, 39) + rect(-39, -184, 78, 2, GOLD.shade) + solid(box(17, -238, -190, 3), GOLD, 17)
      + shape(polygon([[-46, -246, 5], [46, -246, 5], [68, -220, 5], [46, -196, 4], [-46, -196, 4], [-68, -220, 5]]), "#e3ebf2", 0.8) + shape(polygon([[-46, -246, 0], [-24, -246, 0], [-32, -196, 0], [-46, -196, 0], [-68, -220, 0]]), "#ffffff", 0.75) + shape(polygon([[34, -246, 0], [46, -246, 0], [68, -220, 0], [46, -196, 0], [30, -196, 0]]), CRYSTAL.shade, 0.8),
    front: shape(polygon([[-46, -150, 4], [0, -158, 4], [46, -150, 4], [42, -84, 30], [0, -26, 6], [-42, -84, 30]]), GOLD.base) + shape(polygon([[-42, -146, 4], [0, -154, 4], [42, -146, 4], [38, -84, 28], [0, -32, 6], [-38, -84, 28]]), "#7d1c2a")
      + print(-138, [15], GOLD.lit, 3) + print(-122, [28, 19], "#f3d9c4", 6, 5) + line("M0 -46V-66M0 -58L-9 -68M0 -58L9 -68", GOLD.lit, 3) + [[0, -74], [-11, -72], [11, -72], [-6, -81], [6, -81], [-17, -84], [16, -86], [0, -90]].map(([x, y]) => shape(circle(x, y, 2.6), GOLD.lit)).join(""),
    over: line("M38 -188Q-20 -176 -50 -184Q-72 -178 -72 -146", "#cf2030", 5) + line("M38 -190Q-20 -178 -50 -186", "#ff8b8b", 1.5) + shape(circle(-72, -140, 7), "#cf2030") + rect(-78, -134, 12, 5, GOLD.base) + shape(polygon([[-78, -129, 0], [-66, -129, 0], [-60, -52, 2], [-84, -52, 2]]), "#cf2030") + line("M-76 -126L-80 -54M-71 -126L-70 -54", "#8d1220", 2),
    shine: "M-57 -142V-108",
  })),
  "lattafa-musk-mood-edp": SEEN(() => mood("#fbf6ec", "#efcd98", "#f8ecd8", "#c49a5e")),
  "lattafa-oud-mood-edp": SEEN(() => mood("#2a2226", "#e9a13b", "#f4ecd9", "#3a2f33")),
  // Slate-blue glass with one large leaf pressed into it, and a flat, wide cap.
  "lattafa-najdia-edp": {
    sure: false, note: "Follows a picture of the Najdia Intense edition; the first edition's color is a guess.",
    draw: () => ({
      body: box(57, -204, 0, 3), half: 57, top: -204, inner: box(49, -196, -14, 2), glass: "#dfe6ee", opacity: 0.92, liquid: "#7f93b3", fill: -196,
      behind: solid(box(18, -218, -200, 1), STEEL, 18) + solid(polygon([[-46, -256, 2], [46, -256, 2], [49, -236, 20], [45, -215, 2], [-45, -215, 2], [-49, -236, 20]]), paint("#6f82a3"), 48) + rect(-45, -217, 90, 3, STEEL.base),
      front: clipped(box(49, -196, -14, 2), shape("M-49 -196Q20 -196 38 -120Q50 -60 34 -26Q-30 -44 -49 -110Z", "#b4c6dc") + line("M-49 -178Q4 -106 36 -26", "#43536f", 3)
        + steps(6).map((i) => line(`M${-34 + i * 11} ${-157 + i * 20}Q${-8 + i * 8} ${-166 + i * 20} ${2 + i * 7} ${-184 + i * 23}M${-34 + i * 11} ${-157 + i * 20}Q${-44 + i * 13} ${-138 + i * 18} ${-52 + i * 13} ${-120 + i * 15}`, "#5b6d8c", 1.8)).join("")) + print(-34, [19, 13], "#1f2a40", 5, 4, -18),
      shine: "M-53 -180V-90",
    }),
  },
  // Matte black shoulders, a gold trumpet cap, and a gold plate cut with tracery.
  "lattafa-nasheet-edp": SEEN(() => ({
    body: mirrored([[34, -188, 5], [72, -174, 34], [72, 0, 8]]), half: 72, top: -188, glass: "#242026",
    behind: solid(box(26, -200, -184, 1), GOLD, 26) + solid("M-48 -254Q0 -262 48 -254Q46 -238 32 -226Q25 -216 25 -196H-25Q-25 -216 -32 -226Q-46 -238 -48 -254Z", GOLD, 44) + shape("M-48 -254Q0 -262 48 -254Q0 -244 -48 -254Z", GOLD.lit) + shape(circle(0, -238, 6), "#1b151c"),
    front: shape("M-22 -150H22L26 -128Q30 -112 22 -100L36 -88V0H-36V-88L-22 -100Q-30 -112 -26 -128Z", GOLD.base) + shape("M-22 -150H-6L-14 -88V0H-36V-88L-22 -100Q-30 -112 -26 -128Z", GOLD.lit, 0.6)
      + line("M-22 -150L22 -102M22 -150L-22 -102M-26 -126H26M-14 -150Q0 -132 14 -150M-14 -100Q0 -118 14 -100", "#242026", 4) + shape(circle(0, -126, 8), "#242026") + print(-76, [25, 19, 12], "#242026", 6, 6)
      + line("M-30 0Q-26 -24 0 -30Q26 -24 30 0M-16 0Q-12 -14 0 -18Q12 -14 16 0M-36 -20L-8 0M36 -20L8 0", "#242026", 4),
    shine: "M-60 -140V-104",
  })),
  "lattafa-opulent-red-edp": SEEN(() => opulent("#a3161f")),
  "lattafa-opulent-musk-edp": SEEN(() => opulent("#f2f0ee")),
  // Bark climbs the neck and a little bronze tree stands on top; another grows on the glass.
  "lattafa-pride-eternal-oud-edp": SEEN(() => {
    const tree = (y: number, s: number, { base, lit, shade }: Material) => {
      const at = (a: number, b: number) => `${n(a * s)} ${n(y + b * s)}`;
      return shape(`M${at(-8, 0)}Q${at(-1, -9)} ${at(-4, -20)}L${at(4, -20)}Q${at(3, -8)} ${at(9, 0)}Z`, shade) + line(`M${at(0, -14)}Q${at(-6, -26)} ${at(-22, -28)}M${at(1, -14)}Q${at(4, -28)} ${at(22, -30)}M${at(0, -16)}L${at(2, -42)}`, shade, 4 * s)
        + [[-24, -30, 13, 5], [22, -33, 13, 5], [2, -46, 17, 6], [-10, -38, 10, 4], [14, -42, 9, 4]].map(([x, dy, rx, ry]) => shape(oval(x * s, y + dy * s, rx * s, ry * s), x > 10 ? shade : base) + line(`M${at(x - rx * 0.6, dy - ry * 0.3)}H${n((x + rx * 0.2) * s)}`, lit, 2)).join("");
    };
    return {
      body: mirrored([[17, -174, 4], [44, -158, 26], [44, 0, 5]]), half: 44, top: -174, inner: mirrored([[14, -168, 3], [37, -152, 22], [37, -16, 4]]), glass: "#f7f1d8", opacity: 0.9, liquid: "#ecd98a", fill: -158,
      behind: tree(-212, 0.98, BRONZE) + solid(box(18, -214, -168, 4, 1), BRONZE, 18) + line("M-10 -210Q-14 -192 -9 -172M0 -212Q4 -192 -1 -172M9 -210Q6 -190 11 -172", BRONZE.shade, 2),
      front: tree(-70, 1.15, BRONZE) + print(-48, [20, 13], BRONZE.shade, 5, 5) + rect(-44, -8, 88, 2, "#ffffff", 0.8),
      shine: "M-34 -140V-90",
    };
  }),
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
  // A drum of green glass in a gold web that also covers the black lid.
  "lattafa-qimmah-for-women-edp": SEEN(() => {
    const web = "M-60 -40L-34 -28L-28 -4L-60 8M-34 -28L-10 -44L-14 -70M-10 -44L16 -34L22 -8L-2 6L-28 -4M16 -34L40 -48L34 -70M22 -8L48 4L60 -4M-2 6L0 30M48 4L44 30M-46 4L-40 30M40 -48L60 -40";
    const net = (y: number) => clipped(box(52, y - 60, y + 24, 0), `<g transform="translate(0 ${y})">${line(web, GOLD.shade, 9) + line(web, GOLD.base, 7) + line(web, GOLD.lit, 2)}</g>`);
    return {
      body: box(52, -188, 0, 2, 10), half: 52, top: -188, glass: "#14422c",
      behind: solid(box(52, -254, -204, 4, 1), BLACK, 52) + clipped(box(52, -254, -204, 4, 1), net(-222)) + rect(-52, -254, 104, 4, GOLD.lit) + solid(box(52, -206, -184, 1), GOLD, 52) + print(-198, [36], GOLD.shade, 4),
      front: rect(-52, -188, 104, 90, "#1f5a3a") + net(-134) + rect(-52, -188, 104, 8, GOLD.base) + rect(-52, -102, 104, 9, GOLD.base) + rect(-52, -102, 34, 9, GOLD.lit) + rect(-52, -22, 104, 22, "#0a2519") + print(-54, [19, 13], GOLD.base, 5, 5),
      shine: "M-42 -84V-40",
    };
  }),
  // A pink tower of pierced latticework with a domed lid.
  "lattafa-rave-now-women-edp": SEEN(() => {
    const flower = (x: number, y: number) => steps(3).map((i) => `M${n(x - Math.cos((i * Math.PI) / 3) * 12)} ${n(y - Math.sin((i * Math.PI) / 3) * 12)}L${n(x + Math.cos((i * Math.PI) / 3) * 12)} ${n(y + Math.sin((i * Math.PI) / 3) * 12)}`).join("");
    const lace = steps(7).map((row) => [-24, 0, 24].map((x) => flower(x + (row % 2 ? 12 : 0), -160 + row * 22)).join("")).join("");
    return {
      body: polygon([[-50, -188, 1], [50, -188, 1], [50, -180, 1], [43, -174, 1], [43, -14, 1], [52, -8, 1], [52, 0, 2], [-52, 0, 2], [-52, -8, 1], [-43, -14, 1], [-43, -174, 1], [-50, -180, 1]]), half: 50, top: -188, glass: "#f6b9c3",
      behind: solid("M-38 -186V-218A38 38 0 0 1 38 -218V-186Z", paint("#f8c3cc"), 38),
      front: rect(-32, -170, 64, 152, "#ec8b86") + clipped(box(32, -170, -18, 0), line(lace, "#d98a98", 6) + line(lace, "#fbd5db", 4)) + line("M-32 -170H32V-18H-32Z", "#fde3e7", 3) + rect(-26, -112, 52, 30, "#241d24") + print(-104, [16, 10], "#fff4f6", 5, 4) + rect(-50, -181, 100, 2, "#d48c9a") + rect(-52, -9, 104, 2, "#d48c9a"),
      shine: false,
    };
  }),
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
  "lattafa-eclaire-edp": SEEN(() => eclaire("#f3d0c5", paint("#c08a3c"))),
  "lattafa-teriaq-edp": SEEN(teriaq),
  "lattafa-haya-edp": SEEN(() => haya("#d99aa4", paint("#c08468"))),
  "lattafa-mayar-edp": { sure: false, note: "Follows pictures of the Natural Intense and Cherry Intense editions; the soft pink is from memory.", draw: () => mayar("#efb8c6", STEEL, "#8d3f58") },
  "lattafa-his-confession-edp": SEEN(() => confession("#1f1b20", "#2a262c")),
  "lattafa-her-confession-edp": SEEN(() => confession("#f7f4f0", "#efebe8")),
  "lattafa-angham-edp": SEEN(angham),
  "lattafa-hayaati-edp": SEEN(hayaati),
  "lattafa-nebras-edp": SEEN(() => nebras(paint("#d29a62"))),
};
