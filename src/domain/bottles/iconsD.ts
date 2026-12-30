import { privateBlend } from "./designerA";
import { curved, facet, grenade, pair, sides } from "./designerB";
import { studs } from "./designerC";
import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, shape, solid, STEEL,
} from "./kit";

const known = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: () => Portrait): Drawing => ({ sure: false, note, draw });

const channels = (color: string) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
const light = (color: string) => channels(color).reduce((sum, value, i) => sum + value * [0.3, 0.59, 0.11][i], 0);

/* ---------- Shared pieces ---------- */

/** A cut stone: flat table on top, widest at the girdle, narrow at the foot. */
function jewel(half: number, top: number, foot: number, { base, lit, shade }: Material): string {
  const girdle = top + (foot - top) * 0.4;
  const table = half * 0.62, tip = half * 0.6, core = half * 0.36;
  return facet([[-table, top], [table, top], [half, girdle], [tip, foot], [-tip, foot], [-half, girdle]], base)
    + facet([[-table, top], [table, top], [core, girdle], [-core, girdle]], lit)
    + pair([[table, top], [half, girdle], [core, girdle]], mix(base, lit, 0.5), mix(base, shade, 0.45))
    + pair([[half, girdle], [tip, foot], [core, girdle]], mix(base, lit, 0.25), shade)
    + facet([[-core, girdle], [core, girdle], [tip, foot], [-tip, foot]], mix(base, shade, 0.2));
}

/** A raised metal seal with a plain shield where the real one has a head. */
const seal = (y: number, r: number, metal: Material) => shape(circle(1.5, y + 2, r), metal.shade) + shape(circle(0, y, r), metal.base) + line(circle(0, y, r * 0.8), metal.shade, 2)
  + shape(circle(0, y, r * 0.6), metal.lit) + shape(polygon([[-r * 0.34, y - r * 0.34, 3], [r * 0.34, y - r * 0.34, 3], [r * 0.28, y + r * 0.14, 4], [0, y + r * 0.42, 2], [-r * 0.28, y + r * 0.14, 4]]), metal.shade);

/** A Greek key running around a band. */
const meander = (half: number, y: number, color: string) => Array.from({ length: Math.floor((2 * half - 4) / 12) }, (_, i) =>
  line(`M${-half + 4 + i * 12} ${y + 9}V${y}H${-half + 12 + i * 12}V${y + 6}H${-half + 8 + i * 12}`, color, 2)).join("");

/** A five-petaled flower seen from the front. */
const flower = (x: number, y: number, size: number, color: string, heart: string) => place(
  [0, 72, 144, 216, 288].map((turn, i) => place(shape(oval(0, -size * 0.55, size * 0.42, size * 0.5), i % 2 ? color : mix(color, INK, 0.1)), 0, 0, turn)).join("")
  + shape(circle(0, 0, size * 0.3), mix(color, INK, 0.25)) + shape(circle(0, 0, size * 0.17), heart), x, y);

/** Glass pressed into rows of diamonds, each lit from the left and dark at the lower right. */
function diamonds(half: number, top: number, columns: number, color: string): string {
  const w = half / columns, h = w * 1.2;
  let bright = "", soft = "", dark = "", edges = "";
  for (let row = 0; row * h < -top + h; row++) for (let column = -columns; column <= columns; column++) {
    if ((row + column) % 2) continue;
    const x = column * w, y = top + row * h;
    const quarter = (across: number, up: number) => `M${x.toFixed(1)} ${(y + up).toFixed(1)}L${(x + across).toFixed(1)} ${y.toFixed(1)}H${x.toFixed(1)}Z`;
    bright += quarter(-w, -h);
    soft += quarter(-w, h);
    dark += quarter(w, h);
    edges += `M${(x - w).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y - h).toFixed(1)}L${(x + w).toFixed(1)} ${y.toFixed(1)}`;
  }
  return shape(bright, mix(color, "#ffffff", 0.6), 0.85) + shape(soft, mix(color, "#ffffff", 0.3), 0.8) + shape(dark, mix(color, INK, 0.4), 0.7)
    + line(edges, mix(color, "#ffffff", 0.75), 1.5, 0.8);
}

/* ---------- Kayali, Rihanna, Sarah Jessica Parker, Vera Wang, Victoria's Secret ---------- */

/** Kayali: a tinted slab with cut corners, a shoulder ring and a stone for a cap. */
const kayali = (color: string) => guess("The slab with cut corners and the jeweled cap were checked on two sister bottles; the tint of this one is from memory.", () => {
  const { shade } = paint(color);
  const soft = mix(color, "#ffffff", 0.35), deep = mix(color, shade, 0.45), ink = light(color) < 130 ? "#ffe9d6" : INK;
  return {
    body: mirrored([[22, -186, 2], [26, -174, 3], [44, -168, 4], [64, -146, 4], [64, -20, 4], [48, 0, 4]]), half: 64, top: -186, glass: color,
    behind: solid(box(25, -196, -182, 1), paint(deep), 25) + jewel(33, -248, -194, paint(mix(color, INK, 0.12))),
    front: pair([[44, -170], [66, -146], [54, -138], [38, -154]], mix(color, "#ffffff", 0.65), deep) + pair([[66, -146], [66, -20], [54, -28], [54, -138]], soft, deep) + pair([[66, -20], [48, 0], [40, -14], [54, -28]], mix(color, shade, 0.3), shade) + facet([[-48, 0], [48, 0], [40, -14], [-40, -14]], deep)
      + facet([[-38, -154], [4, -154], [-54, -58], [-54, -138]], "#ffffff", 0.22) + line("M-26 -122H26V-66H-26Z", ink, 2) + print(-108, [15, 15], ink, 8, 9) + print(-50, [18], ink, 3),
    shine: false,
  };
});

/** Rihanna's stiletto: a leaning heel of glass wound with ribbon, with a gold ring on the stopper. */
const stiletto = (glass: string, ribbon: string, thread: string) => guess("The stiletto heel, wound ribbon and gold ring are documented; the exact curve is from memory.", () => ({
  body: "M-46 -178Q-46 -188 -36 -188H44Q54 -188 53 -178C48 -126 36 -72 40 -6Q40 0 34 0H-22Q-28 0 -28 -6C-24 -76 -42 -122 -46 -178Z", half: 50, top: -188, glass,
  behind: solid(box(20, -200, -184, 1), GOLD, 20, 4) + place(solid(mirrored([[27, -252, 6], [31, -206, 2]]), paint(mix(glass, INK, 0.12)), 30) + solid(box(34, -212, -199, 2), GOLD, 34), 4, 0),
  front: shape("M20 -190C18 -120 10 -60 14 0H60V-190Z", mix(glass, INK, 0.25), 0.5) + line("M-60 -96L60 -128M-60 -66L60 -98M-60 -36L60 -68", ribbon, 14) + line("M-60 -86L60 -118M-60 -56L60 -88M-60 -26L60 -58", thread, 3)
    + print(-160, [24, 14], GOLD.shade, 5, 5, 2),
  shine: "M-33 -172L-29 -134",
}));

