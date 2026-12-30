import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, n, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

const PALE_GOLD: Material = { base: "#e3bd66", lit: "#fff0bf", shade: "#9a6c22" };
const frame = (x: number, y: number, width: number, height: number, color: string, thick = 2) =>
  line(`M${x} ${y}h${width}v${height}h${-width}Z`, color, thick);
const diamond = (x: number, y: number, rx: number, ry: number) =>
  polygon([[x, y - ry, 1], [x + rx, y, 1], [x, y + ry, 1], [x - rx, y, 1]]);

/** The Xerjoff flacon: wide shoulders tapering in cut facets to a small foot, a gold plate and a pointed gold cap. */
export function xerjoff({ glass, liquid, metal = GOLD, ink = "#f3dc9a" }: { glass: string; liquid?: string; metal?: Material; ink?: string }): Portrait {
  const outline = (grow: number, foot: number) => `M${-15 + grow} ${-178 + grow}H${15 - grow}C${40 - grow} ${-175 + grow} ${63 - grow} -152 ${63 - grow} -116C${63 - grow} -78 ${46 - grow} -40 ${40 - grow} -8Q${39 - grow} ${foot} ${32 - grow} ${foot}H${-32 + grow}Q${-39 + grow} ${foot} ${-40 + grow} -8C${-46 + grow} -40 ${-63 + grow} -78 ${-63 + grow} -116C${-63 + grow} -152 ${-40 + grow} -175 ${-15 + grow} ${-178 + grow}Z`;
  const facet = liquid ? "#ffffff" : mix(glass, "#ffffff", 0.3);
  return {
    body: outline(0, 0), half: 61, top: -178, glass, inner: liquid ? outline(8, -16) : undefined, liquid, fill: -162,
    behind: solid(box(17, -192, -174, 1), metal, 17),
    front: shape("M15 -178C40 -170 46 -140 44 -112C42 -70 30 -30 27 0H64V-178Z", liquid ? "#8a5a1c" : INK, 0.12)
      + line("M-15 -178C-32 -166 -39 -140 -37 -112C-35 -70 -26 -30 -23 0M15 -178C32 -166 39 -140 37 -112C35 -70 26 -30 23 0", facet, 2, 0.6)
      + shape(polygon([[-21, -130, 2], [21, -130, 2], [16, -66, 2], [-16, -66, 2]]), metal.shade) + shape(polygon([[-18, -127, 1], [18, -127, 1], [13.5, -69, 1], [-13.5, -69, 1]]), metal.base)
      + shape(polygon([[-18, -127, 1], [18, -127, 1], [16, -106, 0], [-16, -106, 0]]), metal.lit, 0.7) + shape(diamond(0, -96, 6, 11), metal.shade)
      + print(-32, [11, 9], ink, 3.5, 4),
    // Eight flat sides that rise, spread and close to a point.
    over: solid(mirrored([[1, -264, 1], [21, -231, 2], [15, -192, 1]]), metal, 21) + shape(polygon([[-21, -231, 0], [0, -264, 0], [-6, -231, 0]]), metal.lit, 0.55) + line("M-21 -231H21", metal.shade, 1.5, 0.7)
      + solid(box(19, -194, -184, 3), metal, 19) + ribs(19, -192, -186, 9, metal.shade, 0.6),
    shine: "M-50 -138V-100",
  };
}

