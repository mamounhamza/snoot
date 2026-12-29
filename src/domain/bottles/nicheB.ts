import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, PAPER, place,
  polygon, type Portrait, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

const PALE_GOLD: Material = { base: "#e3bd66", lit: "#fff0bf", shade: "#9a6c22" };
const frame = (x: number, y: number, width: number, height: number, color: string, thick = 2) =>
  line(`M${x} ${y}h${width}v${height}h${-width}Z`, color, thick);
const diamond = (x: number, y: number, rx: number, ry: number) =>
  polygon([[x, y - ry, 1], [x + rx, y, 1], [x, y + ry, 1], [x - rx, y, 1]]);
const petal = (y: number, turn: number, long: number, color: string) => place(shape(oval(0, -long / 2, long * 0.26, long / 2), color), 0, y, turn);

/** White lacquer engraved all over in gold, under a tall domed gold cap. */
function naxos(): Portrait {
  const gold = "#c98f2b";
  const scroll = [-164, -132, -44, -12].flatMap((y) => [-54, -27, 0, 27, 54].map((x) =>
    line(diamond(x, y, 13, 15), gold, 2) + shape(circle(x, y, 3.6), gold))).join("");
  return {
    body: mirrored([[56, -182, 18], [70, -160, 12], [70, 0, 9]]), half: 70, top: -182, glass: "#fbf6ea",
    behind: solid(box(20, -194, -176, 2), GOLD, 20)
      + solid(mirrored([[13, -260, 9], [27, -244, 10], [31, -222, 4], [31, -192, 3]]), GOLD, 31)
      + rect(-31, -212, 62, 3, GOLD.shade) + rect(-31, -201, 62, 3, GOLD.shade) + shape(circle(0, -230, 6), GOLD.lit) + shape(circle(0, -230, 3), GOLD.shade),
    front: scroll + shape(box(54, -116, -60, 5), gold) + shape(box(50.5, -112.5, -63.5, 3), PAPER)
      + print(-101, [34, 22, 28], INK, 6, 5) + rect(-70, -5, 140, 5, gold),
    shine: "M-61 -150V-122",
  };
}

/** A velvet covered urn with a gold medal and an ornate gold crown of a cap. */
function erbaPura(): Portrait {
  const velvet = "#f4e8d4";
  const body = "M-15 -188H15C17 -164 34 -152 52 -134C74 -112 80 -84 73 -56C68 -34 52 -20 46 -8Q45 0 36 0H-36Q-45 0 -46 -8C-52 -20 -68 -34 -73 -56C-80 -84 -74 -112 -52 -134C-34 -152 -17 -164 -15 -188Z";
  const crown = "M-28 -206L-38 -242L-22 -230L-14 -254L0 -234L14 -254L22 -230L38 -242L28 -206Z";
  return {
    body, half: 74, top: -188, glass: velvet, shine: false,
    behind: solid(crown, GOLD, 34) + [[-38, -243], [-14, -256], [14, -256], [38, -243]].map(([x, y]) => shape(circle(x, y, 4.5), GOLD.base)).join("")
      + shape(diamond(0, -221, 5, 7), "#fff3cf"),
    front: shape("M-66 -98C-60 -122 -42 -134 -30 -144C-38 -128 -52 -116 -54 -92C-55 -74 -51 -58 -44 -46C-62 -60 -70 -78 -66 -98Z", "#ffffff", 0.75)
      + shape(oval(0, -82, 37, 45), GOLD.shade) + shape(oval(-1, -83.5, 35, 43), GOLD.base) + shape(oval(0, -82, 28, 36), "#f3cf7a")
      + line(oval(0, -82, 28, 36), GOLD.shade, 1.6) + print(-103, [13, 21, 17, 9], "#7c4c0d", 5, 6) + rect(-60, -9, 120, 9, GOLD.base) + rect(-60, -9, 120, 2.5, GOLD.shade),
    over: solid(box(30, -209, -199, 3), GOLD, 30) + solid(box(21, -199, -184, 3), PALE_GOLD, 21) + rect(-21, -192, 42, 2, GOLD.shade),
  };
}