/** Bombshell: pink cut glass, a jeweled collar and a small gold plaque. */
const bombshell = (color: string) => guess("The gold plaque and jeweled collar are documented; the cut of the glass and the cap are from memory.", () => {
  const { lit, shade } = paint(color);
  return {
    body: mirrored([[42, -172, 3], [64, -152, 3], [64, -16, 3], [52, 0, 3]]), half: 64, top: -172, glass: color,
    behind: solid(box(20, -188, -168, 1), GOLD, 20) + solid(box(29, -250, -192, 3), CRYSTAL, 29) + facet([[-10, -250], [8, -250], [8, -192], [-10, -192]], "#ffffff", 0.7)
      + solid(box(35, -194, -181, 5), GOLD, 35) + [-24, -12, 0, 12, 24].map((x) => shape(circle(x, -187.5, 3.8), "#ffffff")).join(""),
    front: pair([[42, -172], [64, -152], [64, 0], [36, 0], [36, -146]], lit, mix(color, shade, 0.7)) + pair([[20, -172], [42, -172], [36, -146], [14, -146]], mix(color, "#ffffff", 0.75), mix(color, shade, 0.3))
      + facet([[-14, -146], [14, -146], [20, -172], [-20, -172]], lit) + facet([[-36, -146], [-12, -146], [-12, -14], [-36, -14]], "#ffffff", 0.22) + facet([[12, -146], [36, -146], [36, -14], [12, -14]], shade, 0.25)
      + facet([[-52, 0], [52, 0], [36, -14], [-36, -14]], shade, 0.6) + rect(-24, -98, 50, 34, shade) + solid(box(25, -100, -66, 2), GOLD, 40) + print(-91, [17, 10], INK, 5, 5),
    shine: false,
  };
});

/* ---------- Tom Ford ---------- */

const BROWN_GLASS = "#3a2a24";
const blend = (glass: string, note?: string) => privateBlend({ glass, plate: GOLD }, note);
const GLASS_NOTE = "The Private Blend bottle is certain; the color of this one's glass is from memory.";

/** Black Orchid's family: ribbed glass with arched shoulders, a slim neck, a tall domed cap and a square plate. */
const orchid = (glass: string, cap: Material, plate: Material, juice?: string, cord = false): Portrait => ({
  body: mirrored([[17, -184, 3], [19, -170, 10], [62, -148, 44], [62, 0, 9]]), half: 62, top: -184, glass, opacity: juice ? 0.92 : 1,
  inner: juice ? mirrored([[11, -176, 3], [13, -162, 8], [52, -140, 36], [52, -13, 5]]) : undefined, liquid: juice, fill: -140,
  behind: solid(box(18, -198, -180, 2), plate, 18) + solid(mirrored([[17, -262, 17], [18, -194, 2]]), cap, 18) + ribs(17, -250, -200, 6, cap.shade, 0.6),
  front: (juice ? "" : ribs(62, -160, 0, 16, mix(glass, "#ffffff", 0.35), 0.4)) + rect(-29, -84, 60, 58, INK, 0.35) + rect(-31, -87, 60, 58, plate.base) + facet([[-31, -87], [10, -87], [-31, -46]], plate.lit, 0.7) + rect(-31, -31, 60, 2, plate.shade) + print(-72, [20], INK, 4, 5, -1) + print(-61, [23, 12], INK, 3, 5, -1),
  over: cord ? line("M-19 -186H19M12 -186Q24 -176 20 -158M12 -186Q14 -172 10 -156", GOLD.base, 2.5) : undefined,
  shine: "M-49 -118V-92",
});

/** The Noir line: a dark block under a ribbed cap as wide as its shoulders. */
const noir = (glass: string, cap: Material, half: number, tall: number, radius: number, ink: string): Portrait => ({
  body: box(half, -tall, 0, radius, 6), half, top: -tall, glass,
  behind: solid(box(half - 14, -tall - 10, -tall + 8, 1), paint(mix(glass, INK, 0.3)), half - 14) + solid(box(half - 3, -tall - 62, -tall - 4, 5, 2), cap, half - 3) + ribs(half - 3, -tall - 58, -tall - 6, 20, cap.shade, 0.55),
  front: facet([[-half, -tall], [half * 0.1, -tall], [-half * 0.5, 0], [-half, 0]], "#ffffff", 0.09) + line(box(half - 11, -tall + 12, -12, 3), mix(glass, "#ffffff", 0.25), 1.5, 0.7) + print(-62, [30], ink, 6) + print(-49, [17], ink, 6) + print(-34, [22], ink, 3),
  shine: false,
});

/** Ombre Leather: a matte black column with a plain round cap and a leather label. */
const ombre = (glass: string, plate: string, ink: string): Portrait => ({
  body: box(62, -166, 0, 14, 7), half: 62, top: -166, glass,
  behind: solid(box(30, -180, -160, 2), paint(mix(glass, INK, 0.3)), 30) + solid(box(34, -250, -174, 5, 2), paint(glass), 34),
  front: rect(-62, -92, 124, 70, plate) + rect(-62, -93, 124, 2, mix(plate, "#ffffff", 0.35)) + rect(-62, -23, 124, 2, mix(plate, INK, 0.6)) + Array.from({ length: 16 }, (_, i) => rect(-56 + (i * 41) % 110, -88 + (i * 23) % 62, 5, 1.5, mix(plate, "#ffffff", 0.2), 0.6)).join("") + print(-74, [32], ink, 7) + print(-60, [40], ink, 6) + print(-42, [18], ink, 3),
  shine: "M-49 -140V-108",
});

/* ---------- Valentino ---------- */

/** Born in Roma: glass covered in pyramid studs, a studded black collar and a black leather label. `foot` is the color it fades to. */
const roma = (half: number, tall: number, round: number, top: string, middle: string, foot: string, ink: string): Portrait => {
  const tone = (from: number, to: number, rows: number, color: string) => rect(-half, from, 2 * half, to - from, color) + studs(half, from, to, 6, rows, mix(color, "#ffffff", 0.6), mix(color, INK, 0.45));
  const [label, high] = [-tall * 0.58, -tall * 0.79];
  return {
    body: mirrored([[24, -tall, 3], [half, -tall + 6, round], [half, 0, 9]]), half, top: -tall, glass: middle,
    behind: solid(box(27, -tall - 46, -tall - 14, 3), BLACK, 27) + shape(mirrored([[26, -tall - 18, 4], [36, -tall - 10, 3], [30, -tall + 4, 3]]), BLACK.base) + studs(33, -tall - 18, -tall + 2, 3, 1, BLACK.lit, BLACK.shade),
    front: tone(-tall, high, 2, top) + tone(high, label, 2, mix(top, middle, 0.6)) + tone(label + 38, label * 0.32, 1, middle) + tone(label * 0.32, 0, 2, foot) + rect(-half, label, 2 * half, 38, mix(middle, INK, 0.3)) + rect(-half + 10, label - 2, 2 * half - 20, 42, INK) + rect(-half + 10, label - 2, 2 * half - 20, 2, BLACK.lit) + print(label + 11, [half * 0.6], ink, 10) + print(label + 28, [half * 0.3], ink, 3),
    shine: false,
  };
};
const romaDonna = (top: string, middle: string, foot: string, ink: string) => known(() => roma(70, 158, 30, top, middle, foot, ink));
const romaUomo = (top: string, middle: string, foot: string, ink: string) => known(() => roma(60, 186, 52, top, middle, foot, ink));