/** The house bottle: a squat square block, a big label and a gold drum of a cap with a slot cut down one side. */
function nishane({ glass, liquid, label, name, ink }: { glass: string; liquid?: string; label?: string; name: string; ink: string }, words: number): Portrait {
  return {
    body: box(69, -150, 0, 4, 5), half: 69, top: -150, glass, inner: liquid ? box(60, -140, -16, 3) : undefined, liquid, fill: -130,
    behind: solid(box(24, -160, -146, 1), GOLD, 24),
    front: (label ? rect(-51, -130, 102, 108, GOLD.shade) + rect(-49, -128, 98, 104, label) : "")
      + print(-121, [words], ink, 4) + rect(-42, -92, 84, 15, name) + [-28, -14, 0, 14, 28].map((x) => rect(x - 1.5, -92, 3, 15, label ?? glass)).join("")
      + print(-70, [22], ink, 3) + print(-36, [14], ink, 3),
    over: solid(polygon([[-41, -234, 3], [28, -240, 2], [28, -154, 1], [-41, -154, 3]]), GOLD, 40) + place(solid(box(6, -245, -154, 2), GOLD, 6), 35, 0)
      + rect(27, -240, 2.5, 84, GOLD.shade) + rect(-41, -158, 82, 4, GOLD.shade, 0.7),
    shine: "M-61 -138V-104",
  };
}

/** A cut crystal whisky tumbler: the cap stands inside the glass rim, amber below, a gold lozenge in front. */
export function tumbler(liquid: string, plate = "#cfa040"): Portrait {
  const cut = (x: number, y: number, long: number, turn: number, tone: string) => place(shape(`M0 0Q4 ${-long / 2} 0 ${-long}Q-4 ${-long / 2} 0 0Z`, tone, 0.85), x, y, turn);
  const deep = mix(liquid, "#6b2c06", 0.4), pale = mix(liquid, "#ffffff", 0.5);
  const fans = [-1, 1].flatMap((side) => [0, 1, 2, 3, 4, 5].flatMap((i) => [
    cut(side * (30 + (i % 3) * 14), -172 + Math.floor(i / 3) * 30, 34, side * (34 + i * 6), i % 2 ? "#ffffff" : "#c5d0d8"),
    cut(side * (24 + (i % 3) * 16), -112 + Math.floor(i / 3) * 62, 36, side * (48 - i * 5), i % 2 ? deep : pale),
    cut(side * (62 - (i % 2) * 14), -60 + i * 9, 26, side * -38, i % 2 ? pale : deep)])).join("");
  return {
    body: box(75, -236, 0, 4, 20), half: 75, top: -236, inner: box(67, -230, -20, 14), glass: "#ffffff", liquid, fill: -170,
    front: rect(-75, -236, 150, 4, "#c9d5de", 0.8) + solid(box(24, -230, -174, 2), PALE_GOLD, 24) + ribs(24, -228, -186, 7, PALE_GOLD.shade, 0.5) + solid(box(27, -178, -168, 1), STEEL, 27)
      + fans + shape(diamond(0, -86, 42, 48), GOLD.shade) + shape(diamond(-0.5, -87, 39, 45), plate) + shape(polygon([[-39.5, -87, 0], [-0.5, -132, 0], [-0.5, -87, 0]]), "#ffffff", 0.25)
      + print(-104, [14, 19, 11], "#fff3cf", 5, 6) + rect(-75, -10, 150, 3, "#ffffff", 0.7),
    shine: "M-68 -216V-120",
  };
}

/** The Kilian block: lacquer behind clear glass edges, a small gold plate set high, a two-step gold cap. */
export function kilian(color: string, cap: Material = PALE_GOLD, plate = "#b5995c"): Portrait {
  const pale = parseInt(color.slice(3, 5), 16) > 130;
  return {
    body: box(63, -192, 0, 4, 5), half: 63, top: -192, glass: pale ? "#ffffff" : color, opacity: pale ? 0.9 : 1,
    behind: solid(box(23, -210, -188, 1), cap, 23) + rect(-23, -197, 46, 2, cap.shade) + solid(box(26, -260, -206, 3, 2), cap, 26),
    front: (pale ? rect(-54, -184, 108, 162, color) + rect(-54, -184, 108, 3, "#ffffff") : line(mirrored([[55, -184, 2], [55, -12, 2]]), mix(color, "#ffffff", 0.2), 2))
      + rect(-31, -164, 62, 76, GOLD.lit) + rect(-28.5, -161.5, 57, 71, plate) + print(-148, [19, 16], "#fff6dc", 5, 6) + print(-122, [6], "#fff6dc", 3) + print(-111, [18], "#fff6dc", 7)
      + rect(-63, -14, 126, 2.5, pale ? "#d9d5cf" : mix(color, "#ffffff", 0.2)),
    shine: "M-58 -176V-110",
  };
}