/** The house bottle: heavy white glass, a black and gold label, a weighty gold cap. */
function nishane(accent: string, words: readonly number[]): Portrait {
  return {
    body: box(63, -168, 0, 9, 7), half: 63, top: -168, glass: "#fbfaf6",
    behind: solid(box(23, -181, -162, 2), PALE_GOLD, 23) + solid(box(36, -242, -178, 6, 3), GOLD, 36)
      + rect(-36, -190, 72, 3, GOLD.shade) + rect(-36, -230, 72, 2, GOLD.shade) + shape(circle(0, -209, 11), GOLD.shade) + shape(circle(-0.8, -210, 9), "#f0c668"),
    front: rect(-63, -14, 126, 14, "#e6e2da") + shape(box(43, -132, -36, 3), GOLD.base) + shape(box(40, -129, -39, 2), "#1c171d")
      + frame(-35, -124, 70, 80, GOLD.base, 1.5) + shape(diamond(0, -107, 10, 11), GOLD.base) + shape(diamond(0, -107, 5, 6), accent)
      + print(-87, words, "#f6d483", 6, 5) + rect(-14, -54, 28, 3, accent),
  };
}

/** A cut crystal cognac tumbler full of amber, with a gold lozenge and a gold ball. */
function angelsShare(): Portrait {
  const body = mirrored([[74, -156, 5], [70, 0, 9]]);
  const cuts = [-45, -15, 15, 45].map((x) => shape(polygon([[x, -68, 0], [x - 15, -45, 0], [x, -45, 0]]), "#ffdca6", 0.85)
    + shape(polygon([[x, -68, 0], [x + 15, -45, 0], [x, -45, 0]]), "#e08a35") + shape(polygon([[x, -22, 0], [x - 15, -45, 0], [x, -45, 0]]), "#f0a552")
    + shape(polygon([[x, -22, 0], [x + 15, -45, 0], [x, -45, 0]]), "#8a3f0c", 0.85)).join("");
  return {
    body, half: 73, top: -156, inner: mirrored([[65, -148, 4], [61, -20, 6]]), glass: "#fbf4ea", liquid: "#c9681c", fill: -134,
    behind: solid(box(25, -172, -152, 2), GOLD, 25) + clipped(circle(0, -204, 38), rect(-40, -244, 80, 80, GOLD.base)
      + shape("M8 -244C34 -224 34 -184 4 -164H44V-244Z", GOLD.shade) + shape("M-28 -210C-27 -224 -18 -233 -8 -235C-15 -226 -19 -218 -19 -208Z", GOLD.lit)
      + [-222, -204, -186].map((y, i) => [-24, -8, 8].map((x) => shape(diamond(x + (i % 2 ? 0 : 5), y, 6, 7), i % 2 ? GOLD.lit : "#f0c668", 0.55)).join("")).join("")),
    front: cuts + shape(diamond(0, -103, 35, 29), GOLD.shade) + shape(diamond(-0.5, -104, 32, 26), "#eec262")
      + print(-109, [16, 10], "#7c4c0d", 5, 4) + rect(-76, -7, 152, 7, "#ffffff", 0.55),
    shine: "M-59 -124V-78",
  };
}