/** Valentino Donna and Uomo: glass pressed all over with diamonds. */
const pressed = (half: number, top: number, glass: string, cap: Material, ring: Material) => known(() => ({
  body: box(half, top, 0, 9), half, top, glass,
  behind: solid(box(20, top - 14, top + 4, 1), ring, 20) + solid(box(32, top - 62, top - 12, 4, 2), cap, 32) + rect(-32, top - 16, 64, 4, ring.base),
  front: diamonds(half, top, 4, glass) + rect(-half, -9, 2 * half, 9, mix(glass, INK, 0.3), 0.6),
  shine: false,
}));

/* ---------- Versace ---------- */

/** Eros in another glass: the slab, the pressed Greek key and the tall cap stay the same. */
const eros = (glass: string, cap: Material, crown: Material, mark: string): Portrait => {
  const key = (x: number, y: number) => `M${x} ${y + 15}V${y}H${x + 16}V${y + 11}H${x + 6}V${y + 6}H${x + 11}`;
  const keys = [-74, -53, -32, -11, 10, 31, 52].map((x) => key(x, -146) + key(x, -24)).join("") + [-122, -98, -74, -50].map((y) => key(-74, y) + key(52, y)).join("");
  return {
    body: box(80, -156, 0, 7), half: 80, top: -156, glass,
    behind: solid(box(26, -166, -152, 2), crown, 26) + shape("M-20 -240Q0 -254 20 -240Z", crown.base) + line("M-14 -244Q0 -251 14 -244", crown.lit, 2) + solid(box(29, -240, -163, 4, 2), cap, 29) + rect(-29, -241, 58, 4, crown.base) + rect(-29, -166, 58, 4, crown.base),
    front: shape("M-80 -156H20L-80 -40Z", "#ffffff", 0.14) + rect(-80, -10, 160, 10, INK, 0.2) + line(keys, INK, 2.5, 0.35) + shape(circle(0, -88, 34), INK, 0.16) + line(circle(0, -88, 30), "#ffffff", 2, 0.4)
      + shape(polygon([[-13, -106, 8], [13, -106, 8], [15, -86, 6], [0, -66, 7], [-15, -86, 6]]), "#ffffff", 0.35) + sides((s) => line(`M${s * 13} -104Q${s * 25} -106 ${s * 23} -92Q${s * 29} -84 ${s * 20} -76M${s * 8} -110Q${s * 12} -118 ${s * 2} -116`, "#ffffff", 3, 0.35)) + print(-44, [30, 17], mark, 6, 4),
    shine: false,
  };
};

/** The Crystals: a squat, thick-walled bottle under a cut stone wider than itself. */
const crystal = (glass: string, juice: string, stone: Material, ink: string): Portrait => ({
  body: mirrored([[56, -124, 9], [66, -110, 8], [70, -14, 8], [62, 0, 6]]), half: 70, top: -124, inner: mirrored([[48, -114, 6], [55, -102, 6], [57, -20, 6]]), glass, opacity: 0.94, liquid: juice, fill: -98,
  behind: solid(box(20, -140, -118, 2), paint(mix(stone.base, "#c3c8d6", 0.5)), 20) + facet([[-50, -204], [50, -204], [84, -178], [84, -164], [52, -134], [-52, -134], [-84, -164], [-84, -178]], stone.base) + facet([[-50, -204], [-22, -204], [-36, -172], [-84, -178]], stone.lit) + facet([[-22, -204], [22, -204], [36, -172], [-36, -172]], mix(stone.base, stone.lit, 0.55)) + facet([[50, -204], [84, -178], [36, -172], [22, -204]], mix(stone.base, stone.shade, 0.35))
    + facet([[-84, -178], [-36, -172], [-26, -134], [-52, -134], [-84, -164]], mix(stone.base, stone.shade, 0.3)) + facet([[84, -178], [36, -172], [26, -134], [52, -134], [84, -164]], stone.shade) + facet([[-36, -172], [-12, -172], [-10, -134], [-26, -134]], stone.lit, 0.8) + solid(box(12, -190, -140, 3), paint(mix(stone.base, INK, 0.25)), 12),
  front: pair([[56, -126], [72, -110], [72, 0], [57, -18], [55, -102]], mix(glass, "#ffffff", 0.6), mix(glass, INK, 0.2), 0.7) + rect(-70, -13, 140, 3, "#ffffff", 0.7) + print(-66, [38], ink, 8) + print(-52, [26], ink, 3),
  shine: "M-46 -92V-52",
});

/** The women's Dylans: a low bowl on a foot, wide metal shoulders and an hourglass cap. */
const amphora = (glass: string, cap: Material, metal: Material) => known((): Portrait => ({
  body: curved([[24, -140], [40, -134], [84, -116], [92, -98], [84, -64], [58, -32], [38, -20], [40, -8], [42, 0]]), half: 92, top: -140, glass,
  behind: solid(curved([[62, -250], [52, -244], [30, -196], [26, -180], [34, -164], [34, -132]]), cap, 48) + shape(oval(0, -249, 50, 5), cap.lit) + solid(box(33, -172, -160, 4), metal, 33) + solid(circle(0, -252, 8), metal, 8),
  front: clipped("M-100 -150H100V-100Q0 -88 -100 -100Z", solid("M-100 -150H100V-80H-100Z", metal, 88)) + line("M-100 -101Q0 -89 100 -101", metal.shade, 2) + shape("M-90 -92Q-60 -86 -50 -86C-48 -50 -30 -30 -20 -20H-40C-70 -30 -90 -66 -90 -92Z", "#ffffff", 0.28)
    + shape(circle(0, -78, 17), metal.shade) + shape(circle(-1, -79, 15), metal.base) + shape(polygon([[-7, -88, 4], [6, -88, 4], [6, -76, 4], [-1, -68, 3], [-8, -76, 4]]), metal.lit) + rect(-60, -20, 120, 2.5, "#ffffff", 0.5) + rect(-60, -8, 120, 8, metal.base),
  shine: false,
}));

/** Pour Homme and its sisters: a block of thick glass, a steel neck, a wide steel cap and a round medal. */
const column = (glass: string, juice: string | undefined, cap: Material, ink: string, half = 58): Portrait => ({
  body: box(half, -158, 0, 5, 4), half, top: -158, glass, opacity: juice ? 0.92 : 1, inner: juice ? box(half - 9, -150, -20, 9, 14) : undefined, liquid: juice, fill: -134,
  behind: solid(box(28, -184, -154, 1), cap, 28) + rect(-28, -166, 56, 2, cap.shade) + solid(box(24, -190, -182, 1), paint(cap.shade), 24) + solid(mirrored([[41, -230, 3], [38, -209, 14], [41, -188, 3]]), cap, 41),
  front: seal(-72, 25, cap) + print(-36, [28, 17], ink, 4, 5) + rect(-half, -14, 2 * half, 3, "#ffffff", 0.5) + facet([[-half, -158], [-half + 9, -150], [-half + 9, -20], [-half, 0]], "#ffffff", 0.4),
  shine: `M${-half + 18} -124V-88`,
});

/* ---------- Viktor&Rolf ---------- */