/** Plain heavy glass like a well made book: a black drum cap and a small typographic label. */
export function malle(liquid: string, label: string, words: readonly number[]): Portrait {
  return {
    body: mirrored([[44, -172, 20], [54, -152, 16], [54, 0, 9]]), half: 54, top: -172,
    inner: mirrored([[37, -163, 16], [46, -146, 12], [46, -23, 9]]), glass: "#f7fafc", liquid, fill: -146,
    behind: solid(box(19, -186, -166, 2), STEEL, 19) + solid(box(35, -246, -182, 4, 2), BLACK, 35) + rect(-35, -239, 70, 2, BLACK.lit, 0.7),
    front: rect(-37, -112, 74, 70, label) + frame(-32.5, -107.5, 65, 61, PAPER, 1.6) + print(-99, [23, 17], PAPER, 3, 4)
      + rect(-26, -83, 52, 2, PAPER) + print(-75, words, PAPER, 6, 4) + rect(-54, -12, 108, 3, "#ffffff", 0.8),
  };
}

/** A tall flat slab with wide square shoulders, a slim black cap and a pale label. */
function lutens(liquid: string, words: readonly number[]): Portrait {
  return {
    body: mirrored([[53, -190, 3], [53, 0, 3]]), half: 53, top: -190,
    inner: box(45, -181, -18, 2), glass: "#f8fafb", liquid, fill: -164,
    behind: solid(box(14, -202, -186, 1), BLACK, 14) + solid(box(22, -256, -198, 2, 1), BLACK, 22) + rect(-22, -205, 44, 2, BLACK.lit),
    front: rect(-31, -128, 62, 78, "#fbf5e6") + frame(-27, -124, 54, 70, INK, 1.5) + print(-114, [17, 11], INK, 4, 4) + rect(-20, -96, 40, 1.6, INK)
      + print(-87, words, INK, 6, 5) + rect(-9, -62, 18, 2, INK) + rect(-53, -9, 106, 2.5, "#ffffff", 0.9),
  };
}

/** Clear glass, digits printed across it, and a bare silver atomiser with no cap. */
function molecule01(): Portrait {
  const row = (y: number, shift: number) => Array.from({ length: 9 }, (_, i) => (i + shift) % 3
    ? rect(-46 + i * 10.6, y, 3, 9, "#59606f") : line(`M${n(-47 + i * 10.6)} ${y + 1}h5v7h-5Z`, "#59606f", 1.8)).join("");
  return {
    body: box(57, -196, 0, 5, 4), half: 57, top: -196, inner: box(49, -187, -23, 3), glass: "#f4f8fb", liquid: "#e6eef0", fill: -172,
    behind: solid(box(23, -207, -192, 2), STEEL, 23) + solid(box(11, -219, -204, 1), STEEL, 11) + solid(box(17, -243, -216, 4, 2), STEEL, 17)
      + rect(-17, -223, 34, 2, STEEL.shade) + shape(circle(1, -234, 3), INK),
    front: [0, 1, 2, 3, 4].map((i) => row(-161 + i * 15, i)).join("") + rect(-57, -78, 114, 30, "#aeb5c4") + print(-71, [35, 24], "#ffffff", 7, 4)
      + row(-41, 1) + rect(-57, -13, 114, 3, "#ffffff"),
  };
}