/** White lacquer with a round shield worked into it and a small gold plate. */
function loveDontBeShy(): Portrait {
  const groove = "#d5c9bd";
  return {
    body: box(59, -178, 0, 5, 4), half: 59, top: -178, glass: "#fffdf8",
    behind: solid(box(22, -194, -172, 1), GOLD, 22) + solid(box(33, -248, -190, 3, 2), IVORY, 33) + rect(-33, -197, 66, 4, GOLD.base) + rect(-33, -239, 66, 2, groove),
    front: [70, 58, 46].map((r) => line(circle(0, -89, r), groove, 2)).join("")
      + Array.from({ length: 16 }, (_, i) => place(rect(-1.2, -68, 2.4, 20, groove), 0, -89, i * 22.5)).join("")
      + shape(circle(0, -89, 43), "#fffdf8") + shape(box(40, -109, -69, 2), GOLD.shade) + shape(box(38, -108, -71, 1), "#eabb55")
      + print(-101, [27, 18, 23], "#5e360a", 5, 4) + shape(circle(-34, -104, 1.7), GOLD.shade) + shape(circle(34, -104, 1.7), GOLD.shade) + rect(-59, -7, 118, 7, "#e6dcd2"),
    shine: "M-51 -164V-140",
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

/** Art Deco: a clear cylinder with stepped round shoulders, a black cap and a white label. */
function colonia(): Portrait {
  return {
    body: mirrored([[27, -188, 3], [34, -180, 10], [58, -158, 26], [58, 0, 10]]), half: 58, top: -188,
    inner: mirrored([[21, -181, 3], [30, -172, 9], [49, -152, 21], [49, -20, 8]]), glass: "#fafcfa", liquid: "#f2d966", fill: -138,
    behind: solid(box(31, -254, -186, 9, 2), BLACK, 31) + ribs(31, -226, -192, 9, BLACK.lit, 0.45) + rect(-31, -230, 62, 2.5, BLACK.lit),
    front: shape(box(38, -124, -42, 2), "#fffdf6") + frame(-34, -120, 68, 74, "#c8a13c", 1.6)
      + shape(polygon([[-10, -114, 2], [10, -114, 2], [10, -100, 6], [0, -91, 3], [-10, -100, 6]]), "#e9bd2f") + rect(-1, -112, 2, 17, "#8b6414")
      + print(-83, [26, 17, 22], INK, 5, 5) + rect(-58, -10, 116, 2.5, "#ffffff"),
  };
}

/** Whitewashed glass, plain as can be, with fine silver and red print. */
function notAPerfume(): Portrait {
  return {
    body: mirrored([[56, -158, 20], [62, -136, 12], [62, 0, 13]]), half: 62, top: -158, glass: "#fffefb",
    behind: solid(box(18, -172, -152, 2), STEEL, 18) + solid(mirrored([[24, -238, 10], [28, -222, 6], [28, -168, 2]]), STEEL, 28)
      + rect(-28, -181, 56, 2.5, STEEL.shade) + rect(-28, -219, 56, 2, STEEL.shade),
    front: line(mirrored([[46, -146, 16], [51, -130, 10], [51, -13, 9]]), "#d9d7de", 2)
      + [0, 60, 120, 180, 240, 300].map((turn) => petal(-106, turn, 19, "#b6bac7")).join("") + shape(circle(0, -106, 5), "#c8203a")
      + print(-74, [33, 24], "#c8203a", 6, 5) + rect(-19, -51, 38, 3, "#9398a8") + rect(-62, -6, 124, 6, "#e4e1e6"),
  };
}

/** The tall house cylinder in warm gold with a raised emblem band and a black cap. */
function cedratBoise(): Portrait {
  const base = "#b98a3e";
  return {
    body: mirrored([[45, -186, 7], [45, 0, 7]]), half: 45, top: -186, glass: base, shine: "M-33 -172V-134",
    behind: solid(box(25, -198, -182, 2), GOLD, 25) + solid(box(33, -256, -194, 4, 2), BLACK, 33) + rect(-33, -203, 66, 4, GOLD.base) + shape(box(33, -256, -250, 3, 0), BLACK.lit),
    front: rect(18, -186, 27, 186, mix(base, INK, 0.28)) + rect(-45, -186, 90, 5, GOLD.lit) + rect(-45, -9, 90, 9, GOLD.shade)
      + shape(circle(0, -118, 29), GOLD.shade) + shape(circle(-1, -119, 26), "#f0cd7c") + line(circle(-1, -119, 20), GOLD.shade, 2)
      + [0, 45, 90, 135, 180, 225, 270, 315].map((turn) => place(shape(oval(0, -9, 3, 8), "#6d430f"), -1, -119, turn)).join("")
      + print(-74, [32, 23], "#3a230a", 6, 6) + rect(-22, -48, 44, 2.5, "#3a230a") + rect(-13, -41, 26, 2.5, "#3a230a"),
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

/** The square London bottle: thick clear glass, silver cap, cream label ruled in black. */
export function joMalone(liquid: string, words: readonly number[]): Portrait {
  return {
    body: box(62, -162, 0, 7, 6), half: 62, top: -162, inner: box(53, -153, -23, 4), glass: "#f6fafb", liquid, fill: -137,
    behind: solid(box(23, -174, -157, 1), STEEL, 23) + solid(box(35, -238, -170, 3, 2), STEEL, 35) + rect(-35, -177, 70, 2, STEEL.shade) + rect(-35, -232, 70, 2, "#ffffff"),
    front: rect(-42, -120, 84, 78, INK) + rect(-39.5, -117.5, 79, 73, "#fdf6e3") + frame(-35, -113, 70, 64, INK, 1.5)
      + print(-104, [25, 13], INK, 5, 4) + rect(-22, -84, 44, 1.6, INK) + print(-76, words, INK, 5, 5) + rect(-62, -14, 124, 3, "#ffffff"),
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

const NISHANE_NOTE = "White heavy glass, gold cap and a black and gold label are described by shops; the exact shape and label layout are from memory. All scents in the line share this bottle.";
export const MALLE_NOTE = "Heavy clear glass and red or black labels are documented; which color this scent carries, and the label layout, are not confirmed.";
const LUTENS_NOTE = "Tall with wide angular shoulders is documented; the slim black cap and pale label are from memory.";

export const nicheB: Drawings = {
  "xerjoff-naxos-edp": { sure: false, note: "White with gold engraving and a gold cap is described; the pattern and cap shape are approximate.", draw: naxos },
  "xerjoff-erba-pura-edp": { sure: false, note: "A velvet covered bottle is described, but its color is not; the pear shape, medal and crown cap come from descriptions of the Magica flanker.", draw: erbaPura },
  "nishane-hacivat-extrait": { sure: false, note: NISHANE_NOTE, draw: () => nishane("#4e9a5b", [27, 19]) },
  "nishane-ani-extrait": { sure: false, note: NISHANE_NOTE, draw: () => nishane("#e58a35", [15, 22]) },
  "kilian-angels-share-edp": { sure: false, note: "Cut tumbler and gold lozenge plaque are confirmed; the gold ball cap is only described clearly for the carafe size. The real cuts form a monogram, drawn here as plain facets.", draw: angelsShare },
  "kilian-love-dont-be-shy-edp": { sure: false, note: "White lacquer, shield engraving and gold plate are confirmed; sources disagree on whether the cap is white or gold.", draw: loveDontBeShy },
  "frederic-malle-portrait-of-a-lady-edp": { sure: false, note: MALLE_NOTE, draw: () => malle("#dc9a5c", "#a81f2b", [26, 15]) },
  "frederic-malle-carnal-flower-edp": { sure: false, note: MALLE_NOTE, draw: () => malle("#dfe08a", "#1d181e", [23, 19]) },
  "frederic-malle-musc-ravageur-edp": { sure: false, note: MALLE_NOTE, draw: () => malle("#e3a63b", "#1d181e", [16, 25]) },
  "serge-lutens-ambre-sultan-edp": { sure: false, note: LUTENS_NOTE, draw: () => lutens("#9c4a17", [19, 21]) },
  "serge-lutens-chergui-edp": { sure: false, note: LUTENS_NOTE, draw: () => lutens("#d98a35", [22]) },
  "escentric-molecules-molecule-01-edt": { sure: false, note: "Sold without a cap, which is confirmed; the printed digits and grey band are from memory.", draw: molecule01 },
  "acqua-di-parma-colonia-edc": { sure: true, draw: colonia },
  "juliette-has-a-gun-not-a-perfume-edp": { sure: false, note: "White bottle with red and silver print is described; the silver cap and exact outline are not confirmed.", draw: notAPerfume },
  "mancera-cedrat-boise-edp": { sure: false, note: "Tall cylinder and black cap are described; the warm gold color rests on one seller's listing.", draw: cedratBoise },
  "memo-paris-irish-leather-edp": { sure: false, note: "Drawn as the earlier version with a round cap and metal plaque; the black and gold geometric horse is described, the rest is from memory.", draw: irishLeather },
  "penhaligons-halfeti-edp": { sure: true, note: "Round stopper and pale blue-green bow confirmed by the brand; the label is simplified.", draw: halfeti },
  "jo-malone-london-wood-sage-and-sea-salt-edc": { sure: true, draw: () => joMalone("#e3ebe2", [28, 23]) },
  "jo-malone-london-english-pear-and-freesia-edc": { sure: true, draw: () => joMalone("#efe3a0", [22, 17]) },
  "orto-parisi-megamare-parfum": { sure: false, note: "Corroded silver cap, shell inlay and herringbone label are confirmed; the blue juice and square body are not.", draw: megamare },
  "amouage-interlude-man-edp": { sure: true, draw: () => amouageMan("#173f9c", GOLD, "#ecc15f", "#8fd0ff") },
  "amouage-reflection-man-edp": { sure: false, note: "The dagger grip cap is confirmed; clear glass with silver metal is from memory.", draw: () => amouageMan("#eef4f8", STEEL, "#6d7690", "#dff3ff", "#efe6c0") },
  "amouage-epic-woman-edp": { sure: true, draw: epicWoman },
};