/** Flowerbomb: an egg of cut glass with a pale plate, a slim cap and a wax seal hanging from the neck. */
const flowerbomb = (glass: string, plate: string, cap: Material, note?: string): Drawing => ({ sure: !note, note, draw: () => {
  const [pale, deep] = [mix(glass, "#ffffff", 0.5), mix(glass, INK, 0.3)];
  return {
    body: mirrored([[26, -186, 4], [52, -170, 4], [82, -118, 6], [82, -72, 6], [58, -18, 5], [38, 0, 4]]), half: 82, top: -186, glass,
    behind: solid(box(21, -200, -182, 1), cap, 21) + solid(box(26, -258, -198, 5, 2), cap, 26) + rect(-26, -206, 52, 2.5, cap.shade),
    front: pair([[26, -186], [52, -170], [38, -124], [18, -130]], mix(glass, "#ffffff", 0.65), deep) + pair([[52, -170], [84, -118], [54, -112], [38, -124]], pale, mix(glass, INK, 0.18)) + pair([[84, -118], [84, -72], [54, -76], [54, -112]], mix(glass, "#ffffff", 0.25), deep) + pair([[84, -72], [58, -18], [38, -62], [54, -76]], pale, mix(glass, INK, 0.4)) + pair([[58, -18], [38, 0], [18, -56], [38, -62]], glass, deep) + facet([[-18, -130], [18, -130], [26, -186], [-26, -186]], mix(glass, "#ffffff", 0.3)) + facet([[-18, -56], [18, -56], [38, 0], [-38, 0]], mix(glass, INK, 0.12))
      + rect(-34, -122, 68, 62, plate) + line("M-34 -122H34V-60H-34Z", pale, 2) + print(-106, [24, 24], INK, 4, 6) + print(-84, [18], INK, 3),
    over: line("M18 -194Q44 -202 58 -188", BLACK.base, 3) + shape(polygon([[50, -194, 6], [66, -200, 7], [80, -190, 7], [82, -174, 7], [70, -162, 7], [54, -165, 7], [46, -178, 7]]), BLACK.base) + line(circle(65, -180, 9.5), BLACK.lit, 2),
    shine: false,
  };
} });

/* ---------- Yves Saint Laurent ---------- */

/** Libre: a tall clear block, a black cap cut on a slant, and gold bars crossing the lower half. */
const libre = (juice: string): Portrait => ({
  body: box(56, -178, 0, 5), half: 56, top: -178, inner: box(46, -170, -20, 8, 12), glass: "#f7f1ea", opacity: 0.92, liquid: juice, fill: -160,
  behind: solid(box(25, -198, -174, 1), GOLD, 25) + ribs(25, -196, -178, 10, GOLD.shade, 0.6) + solid("M-27 -196V-256L27 -240V-196Z", BLACK, 27) + facet([[-27, -256], [27, -240], [27, -232], [-27, -247]], BLACK.lit),
  front: rect(-56, -14, 112, 3, "#ffffff", 0.8),
  over: [[GOLD.shade, 9], [GOLD.base, 6.5], [GOLD.lit, 1.8]].map(([color, width]) => line("M-62 -84V-28M-62 -76L60 -30M-62 -44L58 -76M-26 -34C-34 -70 0 -92 18 -70C32 -50 14 -32 2 -40", color as string, width as number)).join(""),
  shine: "M-40 -146V-104",
});

/** Black Opium: a square glittering flask with a round window and a ball for a cap. */
const opiumFlask = (glass: string, spark: string, disc: string, ink: string): Portrait => ({
  body: mirrored([[26, -160, 3], [76, -156, 9], [74, -82, 40], [76, 0, 8]]), half: 76, top: -160, glass,
  behind: solid(box(21, -190, -154, 2), BLACK, 21) + rect(-21, -172, 42, 2, BLACK.lit) + solid("M-24 -188C-34 -212 -26 -240 0 -240C26 -240 34 -212 24 -188Z", BLACK, 28),
  front: Array.from({ length: 56 }, (_, i) => rect(-74 + (i * 37) % 149, -6 - (i * i * 11 + i * 23) % 150, i % 3 ? 2.5 : 4, i % 3 ? 2.5 : 4, spark, i % 4 ? 0.55 : 0.95)).join("") + shape(circle(0, -80, 41), BLACK.shade) + shape(circle(0, -80, 37), GOLD.shade) + shape(circle(0, -80, 35), disc) + shape("M-35 -80A35 35 0 0 1 10 -113L-28 -59A35 35 0 0 1 -35 -80Z", "#ffffff", 0.22) + print(-96, [21, 25], ink, 7, 5) + print(-70, [17], ink, 3),
  shine: "M-62 -140V-112",
});

/** L'Homme: a glass tumbler under a cap like a huge hexagonal nut. */
const nut = (glass: string, juice: string | undefined, cap: Material, ink: string): Portrait => ({
  body: box(62, -152, 0, 14, 24), half: 62, top: -152, glass, opacity: juice ? 0.9 : 1, inner: juice ? box(53, -144, -20, 10, 20) : undefined, liquid: juice, fill: -138,
  behind: solid(box(40, -168, -146, 1), paint(cap.shade), 40) + facet([[-72, -232], [72, -232], [72, -164], [-72, -164]], cap.base) + facet([[-72, -232], [-36, -232], [-36, -164], [-72, -164]], cap.lit) + facet([[36, -232], [72, -232], [72, -164], [36, -164]], cap.shade) + rect(-72, -167, 144, 3, cap.shade) + rect(-72, -232, 144, 2.5, "#ffffff", 0.4),
  front: print(-104, [36], ink, 8) + print(-89, [28], ink, 5) + print(-54, [18], ink, 3) + rect(-62, -14, 124, 3, "#ffffff", 0.5), shine: "M-48 -130V-96",
});

/** Y: a glass block with a metal plate let into its right side, under a knurled black cap. */
const yBlock = (glass: string, bands: readonly string[], plate: Material, ink: string): Portrait => ({
  body: box(60, -182, 0, 5), half: 60, top: -182, glass,
  behind: solid(box(27, -196, -178, 1), STEEL, 27) + solid(box(32, -256, -194, 4, 2), BLACK, 32) + ribs(32, -250, -198, 12, BLACK.lit, 0.35),
  front: bands.map((color, i) => rect(-60, -182 + (182 / bands.length) * i, 120, 182 / bands.length + 1, color)).join("") + line(box(50, -172, -14, 7), "#ffffff", 2.5, 0.35) + rect(-60, -10, 120, 10, "#ffffff", 0.25)
    + rect(-34, -142, 100, 28, mix(plate.shade, INK, 0.4)) + rect(-34, -142, 100, 25, plate.base) + rect(-34, -142, 100, 3, plate.lit) + print(-132, [32], ink, 5, 5, 12),
  shine: "M-47 -106V-50",
});

/** Kouros: a white (or black) slab with a wide steel shoulder and cap. */
const kouros = (slab: string, letters: string): Portrait => ({
  body: mirrored([[30, -190, 3], [32, -180, 3], [60, -176, 7], [60, 0, 5]]), half: 60, top: -190, glass: slab,
  behind: solid(box(33, -204, -184, 3), STEEL, 33) + solid(mirrored([[34, -250, 4], [29, -228, 14], [33, -200, 3]]), STEEL, 34) + rect(-33, -206, 66, 2.5, STEEL.shade),
  front: rect(-60, -178, 120, 2, STEEL.base) + print(-136, [38], letters, 11) + print(-34, [26, 16], letters, 3, 5) + line("M-52 -168V-8M52 -168V-8", mix(slab, INK, 0.2), 1.5, 0.6),
  shine: "M-45 -112V-60",
});