/** Art Deco: a clear cylinder with flat shoulders, a cap that widens upward and a big square label. */
export function parma({ glass = "#fafcfa", liquid, label, ink, cap }: { glass?: string; liquid?: string; label: string; ink: string; cap: Material }): Portrait {
  return {
    body: mirrored([[24, -182, 2], [26, -174, 5], [62, -168, 10], [62, 0, 9]]), half: 62, top: -182, glass, opacity: liquid ? undefined : 0.97,
    inner: liquid ? mirrored([[18, -174, 2], [54, -160, 7], [54, -18, 7]]) : undefined, liquid, fill: -148,
    behind: solid(box(23, -190, -178, 1), STEEL, 23) + solid(mirrored([[38, -258, 4], [33, -184, 2]]), cap, 36) + line("M-37 -254H37", cap.lit, 1.5, 0.7),
    front: rect(-43, -140, 86, 108, label) + print(-129, [29, 8, 27], ink, 8, 5) + print(-84, [18], ink, 2.5)
      + shape(polygon([[-9, -70, 2], [0, -74, 1], [9, -70, 2], [9, -58, 6], [0, -50, 2], [-9, -58, 6]]), ink) + rect(-1, -70, 2, 15, label) + rect(-62, -10, 124, 2.5, "#ffffff", 0.8),
    shine: "M-53 -156V-90",
  };
}

/** A round-shouldered cylinder in white lacquer, two big words, a flourish and the name in small red letters. */
export function juliette({ glass, ink, name, cap, extra = "" }: { glass: string; ink: string; name: string; cap: Material; extra?: string }): Portrait {
  return {
    body: box(58, -188, 0, 14, 12), half: 58, top: -188, glass,
    behind: solid(box(23, -196, -184, 1), STEEL, 23) + solid(mirrored([[25, -256, 3], [30, -190, 2]]), cap, 28) + line("M-24 -252H24", cap.lit, 1.5, 0.8),
    front: extra + rect(-42, -140, 58, 12, ink) + rect(-26, -120, 24, 10, ink) + rect(4, -120, 34, 10, ink)
      + line("M20 -108C40 -106 46 -92 34 -88C24 -86 22 -98 32 -98M12 -104C22 -92 8 -86 6 -94", ink, 2) + print(-74, [28], name, 6) + print(-58, [14, 10], ink, 2.5, 4),
    shine: "M-48 -168V-116",
  };
}

/** The tall house cylinder: cut shoulders, a very thick base, a plain long label and a black cap. */
export function mancera({ glass = "#ffffff", liquid, label = "#e9e6de", ink = INK }: { glass?: string; liquid?: string; label?: string; ink?: string }): Portrait {
  return {
    body: mirrored([[42, -196, 2], [57, -182, 5], [57, 0, 12]]), half: 57, top: -196, glass,
    inner: liquid ? mirrored([[39, -188, 2], [50, -177, 4], [50, -34, 8]]) : undefined, liquid, fill: -178,
    behind: solid(box(24, -204, -192, 1), STEEL, 24) + solid(box(26, -260, -200, 3, 1), BLACK, 26) + rect(-26, -207, 52, 2, BLACK.lit, 0.6),
    front: line("M-57 -182H57", "#ffffff", 1.5, 0.5) + rect(-28, -182, 56, 138, label) + shape(polygon([[2, -166, 0], [22, -166, 0], [22, -152, 0], [2, -152, 0]]), ink) + rect(-20, -146, 42, 5, ink)
      + rect(-8, -94, 30, 5, ink) + rect(0, -84, 22, 5, ink) + rect(-18, -70, 40, 2.5, ink) + rect(-20, -53, 10, 2.5, ink) + rect(12, -53, 10, 2.5, ink) + shape(oval(0, -16, 46, 7), "#ffffff", liquid ? 0.7 : 0.15),
    shine: "M-45 -168V-90",
  };
}

