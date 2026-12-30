import { designerA, mademoiselle, missDior, poisonApple, sauvage } from "./designerA";
import { curved, facet, pair } from "./designerB";
import { designerC } from "./designerC";
import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, IVORY, line, type Material, mirrored, mix, n, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { sample } from "./sample";

type Dye = Record<string, string>;

/** Swaps every shade of one material for another. */
const swap = (from: Material, to: Material): Dye => ({ [from.base]: to.base, [from.lit]: to.lit, [from.shade]: to.shade });

/** The same bottle in other colors: `dye` maps each old color to its new one. */
const dyed = (portrait: Portrait, dye: Dye): Portrait =>
  JSON.parse(JSON.stringify(portrait).replace(/#[0-9a-f]{6}/g, (color) => dye[color] ?? color)) as Portrait;

/** A drawing is sure unless it comes with a note about what was guessed. */
const drawn = (draw: () => Portrait, note?: string): Drawing => ({ sure: !note, note, draw });
const flanker = (source: Drawing, dye: Dye, note?: string) => drawn(() => dyed(source.draw(), dye), note);

const lighter = (color: string, share = 0.5) => mix(color, "#ffffff", share);
const darker = (color: string, share = 0.4) => mix(color, INK, share);

/** A heart standing on its point. */
const heart = (w: number, top: number, foot: number) => {
  const h = foot - top;
  return `M0 ${foot}C${n(-w * 0.35)} ${n(foot - h * 0.2)} ${-w} ${n(top + h * 0.62)} ${-w} ${n(top + h * 0.3)}C${-w} ${n(top - h * 0.06)} ${n(-w * 0.28)} ${n(top - h * 0.1)} 0 ${n(top + h * 0.2)}C${n(w * 0.28)} ${n(top - h * 0.1)} ${w} ${n(top - h * 0.06)} ${w} ${n(top + h * 0.3)}C${w} ${n(top + h * 0.62)} ${n(w * 0.35)} ${n(foot - h * 0.2)} 0 ${foot}Z`;
};

/** Leather or metal strips woven over and under each other. */
const weave = (half: number, top: number, foot: number, lit: string, shade: string, size = 14) => {
  let path = "", back = "";
  for (let y = top, row = 0; y < foot; y += size, row++) for (let x = -half - size, column = 0; x < half; x += size, column++)
    if ((row + column) % 2) path += `M${n(x)} ${n(y + size)}l${size} ${-size}`; else back += `M${n(x)} ${n(y)}l${size} ${size}`;
  return line(path, lit, 5, 0.85) + line(back, shade, 5, 0.75);
};

/** Ariana Grande's cut gem: a faceted ball, a plain metal cap and a fluffy pom-pom. */
const gem = (glass: string, pom: string, cap: Material) => drawn(() => {
  const ring = (radius: number, turn: number) => Array.from({ length: 8 }, (_, i) => [Math.cos(((i + turn) * Math.PI) / 4) * radius - 8, -76 + Math.sin(((i + turn) * Math.PI) / 4) * radius] as const);
  const outer = ring(80, 0.5), middle = ring(58, 0), core = ring(30, 0.5);
  const shades = [lighter(glass, 0.6), darker(glass, 0.14), lighter(glass, 0.25), darker(glass, 0.24), lighter(glass, 0.8)];
  return {
    body: polygon(outer.map(([x, y]) => [x, y, 7] as const)), half: 80, top: -152, glass,
    behind: solid(box(17, -180, -146, 1), cap, 17) + solid(box(23, -236, -172, 4, 2), cap, 23) + rect(-23, -178, 46, 2, cap.shade),
    front: outer.map((p, i) => facet([p, outer[(i + 1) % 8], middle[(i + 1) % 8]], shades[i % 5]) + facet([p, middle[i], middle[(i + 1) % 8]], shades[(i + 2) % 5]) + facet([middle[i], middle[(i + 1) % 8], core[i]], shades[(i + 4) % 5]) + facet([middle[i], core[i], core[(i + 7) % 8]], shades[(i + 1) % 5])).join("") + facet(core, lighter(glass, 0.35)),
    over: line("M20 -174Q34 -180 44 -172", cap.shade, 3) + Array.from({ length: 12 }, (_, i) => place(shape(oval(0, -21, 8, 13), i % 2 ? pom : lighter(pom, 0.35)), 66, -164, i * 30)).join("") + shape(circle(66, -164, 24), lighter(pom, 0.15)) + shape(circle(58, -172, 11), lighter(pom, 0.5)),
    shine: false,
  };
});

/** Ariana Grande Cloud: a glass arch standing in a white cloud, with a clear cloud for a cap. */
const cloud = (glass: string, shade: string) => drawn(() => ({
  body: "M-60 -20V-96A60 60 0 0 1 60 -96V-20Z", half: 60, top: -156, glass, opacity: 0.96,
  behind: [[-34, -216, 26], [-8, -234, 26], [20, -218, 20], [36, -202, 14]].map(([x, y, radius]) => shape(circle(x, y, radius), lighter(glass, 0.35))).join("") + shape(box(38, -214, -196, 8), lighter(glass, 0.35)) + line("M-52 -222Q-46 -236 -34 -236M-24 -248Q-14 -256 0 -254", "#ffffff", 4) + solid(box(14, -222, -152, 2), STEEL, 14) + rect(-14, -180, 28, 2, STEEL.shade),
  front: line("M-48 -30V-96A48 48 0 0 1 48 -96V-30", lighter(glass, 0.6), 5) + shape("M24 -156C52 -130 48 -80 40 -30H64V-160Z", darker(glass, 0.25), 0.4),
  over: [[-72, -34, 30], [-44, -62, 28], [0, -76, 32], [44, -62, 28], [72, -34, 30], [-26, -34, 34], [26, -34, 34]].map(([x, y, radius]) => shape(circle(x, y, radius), "#f8f8fb")).join("") + shape("M-102 -24Q-102 0 -78 0H78Q102 0 102 -24V-34H-102Z", "#f8f8fb")
    + shape("M-100 -18Q-96 0 -78 0H78Q104 0 102 -34Q90 -10 60 -12Q30 -4 0 -12Q-40 -4 -60 -12Q-90 -8 -100 -18Z", shade, 0.7) + line("M-90 -46Q-84 -58 -72 -58M-64 -74Q-56 -84 -44 -84M-20 -92Q-10 -102 4 -100", "#ffffff", 4) + print(-28, [36], shade, 6),
  shine: false,
}));

/** Billie Eilish: a metal bust from below the nose to the chest. */
const bust = (metal: Material, note?: string) => drawn(() => ({
  body: curved([[29, -254], [31, -236], [24, -214], [18, -203], [18, -178], [28, -164], [66, -150], [85, -132], [87, -104], [76, -76], [70, -40], [66, 0]]), half: 87, top: -254, glass: metal.base,
  front: shape("M8 -204C20 -204 18 -176 26 -164C60 -152 96 -148 96 -100L74 0H40C60 -50 56 -120 20 -146C8 -160 10 -186 8 -204Z", metal.shade, 0.55)
    + shape("M-24 -214Q0 -190 24 -214L18 -186Q0 -178 -18 -190Z", metal.shade, 0.75) + shape("M-14 -232Q-6 -238 0 -234Q6 -238 14 -232Q0 -218 -14 -232Z", metal.shade) + line("M-13 -231Q0 -227 13 -231", darker(metal.shade), 2) + line("M-20 -250V-238", metal.lit, 5)
    + line("M-74 -140Q-38 -150 -9 -132M74 -140Q38 -150 9 -132", metal.shade, 4.5) + line("M-72 -145Q-38 -155 -10 -138", metal.lit, 4) + line("M-14 -186L-5 -138M14 -186L5 -138", metal.shade, 3)
    + line("M-1 4Q0 -34 -20 -58M1 4Q0 -34 20 -58", metal.shade, 4) + line("M-68 -70Q-62 -86 -64 -104M68 -70Q62 -86 64 -104", metal.shade, 3.5)
    + shape(oval(-38, -38, 19, 26), metal.lit, 0.4) + shape(oval(-66, -122, 8, 13), metal.lit, 0.6) + shape(oval(32, -34, 13, 20), metal.lit, 0.22),
  shine: false,
}), note);

/** Flat stripes from top to bottom, for glass that fades from one color to another. */
const fade = (top: number, foot: number, from: string, to: string, steps = 8) =>
  Array.from({ length: steps }, (_, i) => rect(-104, top + (i * (foot - top)) / steps, 208, (foot - top) / steps + 0.5, mix(from, to, i / (steps - 1)))).join("");

/** Emporio Armani You: a heavy round-shouldered bottle, three stacked rings and a ball on top. */
const stackedRings = (juice: string, cap: Material, foot = lighter(juice, 0.8), note?: string) => drawn(() => ({
  body: mirrored([[26, -168, 4], [70, -156, 30], [70, 0, 18]]), half: 70, top: -168, inner: mirrored([[22, -158, 4], [59, -146, 22], [59, -30, 14]]), glass: lighter(juice, 0.72), opacity: 0.95, liquid: juice, fill: -142,
  behind: solid(circle(0, -230, 27), cap, 27) + shape(circle(-9, -240, 7), "#ffffff", 0.6),
  front: rect(-70, -26, 140, 26, foot, 0.75) + shape("M59 -140V-46Q59 -32 45 -30H30Q56 -70 44 -140Z", darker(juice, 0.35), 0.5) + line(circle(0, -92, 17), lighter(juice, 0.6), 3) + print(-112, [38], lighter(juice, 0.7), 4) + print(-68, [30], lighter(juice, 0.7), 4) + print(-15, [32], darker(juice, 0.55), 4),
  over: [0, 1, 2].map((i) => solid(box(20 + i * 3, -207 + i * 13, -195 + i * 13, 6), cap, 20 + i * 3)).join(""),
  shine: "M-50 -128V-78",
}), note);

/** Acqua di Gio for men: a plain clear slab and a round cap. The deep blue one clears towards its foot. */
const gio = (juice: string, cap: Material, ink: string, foot?: string, note?: string) => drawn(() => ({
  body: mirrored([[62, -180, 13], [62, 0, 7]]), half: 62, top: -180, inner: foot ? undefined : box(53, -171, -26, 7), glass: foot ? juice : lighter(juice, 0.6), opacity: foot ? 1 : 0.95, liquid: foot ? undefined : juice, fill: -160,
  behind: solid(box(25, -192, -176, 1), STEEL, 25) + solid(box(30, -246, -186, 5, 2), cap, 30) + ribs(30, -240, -190, 9, cap.shade, 0.45),
  front: (foot ? fade(-180, -22, juice, foot) + rect(-104, -22, 208, 22, lighter(foot, 0.7)) + rect(-104, -24, 208, 3, "#ffffff", 0.8) : rect(41, -160, 12, 134, darker(juice, 0.3), 0.3) + rect(-52, -20, 104, 3, "#ffffff", 0.9))
    + print(-136, [34], ink, 6) + print(-122, [30], ink, 13) + print(-101, [36], ink, 4) + print(-13, [22], foot ? darker(juice, 0.2) : ink, 4),
  shine: "M-45 -150V-96",
}), note);
/** Armani Privé: a lacquered column with a polished pebble on top. */
const pebbleColumn = (lacquer: string) => drawn(() => ({
  body: box(46, -188, 0, 5), half: 46, top: -188, glass: lacquer,
  behind: solid(box(18, -204, -184, 1), GOLD, 18) + solid(polygon([[-36, -246, 18], [26, -256, 20], [40, -214, 14], [32, -200, 7], [-32, -200, 8], [-41, -214, 13]]), BLACK, 38) + shape(polygon([[-25, -238, 7], [16, -246, 8], [9, -236, 5], [-23, -230, 5]]), "#ffffff", 0.45),
  front: rect(-37, -188, 4, 188, lighter(lacquer, 0.3)) + rect(26, -188, 20, 188, darker(lacquer, 0.5), 0.7) + rect(-46, -12, 92, 3, lighter(lacquer, 0.3)) + print(-106, [24, 16], "#d9bf94", 5, 6) + print(-34, [12], "#d9bf94", 3),
  shine: "M-26 -168V-110",
}));

/** Azzaro Wanted: the cylinder of a revolver. Scalloped metal on top, a knurled band, then glass. */
const barrel = (metal: Material, juice: string, foot = juice, note?: string) => drawn(() => ({
  body: mirrored([[56, -196, 9], [62, -182, 6], [62, 0, 14]]), half: 62, top: -196, glass: metal.base,
  behind: solid(box(27, -248, -190, 6, 2), metal, 27) + shape(oval(0, -245, 20, 3), metal.shade) + rect(-27, -206, 54, 3, metal.shade),
  front: rect(26, -196, 36, 112, metal.shade, 0.75) + rect(-50, -182, 9, 98, metal.lit, 0.8)
    + [-47, 0, 47].map((x) => shape(`M${x - 15} -198V-158A15 15 0 0 0 ${x + 15} -158V-198Z`, metal.shade) + shape(`M${x - 9} -198V-159A11 11 0 0 0 ${x + 13} -159V-198Z`, mix(metal.base, metal.shade, 0.5)) + line(`M${x - 15} -196V-158A15 15 0 0 0 ${x + 15} -158V-196`, metal.lit, 2, 0.8)).join("")
    + rect(-62, -126, 124, 34, metal.shade) + line(Array.from({ length: 22 }, (_, i) => `M${-80 + i * 8} -92l17 -34M${-80 + i * 8} -126l17 34`).join(""), metal.lit, 1.2, 0.55) + rect(-62, -128, 124, 3, metal.lit, 0.9) + rect(-62, -92, 124, 4, metal.lit, 0.9)
    + fade(-88, -12, juice, foot, 5) + rect(40, -88, 22, 88, darker(juice, 0.5), 0.4) + rect(-104, -12, 208, 12, lighter(foot, 0.4)) + rect(-50, -82, 7, 58, lighter(juice, 0.65), 0.8) + print(-30, [34], lighter(juice, 0.55), 6),
  shine: false,
}), note);
/** Bottega Veneta: a round-shouldered carafe with woven leather pressed into its foot. */
const carafe = (juice: string, leather: string, note?: string) => drawn(() => ({
  body: mirrored([[24, -186, 3], [26, -168, 14], [74, -148, 38], [76, 0, 18]]), half: 76, top: -186, inner: mirrored([[17, -178, 3], [18, -158, 12], [63, -138, 32], [64, -20, 14]]), glass: lighter(juice, 0.55), opacity: 0.94, liquid: juice, fill: -126,
  behind: solid(box(27, -242, -194, 5, 2), paint(leather), 27),
  front: rect(-80, -44, 160, 44, darker(juice, 0.12), 0.7) + weave(80, -42, 2, lighter(juice, 0.75), darker(juice, 0.35)) + print(-96, [30], darker(juice, 0.6), 5),
  over: solid(box(29, -200, -180, 3), paint(leather), 29) + line("M-29 -190H29", lighter(leather, 0.4), 1.8) + line("M12 -184Q24 -170 20 -150M12 -184Q32 -176 36 -156", leather, 3.5),
}), note);

const CRYSTALS = [[-46, -112], [-12, -132], [36, -122], [-62, -76], [-26, -92], [10, -98], [56, -84], [-40, -48], [2, -58], [36, -48], [-8, -22]] as const;
/** Britney Spears Fantasy: a glass ball set with small crystals, a jewelled neck and a ball stopper. */
const jewelled = (ball: string, stones: string, stopper: Material, collar: Material) => drawn(() => ({
  body: "M-28 0Q-32 -4 -34 -10A74 74 0 1 1 34 -10Q32 -4 28 0Z", half: 74, top: -150, glass: ball,
  behind: solid(mirrored([[22, -186, 6], [18, -168, 3], [24, -140, 4]]), collar, 22) + line("M-20 -178Q0 -168 20 -178M-19 -168Q0 -158 19 -168M-20 -158Q0 -148 20 -158", collar.shade, 2.5) + solid(mirrored([[16, -244, 12], [30, -226, 14], [28, -200, 10], [16, -182, 3]]), stopper, 30) + shape(oval(-11, -224, 8, 7), "#ffffff", 0.5),
  front: shape("M30 -160C76 -110 62 -30 20 0H92V-160Z", darker(ball), 0.5) + rect(-40, -9, 80, 9, darker(ball), 0.5) + shape(oval(-34, -98, 17, 20), lighter(ball, 0.35), 0.5)
    + CRYSTALS.map(([x, y]) => shape(circle(x, y, 4.2), stones) + shape(circle(x - 1.2, y - 1.4, 1.6), "#ffffff")).join(""),
  shine: "M-55 -94V-72",
}));
/** Burberry Brit: a tall clear slab with the check running across it, and a clear square cap. */
const checked = (glass: string, pattern: string) => drawn(() => ({
  body: box(58, -186, 0, 5), half: 58, top: -186, glass,
  behind: solid(box(13, -236, -182, 2), STEEL, 13) + shape(box(25, -242, -190, 3), CRYSTAL.base, 0.6) + rect(-22, -238, 4, 42, "#ffffff", 0.9) + line(box(25, -242, -190, 3), CRYSTAL.shade, 1.5),
  front: pattern + line("M-50 -178H50V-14H-50Z", "#ffffff", 3, 0.8) + rect(-58, -10, 116, 3, "#ffffff", 0.8),
}));
/** Broad bands crossing on the slant. */
const slanted = (bands: readonly (readonly [shift: number, wide: number, color: string])[], back: readonly (readonly [shift: number, wide: number, color: string])[]) =>
  back.map(([x, wide, color]) => line(`M${x + 110} 0L${x - 110} -186`, color, wide, 0.75)).join("") + bands.map(([x, wide, color]) => line(`M${x - 110} 0L${x + 110} -186`, color, wide, 0.75)).join("");

/** Burberry London: a bottle dressed in woven check, with bare glass showing at the foot. */
const clothed = (cloth: string, woven: string, stripe: string, foot: string, cap: Material) => drawn(() => ({
  body: box(60, -182, 0, 5), half: 60, top: -182, glass: foot,
  behind: solid(box(26, -240, -180, 4, 1), cap, 26),
  front: rect(-60, -182, 120, 162, cloth) + rect(-2, -182, 38, 162, woven) + line(Array.from({ length: 20 }, (_, i) => `M-2 ${-182 + i * 8}h38`).join(""), lighter(woven, 0.35), 1.5, 0.7) + rect(-60, -146, 120, 13, stripe, 0.9) + rect(-60, -128, 120, 2, stripe, 0.6) + rect(-60, -21, 120, 2, darker(cloth, 0.4)) + rect(-52, -12, 104, 3, lighter(foot, 0.6)),
  shine: false,
}));
/** My Burberry: a broad low bottle, a horn-look cap from a trench coat and a knot of its cloth at the neck. */
const trench = (juice: string, cloth: Material, horn: Material, knotted: boolean, note?: string) => drawn(() => ({
  body: box(78, -134, 0, 9, 8), half: 78, top: -134, inner: box(66, -124, -22, 6), glass: lighter(juice, 0.7), opacity: 0.94, liquid: juice, fill: -112,
  behind: solid(box(24, -156, -130, 1), GOLD, 24) + solid(box(47, -204, -154, 8, 4), horn, 47) + line("M-37 -190Q-8 -180 8 -192T43 -186M-41 -172Q-10 -162 10 -174T45 -168", horn.lit, 3, 0.6) + rect(-47, -160, 94, 3, GOLD.base),
  front: rect(54, -112, 12, 90, darker(juice, 0.3), 0.5) + rect(-66, -14, 132, 3, "#ffffff", 0.8) + print(-78, [28, 46], darker(GOLD.shade, 0.3), 5, 8),
  over: solid(box(29, -152, -132, 3), cloth, 29) + (knotted
    ? shape("M-8 -146L-84 -166L-74 -142L-92 -130L-8 -136Z", cloth.base) + shape("M8 -146L84 -166L74 -142L92 -130L8 -136Z", cloth.shade) + line("M-12 -142L-70 -148M12 -142L70 -148", cloth.shade, 2) + shape(box(13, -153, -129, 5), cloth.lit)
    : line("M4 -140Q20 -120 14 -96M-2 -140Q-10 -120 -20 -104", cloth.base, 7) + shape(box(10, -152, -132, 4), cloth.lit)),
}), note);
/** Bvlgari Aqva: a sea-polished pebble. Metal sweeps over the top left, sea-colored glass fills the rest. */
const seaGlobe = (water: string) => drawn(() => ({
  body: circle(0, -92, 92), half: 92, top: -184, glass: water,
  front: shape("M50 -184C96 -120 80 -40 10 0H104V-184Z", darker(water, 0.6), 0.55) + shape(oval(-34, -44, 36, 24), lighter(water, 0.3), 0.35)
    + shape("M-104 -84C-60 -120 -10 -84 40 -92Q70 -98 92 -118V-190H-104Z", STEEL.shade) + shape("M-104 -90C-60 -126 -10 -90 40 -98Q70 -104 92 -124V-190H-104Z", STEEL.base) + shape("M-90 -108C-70 -150 -30 -172 14 -176C-24 -158 -52 -136 -62 -110Z", "#ffffff", 0.85) + shape("M30 -184C62 -160 76 -140 80 -114L98 -126V-190Z", STEEL.shade, 0.7)
    + print(-72, [34, 18], "#eef6f8", 9, 7, 8),
  shine: "M-68 -66Q-62 -46 -50 -34",
}));

/** Bvlgari Omnia: a pale metal disc and a loop of colored glass, linked through each other. */
const omnia = (glass: string) => drawn(() => ({
  body: oval(-14, -100, 72, 100), half: 72, top: -200, glass,
  front: shape("M20 -200C70 -160 70 -40 20 0H104V-200Z", darker(glass, 0.4), 0.5) + line("M-64 -138Q-76 -92 -56 -50", lighter(glass, 0.7), 7, 0.8),
  over: shape(circle(26, -142, 72), "#b4b0b0") + shape(circle(24, -144, 71), "#eeebe6") + line(circle(24, -144, 56), "#cbc6c0", 2) + line("M-30 -172A62 62 0 0 1 10 -204", "#ffffff", 6) + shape(circle(26, -142, 23), "#8d8888") + shape(circle(28, -140, 20), darker(glass, 0.45))
    + shape("M12 -148Q26 -158 40 -148Q70 -90 56 -40Q40 0 -6 0Q-34 0 -44 -20Q0 -22 14 -56Q26 -100 12 -148Z", glass) + shape("M34 -151Q40 -150 40 -148Q70 -90 56 -40Q40 0 -6 0Q34 -22 44 -60Q50 -106 34 -151Z", darker(glass, 0.4), 0.6) + line("M22 -140Q34 -92 22 -52Q16 -34 2 -24", lighter(glass, 0.7), 4, 0.85),
  shine: false,
}));
/** Calvin Klein Obsession for women: a dark egg. The top half is a tortoise cap. */
const egg = (juice: string, cap: Material) => drawn(() => ({
  body: "M-24 0C-58 -20 -66 -70 -62 -120C-56 -190 -28 -236 0 -236C28 -236 56 -190 62 -120C66 -70 58 -20 24 0Z", half: 64, top: -236, glass: juice,
  front: shape("M30 -140C50 -90 44 -30 14 0H70V-140Z", darker(juice), 0.6) + shape("M-62 -140C-40 -90 -46 -30 -14 0H-70V-140Z", darker(juice), 0.45)
    + rect(-104, -240, 208, 112, cap.base) + shape("M20 -240C48 -200 52 -160 48 -128H104V-240Z", cap.shade) + shape("M-26 -214C-42 -190 -46 -164 -47 -144H-36C-35 -168 -30 -192 -14 -218Z", cap.lit, 0.8) + rect(-104, -130, 208, 4, GOLD.base) + print(-104, [36], "#ffe9c8", 6) + print(-28, [18], "#ffe9c8", 4),
  shine: false,
}));

/** Calvin Klein Obsession for Men: a flat oval of clear glass with a tall domed cap. */
const pebble = (juice: string, cap: Material) => drawn(() => ({
  body: "M-26 0C-66 -14 -82 -52 -80 -90C-76 -130 -46 -160 -22 -164H22C46 -160 76 -130 80 -90C82 -52 66 -14 26 0Z", half: 80, top: -164, inner: "M-24 -12C-56 -22 -70 -54 -68 -88C-64 -122 -40 -148 -18 -154H18C40 -148 64 -122 68 -88C70 -54 56 -22 24 -12Z", glass: lighter(juice, 0.55), opacity: 0.95, liquid: juice, fill: -142,
  behind: solid(box(25, -172, -158, 1), GOLD, 25) + solid("M-30 -168V-222A30 28 0 0 1 30 -222V-168Z", cap, 30),
  front: shape("M40 -150C70 -100 60 -40 20 -6H92V-160Z", darker(juice, 0.35), 0.4) + print(-102, [44, 16], INK, 7, 6) + print(-34, [24], INK, 4),
  shine: "M-58 -108V-74",
}));
/** Carolina Herrera Bad Boy: a lightning bolt balanced on a small flat foot. */
const bolt = (upper: string, lower: string, edge: string) => drawn(() => ({
  body: polygon([[-14, -262, 3], [74, -262, 3], [42, -164, 2], [62, -158, 3], [-12, 0, 2], [-32, 0, 2], [-8, -108, 2], [-44, -108, 3]]), half: 60, top: -262, glass: lower,
  behind: "",
  front: fade(-220, -30, upper, lower) + facet([[74, -262], [42, -164], [62, -158], [-12, 0], [-22, 0], [38, -150], [22, -158], [54, -262]], darker(lower, 0.5), 0.7) + line("M62 -158L-12 0", edge, 5) + facet([[-14, -262], [-4, -262], [-32, -112], [-44, -108]], lighter(upper, 0.35), 0.8)
    + facet([[-30, -266], [84, -266], [70, -216], [-30, -216]], BLACK.base) + facet([[52, -266], [84, -266], [70, -216], [42, -216]], BLACK.shade) + facet([[-6, -258], [6, -258], [-2, -222], [-14, -222]], BLACK.lit) + rect(-60, -217, 140, 2.5, edge),
  over: rect(-34, -6, 82, 6, BLACK.base) + rect(-34, -6, 82, 2, edge),
  shine: false,
}));

/** Good Girl's flankers: an upright stiletto. The heel cup is a black cap and the heel is a thin gold blade. */
const stiletto = (lacquer: string, note?: string) => drawn(() => ({
  body: "M-66 0Q-70 -14 -56 -24C-38 -36 -28 -52 -22 -84C-14 -130 -2 -190 28 -240Q40 -262 48 -256C62 -238 68 -206 62 -174C56 -140 38 -108 24 -76C12 -46 6 -20 -8 -6Q-14 0 -24 0Z", half: 66, top: -260, glass: lacquer,
  behind: solid("M40 -180L64 -186L53 0H45L46 -120Z", GOLD, 7, 51),
  front: shape("M44 -256C60 -200 44 -130 16 -80C4 -48 -4 -18 -30 0H20L90 -170V-260Z", darker(lacquer, 0.45), 0.7) + line("M-54 -14C-30 -26 -18 -50 -12 -84C-6 -120 2 -152 12 -178", lighter(lacquer, 0.6), 6, 0.8) + shape("M-20 -170L70 -206V-280H-20Z", BLACK.base) + shape("M42 -260C58 -236 56 -214 50 -196L80 -210V-262Z", BLACK.shade) + line("M14 -196L36 -238", BLACK.lit, 5) + line("M-20 -170L70 -206", GOLD.base, 3) + rect(12, -152, 5, 14, GOLD.base),
  shine: false,
}), note);

/** Carolina Herrera 212 for women: a capsule. Rounded ends, with a seam a third of the way down. */
const capsule = (ends: string, middle: Material, ink: string) => drawn(() => ({
  body: box(46, -240, 0, 45), half: 46, top: -240, glass: ends,
  front: rect(20, -240, 30, 240, darker(ends, 0.35), 0.45) + clipped(`M-104 -196H104V-46H-104Z`, solid("M-104 -240H104V0H-104Z", middle, 46)) + rect(-46, -197, 92, 3, middle.lit) + rect(-46, -156, 92, 3, middle.shade) + rect(-46, -48, 92, 3, middle.shade) + place(print(-3, [26], ink, 11), 2, -102, -90),
  shine: false,
}));

/** Carolina Herrera 212 for men: a flask with a big metal cap and the print standing on its side. */
const canister = (half: number, tall: number, corner: number, upper: Material, lower: Material, ink: string, foot?: string) => drawn(() => ({
  body: box(half, -tall, 0, corner, corner * 0.7), half, top: -tall, glass: lower.base,
  front: solid("M-104 -268H104V0H-104Z", lower, half) + (foot ? clipped("M-104 -110H104V0H-104Z", fade(-110, 0, lower.base, foot)) + rect(half * 0.55, -110, half, 110, INK, 0.2) : "") + solid(`M-104 -268H104V${n(-tall * 0.66)}H-104Z`, upper, half) + rect(-104, -tall * 0.66, 208, 3, upper.shade) + rect(-104, -tall * 0.66 + 3, 208, 2, upper.lit)
    + place(print(-7, [tall * 0.18], ink, 14), half * 0.3, -tall * 0.3, -90),
  shine: false,
}));

/** Carolina Herrera CH: glass in a leather sleeve under a gold cap. Hers carries a gold charm, his a small gold plate. */
const leathered = (leather: string, half: number, top: number, corner: number, thread: string, charm: boolean) => drawn(() => ({
  body: box(half, top, 0, corner), half, top, glass: "#efe6da",
  behind: solid(box(18, top - 12, top + 4, 1), GOLD, 18) + solid(box(29, top - 62, top - 8, 4, 2), GOLD, 29),
  front: rect(-104, top + 16, 208, -top - 34, leather) + rect(half - 22, top + 16, 24, -top - 34, darker(leather), 0.55) + rect(-half + 9, top + 28, 6, -top - 70, lighter(leather, 0.3), 0.7) + `<path d="M-104 ${top + 21}H104M-104 -23H104" fill="none" stroke="${thread}" stroke-width="2" stroke-dasharray="6 4"/>`
    + (charm ? "" : rect(half - 40, -64, 24, 28, GOLD.shade) + rect(half - 42, -66, 24, 28, GOLD.base) + rect(half - 38, -58, 16, 3, GOLD.shade) + rect(half - 38, -50, 16, 3, GOLD.shade)),
  over: charm ? rect(-9, top - 4, 18, 74, darker(leather, 0.15)) + rect(-9, top - 4, 4, 74, lighter(leather, 0.25)) + line(circle(0, top + 60, 9), GOLD.shade, 5) + line(circle(-0.8, top + 59, 9), GOLD.base, 3.5) + shape(box(13, top + 68, top + 96, 6), GOLD.shade) + shape(box(11, top + 68, top + 94, 5), GOLD.base) + rect(-6, top + 74, 3, 14, GOLD.lit) : "",
  shine: false,
}));
/** Cartier Déclaration: a slim clear slab. A steel ball sits on a collar whose stem runs down into the glass. */
const arc = (juice: string, metal: Material, ink: string, note?: string) => drawn(() => ({
  body: box(49, -196, 0, 5), half: 49, top: -196, inner: box(40, -188, -16, 4), glass: lighter(juice, 0.6), opacity: 0.94, liquid: juice, fill: -164,
  behind: solid(box(19, -222, -192, 7, 2), metal, 19) + solid(circle(0, -236, 15), metal, 15) + shape(circle(-5, -241, 4), "#ffffff", 0.8) + rect(-14, -224, 28, 2.5, metal.shade),
  front: rect(28, -164, 12, 148, darker(juice, 0.35), 0.4) + solid("M-13 -198H13V-172A13 13 0 0 1 -13 -172Z", metal, 13) + place(print(-10, [62], ink, 13), 22, -86, -90) + place(print(-3, [38], ink, 5), -6, -86, -90),
  shine: "M-32 -152V-94",
}), note);

/** Chloé: a low pleated block, a silver collar, a domed clear cap and a ribbon tied to one side. */
const pleated = (juice: string, ribbon: Material) => drawn(() => ({
  body: box(76, -128, 0, 10, 8), half: 76, top: -128, inner: box(66, -118, -16, 5), glass: lighter(juice, 0.55), opacity: 0.95, liquid: juice, fill: -112,
  behind: solid(box(26, -160, -140, 2), STEEL, 26) + solid(mirrored([[36, -196, 18], [46, -178, 8], [44, -162, 4]]), CRYSTAL, 46) + rect(-30, -190, 60, 4, "#ffffff") + rect(-42, -170, 84, 2.5, STEEL.shade, 0.7),
  front: Array.from({ length: 13 }, (_, i) => rect(-68 + i * 11, -100, 3, 86, "#ffffff", 0.7) + rect(-64.5 + i * 11, -100, 2.5, 86, darker(juice, 0.25), 0.5)).join("") + solid("M-104 -130H104V-102H-104Z", STEEL, 76) + print(-118, [20], STEEL.shade, 4),
  over: shape(box(44, -150, -136, 3), ribbon.base) + shape("M6 -146L88 -166L100 -144L20 -136Z", ribbon.lit) + shape("M4 -140L96 -132L86 -118L8 -132Z", ribbon.shade) + shape("M4 -146L-44 -164L-58 -146L-44 -134Z", ribbon.lit) + shape(box(9, -154, -132, 4, 4), ribbon.base),
  shine: false,
}));

/** Coach: a soft square flask, a domed metal cap and a hangtag on a chain. */
const hangtag = (juice: string, metal: Material, tag: string, flower = false) => drawn(() => ({
  body: mirrored([[34, -178, 14], [70, -166, 34], [70, 0, 30]]), half: 70, top: -178, inner: mirrored([[30, -168, 12], [59, -156, 26], [59, -14, 22]]), glass: lighter(juice, 0.65), opacity: 0.94, liquid: juice, fill: -146,
  behind: solid(box(13, -238, -208, 4, 1), metal, 13) + solid("M-40 -184Q-40 -214 0 -214Q40 -214 40 -184Z", metal, 40),
  front: shape("M59 -144V-36Q57 -16 37 -14H30Q60 -70 44 -144Z", darker(juice, 0.3), 0.35) + print(-98, [34], darker(juice, 0.35), 6) + print(-86, [20], darker(juice, 0.35), 4),
  over: solid(box(43, -190, -178, 4), metal, 43) + line("M36 -180Q62 -178 72 -146", metal.shade, 3)
    + (flower ? [0, 72, 144, 216, 288].map((turn) => place(shape(circle(0, -14, 11), turn % 144 ? tag : lighter(tag, 0.3)), 72, -118, turn)).join("") + shape(circle(72, -118, 7), metal.base)
      : place(shape(box(15, 0, 58, 5), darker(tag, 0.4)) + shape(polygon([[-15, 0, 5], [11, 0, 5], [11, 56, 5], [-15, 56, 5]]), tag) + shape(circle(-2, 8, 3), metal.lit) + rect(-8, 24, 12, 3, metal.lit), 76, -148, -3)),
  shine: "M-48 -126V-80",
}));
/** Dior Eau Sauvage: slanting flutes above and below a silver band, and a thimble cap. */
const slantedFlutes = (juice: string, cap: Material, note?: string) => drawn(() => ({
  body: mirrored([[30, -172, 3], [70, -160, 14], [72, -100, 40], [66, 0, 16]]), half: 71, top: -172, inner: mirrored([[26, -164, 3], [61, -152, 10], [62, -96, 30], [57, -14, 10]]), glass: lighter(juice, 0.6), opacity: 0.94, liquid: juice, fill: -136,
  behind: solid(box(23, -240, -168, 4, 1), cap, 23) + ribs(23, -234, -186, 11, cap.shade, 0.55) + rect(-23, -184, 46, 3, cap.lit),
  front: Array.from({ length: 17 }, (_, i) => line(`M${-126 + i * 15} 0L${-62 + i * 15} -172`, i % 2 ? darker(juice, 0.28) : "#ffffff", 4, 0.65)).join("")
    + solid("M-104 -106H104V-64H-104Z", STEEL, 71) + line(Array.from({ length: 24 }, (_, i) => `M${-84 + i * 8} -66l12 -38`).join(""), STEEL.shade, 1.2, 0.5) + rect(-104, -107, 208, 3, "#ffffff") + rect(-104, -65, 208, 3, STEEL.shade)
    + shape(polygon([[-32, -103, 7], [32, -103, 7], [32, -67, 7], [-32, -67, 7]]), "#5f667c") + shape(polygon([[-30, -101, 6], [30, -101, 6], [30, -69, 6], [-30, -69, 6]]), "#d9dce6") + print(-94, [18, 22], INK, 5, 5),
}), note);
// Bottles that already exist and lend their shape to a flanker.
const chance = designerA["chanel-chance-eau-tendre-edt"], bleu = designerA["chanel-bleu-de-chanel-edp"];
const allureSport = designerA["chanel-allure-homme-sport-edt"], no5 = sample["chanel-no-5-edp"];
const homme = designerA["dior-dior-homme-intense-edp"];

const round = (juice: string) => flanker(chance, { "#f79bb0": juice, "#e0708c": darker(juice, 0.22) });
const no5Like = (juice: string, cap: Material, metal: Material) => flanker(no5, { "#e8b04a": juice, ...swap(BLACK, cap), ...swap(GOLD, metal) });
const strawHomme = (juice: string, ink = INK, straw: Dye = {}) => flanker(homme, { "#e0982c": juice, "#f0b955": lighter(juice, 0.3), "#a9651a": darker(juice, 0.3), [PAPER]: ink, ...straw });
const LIPSTICK = paint("#d01f30");

export const iconsA: Drawings = {
  // Ariana Grande
  "ariana-grande-ari-edp": gem("#f3bfa6", "#ece8e4", paint("#c9b8b0")),
  "ariana-grande-sweet-like-candy-edp": gem("#f1cfd6", "#f3d3da", paint("#e6dcdf")),
  "ariana-grande-moonlight-edp": gem("#d3e0d8", "#8d89a2", paint("#a99fb8")),
  "ariana-grande-cloud-edp": cloud("#9cc6ea", "#c3cede"),
  "ariana-grande-cloud-pink-edp": cloud("#ee7f92", "#d9d2da"),
  // A broad pink heart whose cracked shell opens onto the glass, under a square crystal cap.
  "ariana-grande-thank-u-next-edp": drawn(() => ({
    body: heart(94, -160, 0), half: 94, top: -150, glass: "#f7b9c3", opacity: 0.98,
    behind: solid(box(17, -190, -110, 1), STEEL, 17) + shape(box(33, -250, -186, 3), "#f6c9cf", 0.85) + facet([[-33, -250], [33, -250], [16, -236], [-16, -236]], "#ffffff", 0.7) + facet([[33, -250], [33, -186], [16, -200], [16, -236]], "#cf8f9a", 0.6) + rect(-10, -230, 20, 40, "#e8a3ae", 0.7) + line(box(33, -250, -186, 3), "#d9929f", 1.5),
    front: shape("M40 -170C84 -120 50 -50 0 0H104V-170Z", "#d98596", 0.45) + shape(oval(-54, -112, 20, 24), "#ffffff", 0.35)
      + facet([[-26, -132], [30, -140], [22, -116], [48, -100], [26, -72], [32, -52], [4, -28], [-14, -44], [-6, -62], [-44, -84], [-22, -104]], "#d98596") + facet([[-24, -129], [27, -136], [19, -114], [44, -99], [23, -72], [28, -52], [5, -31], [-11, -44], [-3, -63], [-40, -84], [-19, -103]], "#fde6ea") + print(-96, [20, 24], "#8a4a58", 5, 6),
    shine: "M-78 -116V-92",
  })),

  // Billie Eilish
  "billie-eilish-eilish-edp": bust(paint("#b98046")),
  "billie-eilish-eilish-no-2-edp": bust(paint("#4b515c"), "The bust is right. The slate gray was only confirmed by a resale listing."),
  "billie-eilish-eilish-no-3-edp": bust(paint("#97222f"), "The bust is right. The red is from memory."),

  // Giorgio Armani
  "giorgio-armani-acqua-di-gio-edp": gio("#e6edc8", paint("#2b2a2c"), "#2b2a2c"),
  "giorgio-armani-acqua-di-gio-profondo-edp": gio("#16254a", paint("#16233f"), "#dfe8f4", "#8fa6cf"),
  "giorgio-armani-acqua-di-gio-profumo-parfum": gio("#17181b", BLACK, "#d5d8dc", "#5a5e66", "The slab and its black color are right. The fade at the foot is from memory."),
  // Red lacquer inside a clear block, under a tall black pebble.
  "giorgio-armani-si-passione-edp": drawn(() => ({
    body: box(56, -166, 0, 5), half: 56, top: -166, inner: mirrored([[44, -158, 8], [44, -30, 20]]), glass: "#fbe3e1", opacity: 0.94, liquid: "#e0141a", fill: -170,
    behind: solid(box(17, -182, -162, 1), GOLD, 17) + solid(polygon([[-16, -258, 20], [20, -264, 22], [36, -214, 24], [22, -178, 7], [-22, -178, 7], [-34, -206, 20]]), BLACK, 34) + shape(polygon([[-12, -246, 8], [2, -250, 6], [-14, -204, 8], [-24, -208, 8]]), "#ffffff", 0.45),
    front: shape("M44 -150V-50Q42 -32 24 -30Q38 -90 28 -158H36Q44 -158 44 -150Z", "#8e0c14", 0.6) + print(-112, [15], "#ffd9d6", 13) + print(-90, [26], "#ffd9d6", 4) + print(-15, [26], GOLD.base, 4),
    shine: "M-34 -146V-90",
  })),
  // Pink juice in clear glass, under a deep blue stone strapped with gold.
  "giorgio-armani-my-way-edp": drawn(() => ({
    body: box(66, -158, 0, 9), half: 66, top: -158, inner: box(56, -149, -27, 6), glass: "#fdeef4", opacity: 0.94, liquid: "#f4b6d4", fill: -140,
    behind: solid(box(24, -176, -154, 2), paint("#c98f78"), 24) + solid(polygon([[-26, -248, 24], [26, -248, 24], [54, -204, 20], [34, -172, 12], [-34, -172, 12], [-54, -204, 20]]), paint("#1c2478"), 52) + shape("M-34 -226Q-20 -240 -10 -240Q-24 -216 -36 -206Z", "#8f9ae6", 0.8) + solid(box(5, -248, -171, 2), paint("#d9a58c"), 5),
    front: rect(44, -140, 12, 113, "#c9709c", 0.4) + print(-96, [38], "#27336f", 8) + rect(-56, -23, 112, 3, "#ffffff", 0.9) + print(-14, [28], "#27336f", 4),
  })),
  // A round gem of cut glass with a square steel cap.
  "giorgio-armani-emporio-armani-diamonds-edp": drawn(() => {
    const ring = (rx: number, ry: number, turn = 0) => Array.from({ length: 10 }, (_, i) => [Math.cos(((i + turn) * Math.PI) / 5) * rx, -86 + Math.sin(((i + turn) * Math.PI) / 5) * ry] as const);
    const outer = ring(74, 86), middle = ring(56, 66, 0.5), table = ring(38, 46);
    return {
      body: polygon([...outer.map(([x, y]) => [x, y, 6] as const)]), half: 74, top: -172, glass: "#efeacb",
      behind: solid(box(18, -186, -162, 1), STEEL, 18) + solid(box(29, -240, -182, 3), STEEL, 29) + shape(circle(0, -212, 4), STEEL.shade),
      front: outer.map((p, i) => facet([p, middle[i], middle[(i + 9) % 10]], ["#ffffff", "#d3cb98", "#f8f5e0"][i % 3], 0.8) + facet([p, outer[(i + 1) % 10], middle[i]], i < 3 || i > 8 ? "#c3ba84" : "#e6dfb4", 0.8) + facet([middle[i], middle[(i + 9) % 10], table[i]], i % 2 ? "#fbf8e8" : "#ddd5a6", 0.8)).join("") + facet(table, "#f6f1d6"),
      shine: "M-22 -104V-76",
    };
  }),
  "giorgio-armani-emporio-armani-because-its-you-edp": stackedRings("#f0a3b0", ROSE_GOLD, undefined, "The bottle and stacked rings are right for the You line. The rose gold and pink are from memory."),
  "giorgio-armani-emporio-armani-stronger-with-you-edt": stackedRings("#e39a4a", STEEL),
  "giorgio-armani-emporio-armani-stronger-with-you-intensely-edp": stackedRings("#cf4a14", paint("#4a4a50")),
  "giorgio-armani-emporio-armani-stronger-with-you-absolutely-parfum": stackedRings("#c8430f", paint("#57504e"), "#3a1a14"),
  "giorgio-armani-armani-prive-bois-dencens-edp": pebbleColumn("#33241f"),
  "giorgio-armani-armani-prive-rose-darabie-edp": pebbleColumn("#5c1a22"),

  // Azzaro
  "azzaro-wanted-edt": barrel(STEEL, "#f3e3a8"),
  "azzaro-wanted-by-night-edp": barrel(paint("#7d7f86"), "#dba02c"),
  "azzaro-the-most-wanted-edp": barrel(paint("#28272b"), "#2b2a2e"),
  "azzaro-the-most-wanted-parfum": barrel(paint("#28272b"), "#e8852a", "#5a1c0c"),

  // Bottega Veneta
  "bottega-veneta-bottega-veneta-edp": carafe("#eccdb4", "#6b4a35"),
  "bottega-veneta-pour-homme-edt": carafe("#d8d3b8", "#3a2c22", "Drawn as the men's version of the woven carafe. The proportions are from memory."),
  // A plain block closed by a knotted metal clasp.
  "bottega-veneta-knot-edp": drawn(() => ({
    body: box(80, -140, 0, 16), half: 80, top: -140, inner: box(68, -128, -20, 11), glass: "#fbf3ec", opacity: 0.94, liquid: "#f3dfcc", fill: -114,
    behind: solid(box(22, -158, -136, 1), GOLD, 22) + solid(polygon([[-27, -212, 11], [27, -212, 11], [27, -154, 11], [-27, -154, 11]]), GOLD, 27) + line("M-24 -196Q0 -214 22 -188Q26 -164 0 -160M24 -196Q0 -214 -22 -188Q-26 -164 0 -160", GOLD.shade, 9) + line("M-24 -197Q0 -215 22 -189Q26 -165 0 -161M24 -197Q0 -215 -22 -189Q-26 -165 0 -161", GOLD.lit, 5),
    front: rect(54, -114, 14, 94, "#dcb898", 0.5) + print(-72, [32], "#6b4a35", 5),
  }), "The knot clasp on plain glass is right. Its metal color and shape are from memory."),

  // Britney Spears
  "britney-spears-fantasy-edp": jewelled("#cf1f63", "#f3e3a0", paint("#d9447f"), paint("#e79ab8")),
  "britney-spears-midnight-fantasy-edp": jewelled("#1420a8", "#a9c8ff", paint("#2434c8"), paint("#a9b2dc")),
  "britney-spears-hidden-fantasy-edp": jewelled("#b01218", "#f59ab8", paint("#c2161c"), paint("#a01016")),
  "britney-spears-circus-fantasy-edp": jewelled("#9fd3e6", "#c8263c", paint("#2f9fcc"), paint("#5fb8d8")),
  // Turquoise glass shaped like a spinning top, with a pagoda stopper.
  "britney-spears-curious-edp": drawn(() => ({
    body: "M-20 -140Q-24 -116 -96 -84Q-104 -78 -96 -72Q-50 -50 -46 -14Q-46 0 -36 0H36Q46 0 46 -14Q50 -50 96 -72Q104 -78 96 -84Q24 -116 20 -140Z", half: 99, top: -140, glass: "#6cc6d8", opacity: 0.97,
    behind: solid(box(18, -166, -134, 3), paint("#58b4c8"), 18) + rect(-18, -156, 36, 3, "#ffffff", 0.7) + solid("M-14 -162Q-18 -176 -46 -186Q-52 -192 -46 -196Q-18 -204 -14 -218A15 15 0 1 1 14 -218Q18 -204 46 -196Q52 -192 46 -186Q18 -176 14 -162Z", paint("#58b8d0"), 46) + shape(circle(-5, -230, 4), "#ffffff", 0.8),
    front: facet([[-96, -78], [0, -96], [96, -78], [0, -58]], "#b9ecf3", 0.75) + pair([[0, -140], [20, -140], [96, -78], [0, -96]], "#9adfea", "#3a98b0", 0.6) + pair([[0, -58], [96, -78], [46, 0], [0, 0]], "#7fd2e2", "#2f88a2", 0.7) + line("M-98 -78Q0 -56 98 -78", "#ffffff", 2.5, 0.8) + line("M-20 -52L-30 0M20 -52L30 0", "#d9f6fa", 2.5, 0.7),
    shine: "M-32 -40V-18",
  })),

  // Burberry
  "burberry-brit-for-her-edp": checked("#f6ece6", slanted([[-14, 34, "#3a3032"], [58, 10, "#8c2438"]], [[10, 34, "#3a3032"], [-62, 22, "#b8a49c"]])),
  "burberry-brit-for-him-edt": checked("#8a929c", slanted([[-10, 40, "#4a525e"], [66, 14, "#5d6672"]], [[10, 36, "#3a424e"], [-66, 14, "#b9c0c8"]])),
  "burberry-brit-sheer-edt": checked("#fae6ea", [-36, 0, 36].map((x) => rect(x - 9, -186, 18, 186, "#f3c3cf", 0.6) + rect(x - 1, -186, 2, 186, "#d98ba0", 0.7)).join("") + [-150, -106, -62, -18].map((y) => rect(-58, y - 9, 116, 18, "#f3c3cf", 0.6) + rect(-58, y - 1, 116, 2, "#d98ba0", 0.7)).join("")),
  "burberry-london-for-men-edt": clothed("#75544f", "#4c3539", "#b0305c", "#3a1c26", BLACK),
  "burberry-london-for-women-edp": clothed("#f3efe8", "#4a474c", "#b8505c", "#eef1f2", paint("#b9cad2")),
  "burberry-my-burberry-edp": trench("#efe59a", paint("#b7a57c"), paint("#6b5226"), true),
  "burberry-my-burberry-black-parfum": trench("#c27a30", BLACK, BLACK, true, "The broad bottle, horn cap and knot are right. The black cap, black cloth and amber are from memory."),
  "burberry-mr-burberry-edt": trench("#e6cf8c", BLACK, paint("#3a2a20"), false, "Drawn as the men's partner to My Burberry. The proportions are from memory."),

  // Bvlgari
  "bvlgari-aqva-pour-homme-edt": seaGlobe("#0f4f55"),
  "bvlgari-aqva-pour-homme-marine-edt": seaGlobe("#1f8a9c"),
  // A steel-hubbed disc in a black rubber tire.
  "bvlgari-black-edt": drawn(() => ({
    body: "M-32 0A88 88 0 1 1 32 0Z", half: 88, top: -170, glass: "#29262c",
    behind: solid(box(26, -206, -160, 3, 1), STEEL, 26) + rect(-26, -184, 52, 3, STEEL.shade),
    front: line(circle(0, -82, 78), "#55505a", 3) + Array.from({ length: 28 }, (_, i) => place(rect(-2, -88, 4, 9, "#6b6671"), 0, -82, i * 12.9)).join("") + shape(circle(0, -82, 58), STEEL.shade) + shape(circle(-1, -83, 55), STEEL.base) + shape("M12 -136A55 55 0 0 1 12 -30Q44 -82 12 -136Z", STEEL.shade, 0.6) + shape(circle(0, -82, 40), "#29262c") + print(-90, [24, 14], "#e6e8ef", 6, 6),
    shine: false,
  })),
  "bvlgari-omnia-crystalline-edt": omnia("#e9d5cd"),
  "bvlgari-omnia-amethyste-edt": omnia("#6a35a8"),
  "bvlgari-omnia-coral-edt": omnia("#dc2a2c"),
  "bvlgari-jasmin-noir-edp": drawn(() => ({
    body: "M-34 0A80 80 0 1 1 34 0Z", half: 80, top: -152, glass: "#201b24",
    behind: solid(box(24, -172, -146, 1), GOLD, 24) + solid(box(32, -226, -168, 12, 3), BLACK, 32) + solid(box(35, -180, -166, 4), GOLD, 35),
    front: shape("M30 -150C74 -100 60 -30 18 0H90V-150Z", "#0b080d") + shape(oval(-34, -98, 22, 28), "#4a4351", 0.6) + print(-74, [32, 18], "#dba53a", 5, 6),
    shine: "M-58 -92V-66",
  }), "The round black glass with gold is right. The cap is from memory."),

  // Cacharel
  // White opaline glass with round shoulders, washed with painted lilies.
  "cacharel-anais-anais-edt": drawn(() => ({
    body: mirrored([[28, -154, 3], [66, -142, 38], [66, 0, 20]]), half: 66, top: -154, glass: "#f8f7f3",
    behind: solid(box(28, -176, -150, 2), STEEL, 28) + rect(-28, -164, 56, 2, STEEL.shade) + solid(mirrored([[20, -234, 14], [36, -216, 16], [32, -178, 6]]), CRYSTAL, 36),
    front: shape("M40 -150Q66 -80 46 0H80V-150Z", "#cfcac2", 0.6) + [[-34, -44, -20, 26], [2, -30, 10, 30], [40, -48, 30, 26], [-58, -16, -50, 22], [30, -8, 60, 24]].map(([x, y, turn, size]) => place([-55, 0, 55].map((a) => place(shape(oval(0, -size * 0.5, size * 0.26, size * 0.6), a ? "#f7b9bd" : "#ee8088"), 0, 0, a)).join(""), x, y, turn)).join("") + line("M-60 -60Q-40 -66 -30 -54M14 -56Q30 -70 50 -66", "#9fd3cc", 4) + print(-98, [38], "#55505a", 7) + print(-84, [20], "#8a8590", 4),
    shine: "M-48 -112V-84",
  })),
  // One tall faceted cone: the upper half lifts off as the cap, above a dark red ring.
  "cacharel-loulou-edp": drawn(() => ({
    body: mirrored([[24, -256, 5], [30, -246, 4], [48, -166, 2], [78, -34, 6], [62, 0, 8]]), half: 78, top: -256, glass: "#3f86c8",
    front: facet([[-30, -246], [-14, -246], [-24, -166], [-48, -166]], "#7fb4e4") + facet([[14, -246], [30, -246], [48, -166], [24, -166]], "#255a94") + facet([[-24, -256], [24, -256], [14, -246], [-14, -246]], "#8fc0ea")
      + facet([[-48, -158], [-24, -158], [-38, -30], [-78, -34]], "#6fa8de") + facet([[24, -158], [48, -158], [78, -34], [38, -30]], "#22548c") + facet([[-78, -34], [-38, -30], [-32, 0], [-62, 0]], "#4f92d2") + facet([[38, -30], [78, -34], [62, 0], [32, 0]], "#1b4576") + facet([[-38, -30], [38, -30], [32, 0], [-32, 0]], "#336fac")
      + rect(-60, -168, 120, 11, "#5e1420") + rect(-60, -168, 120, 3, "#a03444"),
    shine: "M-12 -232V-184",
  })),
  // A flattened clear globe with a small pearl inside and a pebble stopper.
  "cacharel-noa-edt": drawn(() => ({
    body: "M-40 0C-76 -10 -88 -44 -86 -72C-82 -112 -48 -136 0 -138C48 -136 82 -112 86 -72C88 -44 76 -10 40 0Z", half: 86, top: -138, inner: "M-36 -14C-66 -22 -76 -48 -74 -72C-70 -104 -42 -126 0 -127C42 -126 70 -104 74 -72C76 -48 66 -22 36 -14Z", glass: "#eef2f2", opacity: 0.94, liquid: "#f1f0dc", fill: -84,
    behind: solid(box(17, -156, -132, 2), STEEL, 17) + solid(mirrored([[14, -190, 8], [34, -180, 10], [34, -162, 9], [16, -154, 4]]), CRYSTAL, 34) + shape(oval(-12, -178, 11, 4), "#ffffff"),
    front: shape(circle(-23, -29, 12), "#b9b3c4", 0.8) + shape(circle(-24, -30, 11), "#fbf7f4") + shape(circle(-28, -34, 3.5), "#ffffff") + shape("M50 -130C84 -90 74 -30 30 0H96V-130Z", "#9fb0b8", 0.35),
    shine: "M-58 -92V-68",
  })),
  // A red lipstick rising out of a rippled bottle that fades from black to clear.
  "cacharel-yes-i-am-edp": drawn(() => ({
    body: "M-46 -150H46Q54 -150 54 -136Q54 -118 49 -106Q56 -94 56 -78Q56 -62 50 -53Q56 -42 56 -24Q56 0 44 0H-44Q-56 0 -56 -24Q-56 -42 -50 -53Q-56 -62 -56 -78Q-56 -94 -49 -106Q-54 -118 -54 -136Q-54 -150 -46 -150Z", half: 56, top: -150, glass: "#1d1826",
    behind: solid("M-26 -190V-240A26 24 0 0 1 26 -240V-190Z", LIPSTICK, 26) + shape(oval(-2, -248, 17, 9), LIPSTICK.lit, 0.7) + solid(box(30, -196, -160, 2), STEEL, 30) + solid(box(47, -166, -146, 3), STEEL, 47) + rect(-30, -190, 60, 2, STEEL.shade),
    front: fade(-150, -10, "#17131f", "#b9b4cc") + shape("M30 -150H60V0H36Q48 -70 30 -150Z", INK, 0.3) + line("M-50 -106Q0 -94 50 -106M-50 -53Q0 -41 50 -53", "#8d86a4", 3, 0.8) + rect(-40, -10, 80, 10, "#e6e4ee", 0.8),
    shine: "M-41 -136V-114M-43 -92V-66",
  })),

  // Calvin Klein
  // Matte black flask with a black screw cap.
  "calvin-klein-ck-be-edt": drawn(() => ({
    body: mirrored([[24, -204, 3], [27, -186, 12], [60, -168, 28], [60, 0, 20]]), half: 60, top: -204, glass: "#29272c",
    behind: solid(box(22, -238, -200, 5, 2), BLACK, 22) + ribs(22, -232, -204, 8, "#5d5566", 0.6),
    front: shape("M38 -180V0H70V-180Z", "#141217", 0.7) + print(-112, [22], "#a4a8b2", 9) + print(-92, [10], "#a4a8b2", 4) + print(-22, [18], "#7d8290", 3),
    shine: "M-46 -142V-88",
  })),
  "calvin-klein-obsession-edp": egg("#d9821c", paint("#3a1c12")),
  "calvin-klein-obsession-for-men-edt": pebble("#f3d59a", paint("#4a2018")),
  // Purple glass held in a sweep of silver, like an orchid petal.
  "calvin-klein-euphoria-edp": drawn(() => ({
    body: "M-20 -222Q8 -230 30 -214C70 -170 74 -70 44 -8Q40 0 30 0H-30Q-40 0 -46 -10C-74 -80 -62 -170 -20 -222Z", half: 68, top: -224, glass: "#8a4a78",
    behind: solid(box(20, -254, -212, 6, 1), STEEL, 20),
    front: shape("M30 -220C84 -160 74 -40 34 0H90V-220Z", "#57284e", 0.7) + shape("M-20 -230C-90 -160 -76 -60 -40 0H4C-44 -60 -40 -150 30 -216Z", STEEL.base) + shape("M-6 -10C-44 -66 -38 -150 30 -216L20 -218C-54 -156 -56 -60 -14 0H4Z", STEEL.shade) + line("M-34 -196C-66 -140 -62 -70 -40 -20", "#ffffff", 5) + print(-92, [18], "#f3dcea", 5, 5, 22),
    shine: false,
  }), "The purple petal shape in silver is right. How the metal wraps around is from memory."),

  // Carolina Herrera
  "carolina-herrera-good-girl-blush-edp": stiletto("#f3b6c4"),
  "carolina-herrera-very-good-girl-edp": stiletto("#d8242c"),
  "carolina-herrera-good-girl-supreme-edp": stiletto("#4a1238", "The stiletto is right. The dark wine color is a guess."),
  "carolina-herrera-bad-boy-edt": bolt("#2a272c", "#1b181d", "#c99a4a"),
  "carolina-herrera-bad-boy-cobalt-edp": bolt("#a9a8c4", "#1a2466", "#2a3a9a"),
  "carolina-herrera-212-edt": capsule("#e6ebe6", paint("#cfd3d2"), "#f4f6f5"),
  "carolina-herrera-212-sexy-edp": capsule("#f0bfc4", paint("#eab2b8"), "#fbe3e4"),
  "carolina-herrera-212-vip-edp": capsule("#d9b04a", GOLD, "#8f5a12"),
  "carolina-herrera-212-men-edt": canister(47, 210, 6, paint("#b4b6b8"), paint("#a6a9ac"), "#3f7fc0"),
  "carolina-herrera-212-vip-men-edt": canister(55, 196, 18, STEEL, STEEL, INK),
  "carolina-herrera-212-vip-black-edp": canister(50, 246, 26, BLACK, BLACK, "#8d8a92", "#e6e6ea"),
  "carolina-herrera-ch-edt": leathered("#b01c28", 72, -138, 20, "#d9606a", true),
  "carolina-herrera-ch-men-edt": leathered("#26222a", 68, -160, 8, "#9a3a34", false),

  // Cartier
  // Thick crystal closed like a lighter by a bar of steel.
  "cartier-baiser-vole-edp": drawn(() => ({
    body: box(56, -176, 0, 4), half: 56, top: -176, inner: box(43, -170, -26, 3), glass: "#fbf2ef", opacity: 0.94, liquid: "#f6d6cd", fill: -152,
    behind: solid(box(56, -248, -178, 4, 1), STEEL, 56) + [-238, -230, -222, -214].map((y) => rect(-56, y, 112, 2, STEEL.shade, 0.7)).join("") + rect(-56, -184, 112, 6, STEEL.shade),
    front: rect(30, -152, 13, 126, "#d9a598", 0.5) + rect(-56, -14, 112, 3, "#ffffff") + print(-94, [24], "#7d6a68", 5),
  })),
  // A panther's face cut into the inside of a glass block that narrows to the foot, under a gold band and a flat bar of a cap.
  "cartier-la-panthere-edp": drawn(() => ({
    body: mirrored([[77, -178, 4], [77, -74, 26], [56, 0, 10]]), half: 77, top: -178, glass: "#fdf3e2", opacity: 0.97,
    behind: solid(box(77, -200, -176, 3), GOLD, 77) + print(-190, [26], GOLD.shade, 5) + solid(box(18, -216, -198, 1), GOLD, 18) + solid(box(47, -232, -213, 3), GOLD, 47),
    front: rect(-82, -12, 164, 12, "#ffffff", 0.8)
      + facet([[-62, -158], [-34, -146], [34, -146], [62, -158], [66, -112], [54, -64], [26, -20], [-26, -20], [-54, -64], [-66, -112]], "#ecb565")
      + pair([[62, -158], [66, -112], [40, -116], [34, -146]], "#fbdca4", "#b9782f") + facet([[-34, -146], [34, -146], [14, -104], [-14, -104]], "#f7cf8e") + pair([[34, -146], [40, -116], [14, -104]], "#fff0cf", "#d9983f")
      + pair([[66, -112], [54, -64], [30, -78], [40, -116]], "#f3c47a", "#a5662a") + pair([[54, -64], [26, -20], [18, -48], [30, -78]], "#fbdca4", "#c4822f") + facet([[-14, -104], [14, -104], [20, -58], [-20, -58]], "#fff0cf")
      + pair([[42, -104], [16, -90], [34, -86]], "#4a2c14", "#4a2c14") + facet([[-14, -58], [14, -58], [0, -44]], "#4a2c14") + line("M0 -44V-34M-14 -28Q0 -38 14 -28", "#8a5424", 3),
    shine: "M-70 -158V-104",
  })),
  // A golden capsule floating under a glass dome.
  "cartier-lenvol-edp": drawn(() => ({
    body: "M-70 0V-150A70 70 0 0 1 70 -150V0Z", half: 70, top: -220, glass: "#e8f0f4", opacity: 0.85,
    behind: solid(box(16, -240, -214, 5, 1), STEEL, 16),
    front: shape(box(46, -190, -22, 42, 20), "#ffffff") + clipped(box(43, -187, -25, 40, 18), rect(-60, -200, 120, 200, "#fbf0d8") + rect(-60, -140, 120, 140, "#e6b256") + rect(-60, -140, 120, 4, "#fbe2a8") + rect(20, -200, 40, 200, "#b57d2a", 0.45)) + solid(box(18, -222, -184, 3), STEEL, 18) + rect(-70, -14, 140, 14, STEEL.base) + rect(-70, -14, 140, 3, "#ffffff") + print(-90, [22], "#6b4310", 5),
    shine: "M-58 -144V-66",
  }), "The capsule under a dome is right. The cap and base are from memory."),
  // A soft-shouldered frosted bottle under a big fluted metal dome with a blue stone on top.
  "cartier-pasha-de-cartier-edt": drawn(() => ({
    body: mirrored([[46, -158, 4], [62, -142, 22], [62, 0, 12]]), half: 62, top: -158, inner: mirrored([[42, -148, 4], [52, -136, 16], [52, -16, 8]]), glass: "#f3f3d8", opacity: 0.96, liquid: "#e3e8b8", fill: -138,
    behind: solid("M-50 -170V-196Q-50 -240 0 -244Q50 -240 50 -196V-170Z", STEEL, 50) + [-32, -17, 0, 17, 32].map((x) => line(`M${x * 0.35} -240Q${x * 1.1} -220 ${x * 1.15} -186`, STEEL.shade, 2.5, 0.8)).join("") + shape("M-14 -241A14 13 0 0 1 14 -241Z", "#24459c") + solid(box(54, -184, -172, 5), STEEL, 54) + solid(box(50, -174, -154, 3), STEEL, 50) + rect(-50, -166, 100, 2.5, STEEL.shade),
    front: rect(38, -138, 14, 122, "#a9b070", 0.35) + print(-108, [20], "#55584a", 4) + print(-96, [30], "#55584a", 8) + print(-34, [18], "#55584a", 3),
  })),
  "cartier-declaration-edt": arc("#f3efd2", STEEL, "#3a3630"),
  "cartier-declaration-dun-soir-edt": arc("#8a2032", paint("#6a6d78"), "#f0d9dc", "The bottle is right for the line. The dark red and dark metal are from memory."),

  // Chanel
  "chanel-chance-edt": round("#f0d489"),
  "chanel-chance-eau-fraiche-edt": round("#cfe09a"),
  "chanel-chance-eau-vive-edt": round("#f8b287"),
  "chanel-chance-eau-splendide-edp": round("#c3a9e2"),
  "chanel-bleu-de-chanel-edt": flanker(bleu, { "#101a33": "#1a3158", "#2c4a86": "#3f66a8", "#1c305d": "#2a4880" }),
  "chanel-bleu-de-chanel-parfum": flanker(bleu, { "#101a33": "#0b1020", "#2c4a86": "#1f3157", "#1c305d": "#141f3b", "#dfe5f0": "#d3b67c", "#9aa6c0": "#d3b67c" }),
  "chanel-allure-homme-edition-blanche-edp": flanker(allureSport, { "#c5cad6": "#f3f2ec", "#9299ad": "#cfccc4", "#b0b6c6": "#e2dfd7", "#8a91a6": "#b9b5ab", "#d3202f": INK, ...swap(BLACK, IVORY) }),
  "chanel-allure-homme-sport-eau-extreme-edp": flanker(allureSport, { "#c5cad6": "#a9afbd", "#9299ad": "#757c90", "#b0b6c6": "#949bac", "#eef1f7": "#d5dae4", "#d3202f": INK }),
  "chanel-coco-mademoiselle-intense-edp": drawn(() => mademoiselle("#e3a071"), "Drawn as Coco Mademoiselle with deeper juice. The exact color is from memory."),
  "chanel-no-5-leau-edt": no5Like("#f3ead0", CRYSTAL, STEEL),
  "chanel-no-19-edp": no5Like("#e6dc98", BLACK, STEEL),
  "chanel-cristalle-edt": no5Like("#dfe59c", STEEL, STEEL),
  // Thin square glass whose four facets run into a golden label.
  "chanel-gabrielle-chanel-edp": drawn(() => ({
    body: box(84, -168, 0, 3), half: 84, top: -168, glass: "#f3dba6", opacity: 0.97,
    behind: solid(box(17, -186, -164, 1), GOLD, 17) + solid(box(31, -238, -182, 3), paint("#d9bd84"), 31),
    front: facet([[-84, -168], [84, -168], [26, -110], [-26, -110]], "#fdf0d0") + facet([[84, -168], [84, 0], [26, -58], [26, -110]], "#dcb469") + facet([[84, 0], [-84, 0], [-26, -58], [26, -58]], "#e6c27c") + facet([[-84, 0], [-84, -168], [-26, -110], [-26, -58]], "#fae5b8")
      + line("M-84 -168L-26 -110M84 -168L26 -110M84 0L26 -58M-84 0L-26 -58", "#ffffff", 2) + line("M-82 -166H82V-2H-82Z", "#fffaf0", 4) + rect(-26, -110, 52, 52, "#d9bd84") + line("M-26 -110H26V-58H-26Z", "#a57f3c", 1.5) + print(-94, [18, 13, 9], "#6b4a1c", 4, 5),
    shine: false,
  })),

  // Chloé
  "chloe-chloe-edp": pleated("#f3dcae", paint("#e6c9b0")),
  "chloe-roses-de-chloe-edt": pleated("#f3d3bd", paint("#c9574a")),
  // A love lock: clear pleated glass, a metal collar, an arched clear cap and a ribbon at the side.
  "chloe-love-story-edp": drawn(() => ({
    body: box(60, -158, 0, 6), half: 60, top: -158, inner: box(50, -128, -15, 4), glass: "#fbf8ea", opacity: 0.95, liquid: "#f4efcf", fill: -118,
    behind: shape("M-44 -172V-204A44 44 0 0 1 44 -204V-172Z", CRYSTAL.base, 0.75) + line("M-41 -172V-204A41 41 0 0 1 41 -204V-172", "#c3b88a", 5) + line("M-34 -178V-204A34 34 0 0 1 -14 -235", "#ffffff", 4) + solid(box(14, -222, -170, 3), paint("#d3c9a0"), 14),
    front: Array.from({ length: 9 }, (_, i) => rect(-45 + i * 11.5, -118, 2.5, 102, "#ffffff", 0.8) + rect(-42 + i * 11.5, -118, 1.5, 102, "#cfc58e", 0.5)).join("") + print(-24, [26], "#8a7f50", 5) + rect(-50, -9, 100, 3, "#ffffff", 0.9),
    over: solid(box(62, -174, -142, 3), paint("#d6cda6"), 62) + print(-160, [20], "#8a7f50", 4) + shape("M40 -176L62 -188Q92 -160 98 -104L84 -98Q76 -146 46 -164Z", "#f8f3e2") + line("M58 -180Q82 -156 90 -104", "#cfc6a8", 2),
    shine: false,
  })),
  // A saddle bag of glass: round at the foot, a tall gold cap banded in suede, and a cord down one side.
  "chloe-nomade-edp": drawn(() => ({
    body: "M-46 -156Q-60 -154 -64 -140L-76 -72Q-78 -20 -34 0H34Q78 -20 76 -72L64 -140Q60 -154 46 -156Z", half: 76, top: -156, inner: "M-46 -146L-54 -138L-65 -72Q-66 -28 -30 -13H30Q66 -28 65 -72L54 -138L46 -146Z", glass: "#fbeee8", opacity: 0.95, liquid: "#f8dcd2", fill: -124,
    behind: solid(box(26, -212, -190, 3), GOLD, 26) + solid(box(25, -194, -172, 1), paint("#d3a58c"), 25) + solid(box(31, -176, -152, 2), GOLD, 31) + print(-166, [16], GOLD.shade, 4),
    front: shape("M48 -150Q80 -60 28 0H90V-150Z", "#c9927c", 0.35) + print(-30, [28], "#a0705a", 4),
    over: line("M26 -184Q50 -180 62 -146Q84 -90 98 -62Q104 -36 74 -30Q52 -28 58 -10", "#c79a80", 5) + line("M26 -182Q46 -170 56 -140Q74 -92 86 -60", "#a0705a", 3.5),
  })),

  "coach-coach-new-york-edp": hangtag("#f3eed4", paint("#c9bd8a"), "#211a26"),
  "coach-coach-floral-edp": hangtag("#f6c4b8", ROSE_GOLD, "#f0a0b0", true),
  "davidoff-cool-water-intense-edp": flanker(designerC["davidoff-cool-water-edt"], { "#1668b4": "#17427f", "#0f56a0": "#102f63", "#0a3a78": "#081c40", "#6fb4ea": "#c99a58", "#f4f8ff": "#e6c490", ...swap(paint("#123f86"), paint("#0f2954")) }, "Drawn as Cool Water in darker blue. The gold print is from memory."),

  // Diesel
  // A flask in a zipped canvas pouch.
  "diesel-fuel-for-life-edt": drawn(() => ({
    body: mirrored([[24, -186, 4], [30, -172, 12], [70, -148, 34], [72, 0, 14]]), half: 72, top: -186, glass: "#bfa078",
    behind: solid(box(22, -238, -180, 4, 2), paint("#8d8078"), 22) + ribs(22, -230, -196, 7, "#4d4440", 0.6),
    front: weaveCloth("#d8bd96", "#8f7350") + rect(-7, -190, 14, 190, "#6b5238") + Array.from({ length: 22 }, (_, i) => rect(i % 2 ? 0 : -5, -188 + i * 8, 5, 4, "#e0d6c4")).join("") + shape("M44 -170Q72 -90 52 0H80V-170Z", INK, 0.15)
      + `<path d="M-60 -136V-12H-14M60 -136V-12H14" fill="none" stroke="#5a4128" stroke-width="2" stroke-dasharray="6 4"/>` + rect(-52, -76, 34, 24, "#e6d5b6") + print(-69, [11, 7], "#5a4128", 4, 4, -35),
    over: solid(polygon([[-6, -160, 2], [6, -160, 2], [5, -128, 4], [-5, -128, 4]]), STEEL, 6),
    shine: false,
  })),
  // A cut purple heart run through by a black dagger.
  "diesel-loverdose-edp": drawn(() => ({
    body: polygon([[0, -140, 2], [38, -172, 3], [76, -164, 3], [94, -124, 3], [78, -72, 3], [14, 0, 2], [-14, 0, 2], [-78, -72, 3], [-94, -124, 3], [-76, -164, 3], [-38, -172, 3]]), half: 94, top: -172, glass: "#7a3cae",
    behind: place(solid(box(9, -56, 0, 2), BLACK, 9) + solid(box(24, -14, -4, 3), BLACK, 24) + shape(circle(0, -58, 10), BLACK.base) + shape(circle(-3, -61, 4), BLACK.lit), 42, -164, 30),
    front: pair([[0, -140], [38, -172], [46, -128], [0, -104]], "#c79aea", "#8f52c4") + pair([[38, -172], [76, -164], [94, -124], [46, -128]], "#e0c3f6", "#5f2a90") + pair([[94, -124], [78, -72], [38, -80], [46, -128]], "#a566d8", "#43186c") + pair([[78, -72], [14, 0], [0, 0], [0, -42], [38, -80]], "#8a48c0", "#371259") + pair([[0, -104], [46, -128], [38, -80], [0, -42]], "#b57ce2", "#6d319e"),
    over: facet([[-58, -20], [-40, -46], [-30, -38]], BLACK.base) + line("M-54 -24L-36 -42", BLACK.lit, 2),
    shine: false,
  }), "The cut purple heart and black dagger are right. The dagger's angle is from memory."),
  // A clenched glass fist wearing a steel knuckle ring.
  "diesel-only-the-brave-edt": drawn(() => ({
    body: "M-54 0V-34Q-82 -58 -82 -96V-184Q-82 -206 -62 -206Q-50 -206 -42 -198Q-36 -216 -20 -216Q-6 -216 0 -206Q8 -216 22 -214Q36 -212 41 -198Q50 -206 62 -203Q80 -199 80 -180V-92Q78 -56 54 -34V0Z", half: 82, top: -216, glass: "#d3dfe6", opacity: 0.97,
    front: [-61, -20, 21, 61].map((x, i) => shape(polygon([[x - 18, -200 - (i % 3 ? 10 : 0), 16], [x + 18, -200 - (i % 3 ? 10 : 0), 16], [x + 18, -98, 15], [x - 18, -98, 15]]), "#f1f6f8", 0.85) + rect(x + 7, -188, 9, 78, "#93a8b6", 0.6) + rect(x - 13, -186, 5, 30, "#ffffff")).join("")
      + line("M-41 -200V-104M0 -206V-104M41 -200V-104", "#7f95a4", 3) + shape(polygon([[-80, -96, 10], [-52, -104, 10], [34, -84, 16], [30, -50, 16], [-60, -52, 14]]), "#fafcfd") + shape(polygon([[-60, -64, 6], [32, -62, 10], [28, -48, 10], [-56, -46, 8]]), "#93a8b6", 0.7) + line("M12 -82Q22 -80 24 -68", "#7f95a4", 2.5) + rect(-60, -30, 120, 30, "#e2d6a6", 0.8) + shape("M58 -200H84V-60L54 -34V0H36V-40Q66 -70 58 -200Z", "#6f8795", 0.35),
    over: solid("M-86 -160Q0 -174 84 -158V-130Q0 -146 -86 -132Z", STEEL, 84) + print(-157, [46], "#474e64", 8),
    shine: false,
  })),

  // Dior
  "dior-sauvage-parfum": sauvage(true, ["#05070c", "#070a12", "#090e18", "#0b1420", "#0d1c2d", "#12293e", "#1b3f57", "#2f6680"]),
  "dior-sauvage-elixir-parfum": sauvage(true, ["#04060c", "#050a16", "#071024", "#0a1836", "#0d2149", "#112c5e", "#163872", "#214c8c"], undefined, true),
  "dior-dior-homme-edt": strawHomme("#eae2c4"),
  "dior-dior-homme-parfum": { ...strawHomme("#a8602c", PAPER), sure: false, note: "The clear block, black cap and black stem are right for the line. The juice color is from memory." },
  "dior-dior-homme-cologne-edc": strawHomme("#f1f4ea", "#5d6470", { "#1b1520": "#e3e8ee", "#7a7082": "#ffffff", ...swap(BLACK, IVORY) }),
  "dior-fahrenheit-parfum": flanker(designerA["dior-fahrenheit-edt"], { "#7e1514": "#5a1012", "#a31f15": "#701512", "#c53317": "#861c13", "#dd4f1b": "#9c2715", "#ec7022": "#b23718", "#f4922d": "#c64a1c", "#f9b03c": "#d65f22", "#fbc850": "#e2762b" }),
  "dior-miss-dior-blooming-bouquet-edt": drawn(() => missDior(58, -156, "#f79cc6", paint("#c9cad6"))),
  "dior-miss-dior-cherie-edp": drawn(() => missDior(66, -150, "#f3c0a4", STEEL), "The square glass and silver bow are right. The proportions are from memory."),
  "dior-poison-edt": drawn(() => poisonApple("#1c1a26", CRYSTAL, paint("#5a5560"), "#d9b56a")),
  "dior-tendre-poison-edt": drawn(() => poisonApple("#5cae74", CRYSTAL, GOLD, "#f6e6b0"), "The apple shape is right. The green and the clear stopper are from memory."),
  "dior-pure-poison-edp": drawn(() => poisonApple("#dcd8ea", paint("#3a1330"), paint("#8f8a9c"), "#6b5a78", "#a79fc0")),
  "dior-midnight-poison-edp": drawn(() => poisonApple("#1f3a94", paint("#16255c"), STEEL, "#dfe5f0"), "The apple shape is right. The stopper's color is from memory."),
  "dior-poison-girl-edp": drawn(() => poisonApple("#e2413c", BLACK, BLACK, "#3a0d18", "#4a0f1a")),
  "dior-eau-sauvage-edt": slantedFlutes("#e3eab0", STEEL),
  "dior-eau-sauvage-parfum": slantedFlutes("#d9932f", paint("#5f636e"), "The fluted glass and silver band are right for the line. The amber and dark cap are from memory."),

  // An army canteen with its cap on a strap.
  "hugo-boss-hugo-man-edt": drawn(() => ({
    body: mirrored([[24, -192, 3], [26, -178, 10], [70, -158, 40], [70, 0, 24]]), half: 70, top: -192, inner: mirrored([[17, -182, 3], [18, -168, 10], [58, -148, 34], [58, -16, 18]]), glass: "#e3ecdc", opacity: 0.94, liquid: "#cfe0b8", fill: -138,
    behind: solid(box(28, -238, -188, 5, 2), paint("#4d5c3a"), 28) + ribs(28, -230, -196, 9, "#2b3520", 0.6),
    front: shape("M44 -150Q64 -80 44 0H80V-160Z", "#8fa87a", 0.4) + print(-92, [32], "#33402a", 9) + print(-76, [18], "#33402a", 4),
    over: rect(-30, -188, 60, 8, "#33402a") + line("M27 -184Q50 -184 46 -206Q42 -226 26 -224", "#33402a", 5),
  }), "The canteen shape is right. The cap's green and its strap are from memory."),
};

/** The open threads of canvas. */
function weaveCloth(lit: string, shade: string): string {
  return line(Array.from({ length: 24 }, (_, i) => `M-80 ${-184 + i * 8}H80`).join(""), shade, 1.5, 0.45) + line(Array.from({ length: 20 }, (_, i) => `M${-76 + i * 8} -190V0`).join(""), lit, 1.5, 0.5);
}