/** Rive Gauche: a metal canister with flat bands of color. */
const canister = (bands: readonly (readonly [tall: number, color: string])[]): Portrait => {
  let y = -214;
  return {
    body: box(47, -214, 0, 5), half: 47, top: -214, glass: bands[0][1],
    behind: solid(box(42, -240, -208, 4, 1), STEEL, 42) + rect(-42, -220, 84, 2.5, STEEL.shade),
    front: bands.map(([tall, color]) => { const band = rect(-47, y, 94, tall, color); y += tall; return band; }).join("") + rect(24, -214, 23, 214, INK, 0.3) + rect(-36, -214, 7, 214, "#ffffff", 0.35) + print(-104, [27, 16], PAPER, 6, 6),
    shine: false,
  };
};

const myslf = (mark: string): Portrait => ({
  body: mirrored([[24, -200, 2], [44, -196, 6], [44, 0, 4]]), half: 44, top: -200, glass: "#1a171e",
  behind: solid(box(20, -208, -194, 1), paint("#0f0a13"), 20) + solid(box(25, -260, -205, 3), BLACK, 25),
  front: facet([[-44, -200], [-34, -190], [-34, -12], [-44, 0]], "#5d5566") + facet([[44, -200], [34, -190], [34, -12], [44, 0]], "#09060c") + rect(-34, -60, 68, 48, "#4b4552", 0.45) + rect(-34, -12, 68, 2, "#77707f") + print(-142, [11, 15, 11], mark, 8, 6),
  shine: false,
});