/** Thick glass, a black and gold plaque with a horse in broken geometry, a round black cap. */
function irishLeather(): Portrait {
  const rays = [-60, -36, -12, 12, 36, 60].map((x) => line(`M0 -84L${x} -142`, GOLD.base, 1.8) + line(`M0 -84L${x} -26`, GOLD.base, 1.8)).join("");
  const horse = polygon([[-17, -52, 2], [-14, -82, 10], [-3, -108, 4], [0, -121, 1], [5, -111, 2], [14, -101, 3], [26, -83, 4], [21, -75, 4], [7, -83, 5], [10, -68, 6], [18, -52, 2]]);
  return {
    body: box(61, -172, 0, 7, 6), half: 61, top: -172, inner: box(53, -163, -19, 4), glass: "#f4faf5", liquid: "#cfd77e", fill: -150,
    behind: solid(box(20, -186, -166, 2), GOLD, 20) + solid(mirrored([[27, -244, 11], [32, -230, 7], [32, -182, 4]]), BLACK, 32) + rect(-32, -191, 64, 4, GOLD.base),
    front: rect(-46, -142, 92, 116, "#17241d") + clipped(box(43, -139, -44, 0), rays + [16, 32, 48].map((r) => line(diamond(0, -90, r, r * 1.1), GOLD.base, 1.8)).join("")
      + line(horse, "#17241d", 6) + shape(horse, "#efc765") + line("M-10 -58C-9 -80 0 -92 2 -108", "#17241d", 2.5) + shape(circle(9, -96, 1.8), "#17241d"))
      + rect(-46, -46, 92, 20, "#17241d") + print(-41, [29, 18], "#efc765", 5, 3) + frame(-45, -141, 90, 114, GOLD.base, 2.5),
    shine: "M-54 -152V-70",
  };
}

/** The Victorian barber's bottle: a round glass stopper tied with a pale blue-green bow. */
function halfeti(): Portrait {
  const silk = "#8fc9c0", fold = "#4f938d", light = "#c4e8e0";
  const loop = "M0 -186C-16 -206 -44 -208 -47 -192C-49 -176 -22 -172 0 -186Z";
  const other = "M0 -186C16 -206 44 -208 47 -192C49 -176 22 -172 0 -186Z";
  return {
    body: mirrored([[19, -186, 2], [19, -168, 8], [57, -156, 21], [59, 0, 10]]), half: 59, top: -186,
    inner: mirrored([[13, -180, 2], [13, -161, 8], [48, -148, 16], [50, -19, 8]]), glass: "#f3f8fa", liquid: "#b5651f", fill: -136,
    behind: solid(box(12, -202, -182, 1), CRYSTAL, 12) + solid(box(21, -208, -198, 3), CRYSTAL, 21) + clipped(circle(0, -231, 27), rect(-28, -260, 56, 60, CRYSTAL.base)
      + shape("M6 -260C26 -246 26 -216 4 -203H30V-260Z", CRYSTAL.shade) + shape("M-20 -234C-19 -245 -12 -251 -4 -253C-10 -246 -13 -240 -13 -232Z", "#ffffff")) + line(circle(0, -231, 26.2), CRYSTAL.shade, 1.6),
    front: shape(mirrored([[37, -120, 9], [40, -110, 5], [40, -38, 8]]), GOLD.base) + shape(mirrored([[34, -117, 8], [37, -108, 4], [37, -41, 6]]), "#241a26")
      + shape(diamond(0, -101, 9, 9), "#e8bb57") + line("M-28 -101H-13M13 -101H28", "#e8bb57", 2) + print(-85, [27, 19], "#fbe6b2", 6, 5) + line(diamond(0, -56, 16, 7), "#8fc9c0", 2) + rect(-59, -10, 118, 2.5, "#ffffff"),
    over: shape(polygon([[-3, -184, 1], [-25, -142, 1], [-15, -145, 1], [-10, -136, 1], [3, -182, 1]]), fold) + shape(polygon([[3, -184, 1], [27, -146, 1], [17, -147, 1], [13, -137, 1], [-3, -182, 1]]), silk)
      + rect(-21, -190, 42, 8, fold) + shape(loop, silk) + shape(other, silk) + shape("M-6 -187C-18 -196 -34 -199 -37 -192C-38 -185 -21 -182 -6 -187Z", fold)
      + shape("M6 -187C18 -196 34 -199 37 -192C38 -185 21 -182 6 -187Z", fold) + line("M-42 -198C-32 -204 -17 -200 -7 -192", light, 2.5) + shape(box(7, -194, -178, 4), light),
  };
}

/** The square London bottle: clear glass, a silver knob on a collar, a cream label with a small black square on it. */
export function joMalone(liquid: string, words: readonly number[], dark?: { glass: string; label?: string }): Portrait {
  const label = dark ? dark.label : "#f8f0d8";
  const ink = label ? INK : "#cbbfca";
  return {
    body: mirrored([[50, -184, 5], [56, -177, 5], [56, 0, 5]]), half: 56, top: -184, inner: dark ? undefined : mirrored([[44, -175, 4], [48, -170, 4], [48, -20, 3]]),
    glass: dark?.glass ?? "#f6fafb", opacity: dark ? 0.98 : undefined, liquid: dark ? undefined : liquid, fill: -158,
    behind: solid(box(25, -206, -180, 1), STEEL, 25) + solid(mirrored([[27, -244, 14], [37, -230, 11], [36, -212, 9], [25, -204, 3]]), STEEL, 36) + shape(oval(-6, -239, 17, 3), "#ffffff", 0.8),
    front: (label ? rect(-38, -154, 76, 116, ink) + rect(-36.5, -152.5, 73, 113, label) + frame(-33, -149, 66, 106, ink, 1.2) : "") + print(-136, [25, 10], ink, 5, 4)
      + (label ? rect(-10, -112, 20, 20, ink) + line("M-5 -98C-2 -110 2 -94 5 -106", label, 2) : "") + print(-80, words.map((word) => word * 0.85), ink, 5, 4) + print(-55, [14], ink, 3) + rect(-56, -12, 112, 2.5, "#ffffff", dark ? 0.25 : 1),
    shine: "M-48 -164V-100",
  };
}

/** Clear glass with a herringbone label under a cap eaten by salt water, with a shell set in it. */
function megamare(): Portrait {
  const patina = "#5f9f8c";
  const weave = Array.from({ length: 6 }, (_, c) => Array.from({ length: 8 }, (_, r) =>
    line(c % 2 ? `M${-36 + c * 12} ${-118 + r * 11}l12 8` : `M${-36 + c * 12} ${-110 + r * 11}l12 -8`, "#8c94a0", 2)).join("")).join("");
  return {
    body: box(58, -158, 0, 4, 4), half: 58, top: -158, inner: box(49, -148, -24, 2), glass: "#eef6f8", liquid: "#5fb3c4", fill: -132,
    behind: solid(box(19, -172, -153, 1), STEEL, 19) + clipped(polygon([[-37, -236, 4], [-10, -239, 3], [18, -236, 3], [38, -238, 5], [36, -206, 3], [38, -168, 4], [4, -166, 3], [-38, -168, 4], [-36, -200, 3]]),
      rect(-40, -242, 80, 80, "#b7bfca") + rect(16, -242, 26, 80, "#737d90") + rect(-27, -242, 8, 80, "#f4f7fb")
      + shape("M-40 -166V-188L-29 -181L-22 -190L-12 -176L-3 -180L4 -166Z", patina) + shape("M40 -242V-214L30 -219L25 -230L12 -234L9 -242Z", patina)
      + shape(circle(27, -182, 5), patina) + shape(circle(-31, -226, 4), patina) + shape(circle(18, -173, 2.5), "#a7d5c4")),
    front: rect(-38, -122, 76, 88, "#c9cdd2") + clipped(box(38, -122, -34, 0), weave) + rect(-28, -98, 56, 40, "#f2f1ec") + print(-90, [20, 13, 17], INK, 5, 5) + rect(-58, -13, 116, 3, "#ffffff"),
    over: shape(oval(0, -205, 17, 15), "#4d5669") + shape(oval(0, -205, 14, 12), "#f8e6da") + line("M0 -194L-10 -211M0 -194L-4 -216M0 -194L4 -216M0 -194L10 -211", "#cf9a8f", 2),
  };
}