export const iconsD: Drawings = {
  "kayali-citrus-08-edp": kayali("#f0cd55"),
  "kayali-deja-vu-white-flower-57-edp": kayali("#efe2c6"),
  "kayali-eden-juicy-apple-01-edp": kayali("#c8283a"),
  "kayali-eden-sparkling-lychee-39-edp": kayali("#f08fac"),
  "kayali-elixir-11-edp": kayali("#d84a58"),
  "kayali-invite-only-amber-23-edp": kayali("#a8602c"),
  "kayali-lovefest-burning-cherry-48-edp": kayali("#9c1830"),
  "kayali-musk-12-edp": kayali("#e9dccf"),
  "kayali-the-wedding-silk-santal-36-edp": kayali("#f1eadc"),
  "kayali-utopia-vanilla-coco-21-edp": kayali("#efc78f"),
  "kayali-vanilla-28-edp": kayali("#d9a566"),
  "kayali-vanilla-candy-rock-sugar-42-edp": kayali("#f29cc2"),
  "kayali-yum-boujee-marshmallow-81-edp": kayali("#f7b4cd"),
  "kayali-yum-pistachio-gelato-33-edp": kayali("#a5cc93"),

  "rihanna-rebl-fleur-edp": stiletto("#f2b592", "#211a26", "#e8793a"),
  "rihanna-nude-edp": stiletto("#f0cdb8", "#c99a80", "#fff0e4"),

  // A glass egg of blush juice, tied at the neck with ribbon.
  "sarah-jessica-parker-lovely-edp": guess("The rounded blush bottle and silver cap are documented; the ribbon's color is from memory.", () => ({
    body: curved([[18, -190], [22, -182], [52, -160], [75, -108], [72, -52], [54, -12], [38, 0]]), half: 76, top: -190,
    inner: curved([[12, -180], [40, -154], [62, -106], [60, -56], [44, -24], [30, -16]]), glass: "#fdeeea", opacity: 0.92, liquid: "#f2bdb5", fill: -146,
    behind: solid(box(17, -204, -186, 1), STEEL, 17) + solid(box(21, -252, -202, 7, 2), STEEL, 21),
    front: print(-92, [28, 16], "#7d4a4a", 5, 6),
    over: shape(polygon([[0, -190, 2], [-38, -206, 6], [-36, -176, 6]]), "#5b4c56") + shape(polygon([[0, -190, 2], [38, -206, 6], [36, -176, 6]]), "#403440")
      + shape(polygon([[-3, -190, 1], [-20, -150, 1], [-10, -152, 1], [3, -188, 1]]), "#5b4c56") + shape(polygon([[3, -190, 1], [18, -146, 1], [8, -150, 1], [-3, -188, 1]]), "#403440") + shape(circle(0, -190, 6.5), "#76656f"),
    shine: "M-60 -112V-72",
  })),

  // A purple glass heart wearing a gold crown.
  "vera-wang-princess-edt": known(() => {
    const heart = "M-12 0C-40 -26 -94 -62 -94 -116C-94 -152 -68 -172 -42 -172C-20 -172 -6 -162 0 -148C6 -162 20 -172 42 -172C68 -172 94 -152 94 -116C94 -62 40 -26 12 0Z";
    const crown = polygon([[-31, -178, 2], [-45, -234, 2], [-24, -212, 1], [-20, -248, 2], [-6, -216, 1], [0, -258, 2], [6, -216, 1], [20, -248, 2], [24, -212, 1], [45, -234, 2], [31, -178, 2]]);
    return {
      body: heart, half: 94, top: -172, glass: "#8d58c4",
      behind: solid(box(17, -182, -140, 1), GOLD, 17) + solid(crown, GOLD, 40) + [[-44, -234], [-20, -248], [0, -258], [20, -248], [44, -234]].map(([x, y], i) => shape(circle(x, y, 5), i % 2 ? "#f29cc2" : "#ffffff")).join("")
        + rect(-32, -187, 64, 9, GOLD.shade) + [-20, -7, 6, 19].map((x, i) => shape(circle(x, -182.5, 3.5), i % 2 ? "#ffffff" : "#c79af0")).join(""),
      front: facet([[-94, -116], [-68, -166], [-42, -138], [-60, -104]], "#d9bdf5") + facet([[-68, -166], [-42, -174], [-12, -168], [0, -148], [-42, -138]], "#c39be9") + facet([[0, -148], [42, -138], [68, -166], [42, -176], [12, -168]], "#b283df")
        + facet([[94, -116], [68, -166], [42, -138], [60, -104]], "#7340aa") + facet([[-94, -116], [-60, -104], [0, -34], [0, 0], [-60, -46]], "#a573d6") + facet([[94, -116], [60, -104], [0, -34], [0, 0], [60, -46]], "#5d3090")
        + facet([[-42, -138], [0, -148], [0, -100], [-60, -104]], "#ffffff", 0.22) + print(-98, [30, 18], "#f4e9ff", 6, 6),
      shine: false,
    };
  }),

  "victorias-secret-bombshell-edp": bombshell("#f27fa2"),
  "victorias-secret-bombshell-intense-edp": bombshell("#d3203a"),

  "tom-ford-cafe-rose-edp": blend("#f0a3b4"),
  "tom-ford-champaca-absolute-edp": blend(BROWN_GLASS),
  "tom-ford-noir-de-noir-edp": blend(BROWN_GLASS),
  "tom-ford-tobacco-oud-edp": blend(BROWN_GLASS),
  "tom-ford-tuscan-leather-edp": blend(BROWN_GLASS),
  "tom-ford-vanille-fatale-edp": blend(BROWN_GLASS),
  "tom-ford-plum-japonais-edp": blend("#241d22", GLASS_NOTE),
  "tom-ford-ebene-fume-edp": blend("#1d1a1f"),
  "tom-ford-fucking-fabulous-edp": blend("#1d1a1f"),
  "tom-ford-italian-cypress-edp": blend("#33473a"),
  "tom-ford-cherry-smoke-edp": blend("#4f0f1e"),
  "tom-ford-electric-cherry-edp": blend("#ec3f83"),
  "tom-ford-jasmin-rouge-edp": blend("#a01c28", GLASS_NOTE),
  "tom-ford-rose-prick-edp": blend("#f2a6bf"),
  "tom-ford-fleur-de-portofino-edp": privateBlend({ glass: "#2f97c0", plate: paint("#e6eef2"), ink: "#0e4d68" }, "Blue glass is documented; the color of the plate is from memory."),
  "tom-ford-mandarino-di-amalfi-edp": privateBlend({ glass: "#2f97c0", plate: paint("#e6eef2"), ink: "#0e4d68" }, "Blue glass is documented; the color of the plate is from memory."),
  "tom-ford-oud-minerale-edp": blend("#4a7a84", GLASS_NOTE),
  "tom-ford-myrrhe-mystere-edp": blend("#b08a5a", GLASS_NOTE),
  "tom-ford-soleil-blanc-edp": blend("#f6f2ea"),
  "tom-ford-soleil-neige-edp": privateBlend({ glass: "#eef2f6", plate: STEEL }),
  "tom-ford-soleil-brulant-edp": blend("#cf9c3c"),
  "tom-ford-vanilla-sex-edp": blend("#f0e0c6"),
  "tom-ford-santal-blush-edp": blend("#f4efe8", GLASS_NOTE),
  "tom-ford-white-suede-edp": blend("#f4efe8", GLASS_NOTE),
  "tom-ford-ombre-leather-edp": known(() => ombre("#38363a", "#2b292d", "#e9e6e2")),
  "tom-ford-ombre-leather-parfum": guess("Same column in glossier black; only its foot was seen.", () => ombre("#17141a", "#241f22", "#e9e6e2")),
  "tom-ford-black-orchid-parfum": guess("The arched bottle is the line's; the all-gold finish is from memory.", () => orchid("#c1923a", GOLD, GOLD)),
  "tom-ford-velvet-orchid-edp": known(() => orchid("#3f1526", paint("#33141f"), GOLD, undefined, true)),
  "tom-ford-white-patchouli-edp": known(() => orchid("#f3efe4", paint("#f6f3ea"), GOLD, undefined, true)),
  "tom-ford-grey-vetiver-edp": known(() => orchid("#e9eeec", STEEL, STEEL, "#dfe5dc")),
  "tom-ford-noir-extreme-edp": known(() => noir("#2e1c14", GOLD, 74, 126, 4, GOLD.lit)),
  "tom-ford-noir-edp": known(() => noir("#261a1c", paint("#33252a"), 70, 132, 4, PAPER)),
  "tom-ford-noir-pour-femme-edp": known(() => noir("#1f191c", GOLD, 60, 168, 14, GOLD.lit)),
  "tom-ford-tom-ford-for-men-edt": known(() => orchid("#fbf3da", { base: "#e9dcc4", lit: "#ffffff", shade: "#bca988" }, GOLD, "#f0d674")),

  "valentino-donna-born-in-roma-coral-fantasy-edp": romaDonna("#f8b48c", "#f7a97c", "#fbd9c4", "#f2a07a"),
  "valentino-donna-born-in-roma-intense-edp": romaDonna("#4a1520", "#8f1f34", "#7a1a2c", "#e88a94"),
  "valentino-donna-born-in-roma-yellow-dream-edp": romaDonna("#f8f0c4", "#f6e48a", "#f4f0de", "#f0d94c"),
  "valentino-uomo-born-in-roma-coral-fantasy-edt": romaUomo("#4a1c1c", "#e8725a", "#e4dedd", "#f07a58"),
  "valentino-uomo-born-in-roma-yellow-dream-edt": romaUomo("#dcd6c8", "#efe4b4", "#e6e2da", "#e4dc3c"),
  "valentino-uomo-born-in-roma-intense-edp": romaUomo("#29242c", "#e2486a", "#d9d6da", "#f2a0b8"),
  "valentino-donna-edp": pressed(68, -146, "#f7d9c8", BLACK, GOLD),
  "valentino-uomo-edt": pressed(62, -178, "#cf9c62", BLACK, STEEL),
  "valentino-uomo-intense-edp": pressed(62, -178, "#38302f", BLACK, STEEL),
  // A cream moon flask with three flowers at the shoulder.
  "valentino-valentina-edp": known(() => ({
    body: "M-46 0A84 84 0 1 1 46 0Z", half: 84, top: -154, inner: "M-38 -14A68 68 0 1 1 38 -14Z", glass: "#fbeadb", opacity: 0.94, liquid: "#efc9a4", fill: -122,
    behind: solid(box(19, -172, -146, 1), GOLD, 19) + solid(box(26, -218, -168, 8, 2), paint("#efd9c8"), 26),
    front: print(-66, [28, 16], "#8a5a40", 5, 6),
    over: flower(-22, -146, 25, "#fff6ea", "#dba53a") + flower(23, -139, 24, "#f2a7b0", "#fffaf0") + flower(54, -110, 22, "#fbdccb", "#dba53a"),
    shine: "M-68 -84V-56",
  })),
  // A pink flask pressed into one open rose, with a black cap.
  "valentino-rockn-rose-edp": guess("The rose in pink glass is remembered, not confirmed; so is the black cap.", () => {
    const petal = (turn: number, reach: number, color: string) => place(shape(oval(0, -reach, reach * 0.72, reach * 0.62), color), 0, -80, turn);
    return {
      body: "M-40 0A86 86 0 1 1 40 0Z", half: 86, top: -162, glass: "#ee93a8",
      behind: solid(box(18, -178, -154, 1), STEEL, 18) + jewel(32, -228, -176, BLACK),
      front: [0, 72, 144, 216, 288].map((turn, i) => petal(turn, 54, i % 2 ? "#f6b3c2" : "#e67f98")).join("") + [36, 108, 180, 252, 324].map((turn, i) => petal(turn, 34, i % 2 ? "#f9c9d3" : "#ef9aae")).join("")
        + shape(circle(0, -80, 24), "#d8637f") + line("M-14 -80A14 14 0 0 1 12 -88A18 18 0 0 1 8 -64A12 12 0 0 1 -6 -72A8 8 0 0 1 4 -80", "#fbd3dc", 4),
      shine: false,
    };
  }),

  "versace-eros-edp": known(() => eros("#176f78", paint("#1d5f78"), GOLD, GOLD.lit)),
  "versace-eros-parfum": known(() => eros("#166d94", paint("#155a80"), GOLD, "#f0d24c")),
  "versace-eros-flame-edp": known(() => eros("#8f1420", paint("#8a1a20"), GOLD, "#f0b4a4")),
  "versace-eros-energy-edp": known(() => eros("#ecc81c", paint("#7a4a2c"), paint("#a8693b"), "#7a4a12")),
  "versace-eros-pour-femme-edp": guess("The round clear flask with a gold medal is remembered and only partly seen.", () => ({
    body: "M-36 0A78 78 0 1 1 36 0Z", half: 78, top: -147, inner: "M-30 -12A66 66 0 1 1 30 -12Z", glass: "#fbf4e6", opacity: 0.92, liquid: "#f3deb4", fill: -124,
    behind: solid(box(20, -164, -140, 1), GOLD, 20) + solid(box(31, -216, -160, 5, 2), GOLD, 31) + meander(31, -176, GOLD.shade),
    front: seal(-84, 36, GOLD) + print(-38, [30, 18], "#8f5a12", 5, 5), shine: "M-62 -90V-58",
  })),
  "versace-bright-crystal-absolu-edp": known(() => crystal("#fbb6d4", "#ee4f97", paint("#f29ac4"), PAPER)),
  "versace-crystal-noir-edt": known(() => crystal("#7a5560", "#4a2430", BLACK, "#e8cfc8")),
  "versace-yellow-diamond-edt": guess("The bottle and wide stone are the line's; the pale yellow of the stone is from memory.", () => crystal("#fbf3c4", "#f2dc52", paint("#f4e79a"), INK)),
  "versace-dylan-blue-pour-femme-edp": amphora("#1f3580", { base: "#e6c88a", lit: "#fff0c8", shade: "#b08a48" }, GOLD),
  "versace-dylan-turquoise-edt": amphora("#7fd6ea", { base: "#e6d3a4", lit: "#fff6dc", shade: "#b39a62" }, paint("#d9bd7c")),
  "versace-dylan-purple-edp": amphora("#a11fc0", { base: "#d9cdc4", lit: "#ffffff", shade: "#8f827c" }, paint("#d2beb0")),
  "versace-pour-homme-edt": known(() => column("#eef3f7", "#d3e3f0", STEEL, INK)),
  "versace-pour-homme-oud-noir-edp": guess("Black glass and gold medal on the house block; the finish of the cap is from memory.", () => column("#1c181f", undefined, GOLD, GOLD.base)),
  "versace-man-eau-fraiche-edt": known(() => ({
    body: `M-66 -246H66${"a7 7 0 0 1 0 13.6".repeat(18)}H-66${"a7 7 0 0 1 0 -13.6".repeat(18)}Z`, half: 66, top: -248, inner: mirrored([[54, -158, 6], [50, -90, 30], [54, -16, 10]]), glass: "#a9dcf4", opacity: 0.94, liquid: "#d3f0fb", fill: -140,
    front: shape(box(54, -238, -178, 8), "#eef9fe", 0.85) + solid(box(15, -222, -176, 2), STEEL, 15) + solid(box(22, -198, -174, 2), STEEL, 22) + rect(-74, -176, 148, 11, "#3a4a60") + rect(-74, -165, 148, 3, "#ffffff", 0.7) + rect(-20, -168, 40, 30, STEEL.base) + rect(-20, -168, 40, 3, STEEL.lit) + rect(-20, -140, 40, 2, STEEL.shade) + print(-158, [14, 8], INK, 4, 4) + print(-116, [34], "#3a5a78", 6),
    shine: "M-42 -108V-52",
  })),
  "versace-versense-edt": known(() => column("#eff6dc", "#d3e79a", STEEL, "#5b7a34", 68)),
  // A little soda bottle in blue glass.
  "versace-blue-jeans-edt": known(() => ({
    body: curved([[17, -222], [18, -204], [28, -176], [44, -144], [47, -112], [39, -78], [42, -40], [46, -10], [43, 0]]), half: 47, top: -222, glass: "#2f6fc4",
    behind: solid(box(19, -236, -214, 3), BLACK, 19) + solid(mirrored([[17, -264, 8], [25, -248, 5], [19, -230, 3]]), BLACK, 25),
    front: ribs(47, -72, -14, 7, "#8fbbee", 0.6) + ribs(40, -190, -146, 7, "#8fbbee", 0.45) + shape("M-50 -136H50V-84H-50Z", "#255cab") + rect(-50, -138, 100, 3, "#a9cdf5") + rect(-50, -84, 100, 3, "#a9cdf5") + seal(-111, 20, GOLD),
    shine: false,
  })),

  "viktor-and-rolf-flowerbomb-nectar-edp": flowerbomb("#ee9a86", "#fbd9cc", paint("#e8b4a4"), "The cut-glass egg and seal are right; the amber pink of this edition is from memory."),
  "viktor-and-rolf-flowerbomb-ruby-orchid-edp": flowerbomb("#ea1f66", "#f9b9cf", paint("#f4b3c0")),
  "viktor-and-rolf-spicebomb-infrared-edt": known(() => grenade("#c8222e", "#7a0f1c", "#e2473f", BLACK, "#f4c4bc", STEEL.base)),
  "viktor-and-rolf-spicebomb-night-vision-edt": known(() => grenade("#1d6b3a", "#0f2a1c", "#3f9a5a", BLACK, "#cfe3d4", STEEL.base)),
  // The bottle is a bow: two faceted loops of pink glass and a black seal on the knot.
  "viktor-and-rolf-bonbon-edp": known(() => ({
    body: mirrored([[24, -136, 4], [90, -174, 10], [101, -158, 8], [101, -14, 8], [86, 0, 8], [24, -30, 4]]), half: 101, top: -174, glass: "#f285ad",
    behind: solid(box(15, -160, -130, 1), STEEL, 15) + solid(box(23, -206, -156, 4, 2), BLACK, 23) + rect(-23, -164, 46, 2.5, BLACK.lit),
    front: pair([[24, -136], [90, -176], [101, -158], [62, -118]], "#fbc6d9", "#ee7ba6") + pair([[104, -160], [104, -12], [76, -52], [62, -118]], "#f59abc", "#c04a7c") + pair([[104, -12], [86, 2], [24, -30], [76, -52]], "#e06a98", "#a83868")
      + pair([[62, -118], [76, -52], [24, -72], [24, -98]], "#fbb7cf", "#dd6595") + pair([[24, -136], [62, -118], [24, -98]], "#ffe0ea", "#f08fb3") + pair([[24, -72], [76, -52], [24, -30]], "#e97ca5", "#b9446f")
      + facet([[-24, -140], [24, -140], [28, -84], [24, -24], [-24, -24], [-28, -84]], "#f8a5c4") + facet([[4, -140], [24, -140], [28, -84], [24, -24], [4, -24]], "#d9608f") + facet([[-24, -140], [-14, -140], [-18, -84], [-14, -24], [-24, -24], [-28, -84]], "#ffdbe7"),
    over: shape(polygon([[-17, -102, 8], [3, -106, 8], [19, -98, 8], [20, -76, 8], [6, -63, 8], [-14, -65, 8], [-21, -84, 8]]), BLACK.base) + line(circle(0, -84, 12), BLACK.lit, 2.5),
    shine: false,
  })),
  // A fortune teller's ball of violet juice on a gold stand, with an amethyst on top.
  "viktor-and-rolf-good-fortune-edp": known(() => ({
    body: circle(0, -99, 80), half: 80, top: -179, inner: circle(0, -101, 64), glass: "#e9dcf6", opacity: 0.9, liquid: "#9a62cc", fill: -150,
    behind: solid(box(20, -196, -170, 1), GOLD, 20) + jewel(37, -252, -194, paint("#8e55c4")) + solid(box(26, -198, -190, 2), GOLD, 26),
    front: facet([[-54, -128], [-22, -158], [0, -158], [-60, -88]], "#ffffff", 0.3) + print(-108, [31, 19], "#fff0c8", 6, 6),
    over: solid(mirrored([[43, -30, 2], [56, -10, 3], [56, 0, 3]]), GOLD, 54) + rect(-54, -12, 108, 2.5, GOLD.shade),
    shine: "M-69 -118V-84",
  })),

  "yves-saint-laurent-libre-intense-edp": known(() => libre("#f0962a")),
  "yves-saint-laurent-libre-le-parfum-parfum": known(() => libre("#c2431f")),
  "yves-saint-laurent-black-opium-over-red-edp": known(() => opiumFlask("#5f0d14", "#a82a30", "#3a0a10", "#f0b4a4")),
  "yves-saint-laurent-black-opium-le-parfum-parfum": guess("The glitter flask is certain; the darker copper of the window is from memory.", () => opiumFlask("#1d1722", "#8f8598", "#c98a5e", INK)),
  "yves-saint-laurent-la-nuit-de-lhomme-bleu-electrique-edt": guess("The tumbler and hexagonal cap are right; the exact blue is from memory.", () => nut("#1f49b4", undefined, { base: "#2c2a35", lit: "#5d5a6a", shade: "#121018" }, "#e6ecfa")),
  "yves-saint-laurent-la-nuit-de-lhomme-le-parfum-edp": known(() => nut("#201c20", undefined, { base: "#2c2a2c", lit: "#57535a", shade: "#121012" }, "#d5dae2")),
  "yves-saint-laurent-lhomme-edt": known(() => nut("#eff2ee", "#e8e29a", { base: "#4a484d", lit: "#8d8a92", shade: "#252328" }, "#5b5a4a")),
  "yves-saint-laurent-lhomme-ultime-edp": guess("The tumbler and hexagonal cap are shared by the line; the smoky tint is from memory.", () => nut("#c9c9c6", "#b3a27e", { base: "#5f626b", lit: "#a9adb8", shade: "#34363e" }, INK)),
  "yves-saint-laurent-y-edt": known(() => yBlock("#a9cdea", ["#c5def2", "#a4c9e8", "#86b4de", "#a9cdea"], STEEL, INK)),
  "yves-saint-laurent-y-le-parfum-parfum": known(() => yBlock("#101c30", ["#0f1a2c", "#101d33", "#12213a"], STEEL, INK)),
  "yves-saint-laurent-kouros-edt": known(() => kouros("#fbfaf7", "#4a5f95")),
  "yves-saint-laurent-body-kouros-edt": known(() => kouros("#221d26", STEEL.base)),
  "yves-saint-laurent-rive-gauche-edt": known(() => canister([[34, "#2147a8"], [16, STEEL.base], [24, "#17131c"], [82, "#2147a8"], [24, "#17131c"], [16, STEEL.base], [18, "#2147a8"]])),
  "yves-saint-laurent-rive-gauche-pour-homme-edt": known(() => canister([[34, "#4a4850"], [16, "#a8703a"], [24, "#17131c"], [82, "#4a4850"], [24, "#17131c"], [16, "#a8703a"], [18, "#4a4850"]])),
  "yves-saint-laurent-myslf-edp": known(() => myslf("#6a6272")),
  "yves-saint-laurent-myslf-le-parfum-parfum": known(() => myslf("#3a3440")),
  // Thick clear glass around pink juice, a clear cap, and a loose black bow tied at the neck.
  "yves-saint-laurent-mon-paris-edp": known(() => ({
    body: mirrored([[34, -146, 4], [80, -130, 30], [80, -18, 14], [64, 0, 6]]), half: 80, top: -146, inner: mirrored([[28, -136, 4], [67, -120, 24], [67, -24, 14]]), glass: "#f3eef2", opacity: 0.92, liquid: "#f3b9cf", fill: -112,
    behind: solid(box(32, -222, -150, 6, 2), { base: "#e9eef4", lit: "#ffffff", shade: "#bfc9d6" }, 32) + solid(box(9, -204, -160, 2), STEEL, 9) + solid(box(18, -160, -140, 1), GOLD, 18),
    front: facet([[80, -130], [80, -18], [64, 0], [60, -30], [62, -110]], "#ffffff", 0.35) + facet([[-80, -130], [-80, -18], [-64, 0], [-60, -30], [-62, -110]], "#ffffff", 0.6) + rect(-80, -14, 160, 3, "#ffffff", 0.8) + print(-40, [34, 20], INK, 6, 5),
    over: rect(-34, -160, 68, 16, BLACK.base) + shape("M0 -152C-22 -176 -56 -172 -56 -150C-56 -128 -22 -130 0 -152Z", BLACK.base) + shape("M0 -152C22 -176 56 -172 56 -150C56 -128 22 -130 0 -152Z", BLACK.shade) + line("M-46 -154C-34 -160 -20 -158 -8 -152M46 -154C34 -160 20 -158 8 -152", BLACK.lit, 2)
      + shape("M-6 -150L-42 -72L-26 -80L-14 -66L4 -150Z", BLACK.base) + shape("M6 -150L42 -72L26 -80L14 -66L-4 -150Z", BLACK.shade) + shape(polygon([[-9, -164, 3], [9, -164, 3], [9, -140, 3], [-9, -140, 3]]), BLACK.lit),
    shine: false,
  })),
  // Red lacquer like a Japanese case, a round window on the juice, and a black tassel.
  "yves-saint-laurent-opium-edp": guess("Red lacquer, window and tassel belong to the classic bottle; the newer one may be plainer.", () => ({
    body: mirrored([[50, -186, 16], [58, -150, 20], [58, -40, 20], [50, 0, 12]]), half: 58, top: -186, glass: "#a3241f",
    behind: solid(box(20, -200, -182, 1), GOLD, 20) + solid(box(31, -244, -198, 9, 2), paint("#a3241f"), 31) + rect(-31, -204, 62, 4, GOLD.base),
    front: rect(-58, -156, 116, 3, GOLD.base) + rect(-58, -34, 116, 3, GOLD.base) + shape(circle(0, -95, 37), GOLD.shade) + shape(circle(0, -95, 34), "#d9822f") + shape("M0 -129A34 34 0 0 1 0 -61A52 52 0 0 0 0 -129Z", "#a85418") + line("M-24 -102A25 25 0 0 1 -8 -119", "#ffe0a8", 4) + print(-22, [22], GOLD.base, 4),
    over: line("M-28 -190C-56 -184 -70 -160 -68 -112", BLACK.base, 3.5) + shape(circle(-68, -108, 7), BLACK.base) + shape(circle(-70, -110, 2.5), BLACK.lit) + shape("M-73 -102H-63L-59 -52H-77Z", BLACK.base) + line("M-70 -96L-72 -56M-66 -96L-64 -56", BLACK.lit, 1.8),
    shine: "M-46 -142V-128",
  })),
  // A block of glass cut like a diamond.
  "yves-saint-laurent-paris-edp": known(() => ({
    body: mirrored([[40, -158, 2], [76, -124, 2], [76, -34, 2], [48, 0, 2]]), half: 76, top: -158, glass: "#f4c0ae",
    behind: solid(box(19, -174, -154, 1), GOLD, 19) + jewel(38, -232, -172, paint("#f295ab")),
    front: diamonds(76, -158, 3, "#f4c0ae") + pair([[40, -158], [76, -124], [56, -118], [30, -140]], "#fff0ea", "#d18d7a") + facet([[-56, 0], [56, 0], [40, -16], [-40, -16]], "#c57f6c", 0.7),
    shine: false,
  })),
};