/** The Amouage man's bottle: tall, with a cap like the grip of an Omani dagger. */
export function amouageMan(glass: string, metal: Material, printed: string, jewel: string, liquid?: string): Portrait {
  const grip = "M-37 -258Q0 -268 37 -258Q41 -249 35 -241C21 -234 17 -227 17 -218C17 -207 23 -199 32 -193V-182H-32V-193C-23 -199 -17 -207 -17 -218C-17 -227 -21 -234 -35 -241Q-41 -249 -37 -258Z";
  const edge = mix(glass, "#ffffff", 0.35), deep = mix(glass, INK, 0.4);
  return {
    body: mirrored([[44, -172, 5], [51, -163, 4], [51, 0, 5]]), half: 51, top: -172, glass, opacity: liquid ? 0.86 : 1,
    inner: liquid ? mirrored([[37, -164, 3], [43, -156, 3], [43, -18, 4]]) : undefined, liquid, fill: -146,
    behind: solid(box(23, -186, -167, 1), metal, 23) + solid(grip, metal, 34) + rect(-32, -191, 64, 2.5, metal.shade) + line("M-34 -242Q0 -235 34 -242", metal.shade, 2)
      + line("M-17 -222H17M-17 -214H17", metal.shade, 2) + shape(oval(0, -251, 9, 6), metal.shade) + shape(oval(0, -251, 6.5, 4), jewel) + shape(circle(-2, -252, 1.5), "#ffffff"),
    front: line(mirrored([[36, -160, 3], [41, -153, 3], [41, -13, 3]]), liquid ? "#ffffff" : edge, 2) + rect(-51, -8, 102, 8, deep, liquid ? 0.25 : 1) + rect(-51, -172, 102, 4, metal.base)
      + shape(circle(0, -112, 15), printed) + shape(circle(0, -112, 12), glass) + shape(diamond(0, -112, 7, 9), printed)
      + print(-85, [30, 19], printed, 6, 6) + rect(-12, -61, 24, 2.5, printed),
    shine: "M-33 -150V-128",
  };
}

/** The Amouage woman's bottle: lower and boxier, under a golden mosque dome. */
export function epicWoman(): Portrait {
  const glass = "#0f6b4a";
  const dome = "M-37 -160V-170C-49 -186 -43 -212 -18 -227C-9 -233 -3 -240 0 -249C3 -240 9 -233 18 -227C43 -212 49 -186 37 -170V-160Z";
  return {
    body: mirrored([[55, -144, 5], [64, -134, 5], [64, 0, 6]]), half: 64, top: -144, glass,
    behind: solid(box(30, -162, -139, 1), GOLD, 30) + solid(dome, GOLD, 43) + line("M0 -240C-17 -220 -21 -192 -16 -171M0 -240C17 -220 21 -192 16 -171", GOLD.shade, 2)
      + rect(-37, -172, 74, 3, GOLD.shade) + shape(circle(0, -252, 5), GOLD.base) + shape(circle(0, -164, 4), "#e9fff5") + shape(circle(-16, -164, 2.5), GOLD.lit) + shape(circle(16, -164, 2.5), GOLD.lit),
    front: line(mirrored([[45, -133, 4], [53, -126, 4], [53, -14, 4]]), "#4fb08a", 2) + rect(-64, -144, 128, 4, GOLD.base) + rect(-64, -8, 128, 8, "#07432d")
      + shape(circle(0, -98, 15), "#e6b650") + shape(circle(0, -98, 12), glass) + shape(diamond(0, -98, 7, 9), "#e6b650") + print(-71, [36, 22], "#e6b650", 6, 6) + rect(-14, -46, 28, 2.5, "#e6b650"),
    shine: "M-44 -122V-88",
  };
}

export const MALLE_NOTE = "Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.";
const LUTENS_NOTE = "Tall with wide angular shoulders is documented; the slim black cap and pale label are from memory.";

export const nicheB: Drawings = {
  "xerjoff-naxos-edp": { sure: true, draw: () => xerjoff({ glass: "#fff8ea", liquid: "#e0a648", metal: { base: "#a07a3a", lit: "#ecd292", shade: "#553813" }, ink: "#8a5a1c" }) },
  "xerjoff-erba-pura-edp": { sure: true, draw: () => xerjoff({ glass: "#2b98a4" }) },
  "nishane-hacivat-extrait": { sure: true, note: "Bone white all over, with grey print and no label.", draw: () => nishane({ glass: "#e9e5da", name: "#8e939b", ink: "#8e939b" }, 17) },
  "nishane-ani-extrait": { sure: false, note: "Clear glass, the slotted gold cap and a gold label are taken from the stronger Ani X; the label of the first Ani was not seen.", draw: () => nishane({ glass: "#ffffff", liquid: "#f1dfa6", label: "#d9b65c", name: "#fff3cf", ink: INK }, 9) },
  "kilian-angels-share-edp": { sure: true, note: "The real cuts form a monogram, drawn here as plain cuts.", draw: () => tumbler("#eda02c") },
  "kilian-love-dont-be-shy-edp": { sure: false, note: "Not seen. White lacquer block, gold cap and gold plate are described by shops; some sizes add a gold ball on the cap.", draw: () => kilian("#efece6") },
  "frederic-malle-portrait-of-a-lady-edp": { sure: false, note: MALLE_NOTE, draw: () => malle("#dc9a5c", "#a81f2b", [26, 15]) },
  "frederic-malle-carnal-flower-edp": { sure: false, note: MALLE_NOTE, draw: () => malle("#dfe08a", "#1d181e", [23, 19]) },
  "frederic-malle-musc-ravageur-edp": { sure: false, note: MALLE_NOTE, draw: () => malle("#e3a63b", "#1d181e", [16, 25]) },
  "serge-lutens-ambre-sultan-edp": { sure: false, note: LUTENS_NOTE, draw: () => lutens("#9c4a17", [19, 21]) },
  "serge-lutens-chergui-edp": { sure: false, note: LUTENS_NOTE, draw: () => lutens("#d98a35", [22]) },
  "escentric-molecules-molecule-01-edt": { sure: false, note: "Sold without a cap, which is confirmed; the printed digits and grey band are from memory.", draw: molecule01 },
  "acqua-di-parma-colonia-edc": { sure: true, draw: () => parma({ liquid: "#f6e2ae", label: "#fffefa", ink: "#8f9095", cap: BLACK }) },
  "juliette-has-a-gun-not-a-perfume-edp": { sure: true, draw: () => juliette({ glass: "#f7f9f8", ink: "#a9b0b6", name: "#d8483c", cap: paint("#e6ebee") }) },
  "mancera-cedrat-boise-edp": { sure: true, draw: () => mancera({ liquid: "#ecea7c" }) },
  "memo-paris-irish-leather-edp": { sure: false, note: "Drawn as the earlier version with a round cap and metal plaque; the black and gold geometric horse is described, the rest is from memory.", draw: irishLeather },
  "penhaligons-halfeti-edp": { sure: true, note: "Round stopper and pale blue-green bow confirmed by the brand; the label is simplified.", draw: halfeti },
  "jo-malone-london-wood-sage-and-sea-salt-edc": { sure: true, draw: () => joMalone("#f0f0e2", [28, 23]) },
  "jo-malone-london-english-pear-and-freesia-edc": { sure: true, draw: () => joMalone("#efe3a0", [22, 17]) },
  "orto-parisi-megamare-parfum": { sure: false, note: "Corroded silver cap, shell inlay and herringbone label are confirmed; the blue juice and square body are not.", draw: megamare },
  "amouage-interlude-man-edp": { sure: true, draw: () => amouageMan("#173f9c", GOLD, "#ecc15f", "#8fd0ff") },
  "amouage-reflection-man-edp": { sure: false, note: "The dagger grip cap is confirmed; clear glass with silver metal is from memory.", draw: () => amouageMan("#eef4f8", STEEL, "#6d7690", "#dff3ff", "#efe6c0") },
  "amouage-epic-woman-edp": { sure: true, draw: epicWoman },
};
