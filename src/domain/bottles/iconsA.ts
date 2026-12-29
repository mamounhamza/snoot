import { designerA, sauvage } from "./designerA";
import { curved, designerB, facet, pair } from "./designerB";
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

/** Crossing stripes of a woven check. */
const check = (light: string, dark: string, accent: string) =>
  [-52, 0, 52].map((x) => rect(x - 10, -200, 6, 200, light, 0.8) + rect(x - 1, -200, 6, 200, dark, 0.7) + rect(x + 17, -200, 2, 200, accent, 0.9)).join("")
  + [-138, -86, -34].map((y) => rect(-104, y - 10, 208, 6, light, 0.8) + rect(-104, y - 1, 208, 6, dark, 0.7) + rect(-104, y + 17, 208, 2, accent, 0.9)).join("");

/** Leather or metal strips woven over and under each other. */
const weave = (half: number, top: number, foot: number, lit: string, shade: string, size = 14) => {
  let path = "", back = "";
  for (let y = top, row = 0; y < foot; y += size, row++) for (let x = -half - size, column = 0; x < half; x += size, column++)
    if ((row + column) % 2) path += `M${n(x)} ${n(y + size)}l${size} ${-size}`; else back += `M${n(x)} ${n(y)}l${size} ${size}`;
  return line(path, lit, 5, 0.85) + line(back, shade, 5, 0.75);
};

/** A tied bow: two loops, two tails and a knot. */
const bow = (y: number, wide: number, { base, lit, shade }: Material, tail = 46) =>
  shape(polygon([[-5, y, 2], [5, y, 2], [-wide * 0.45, y + tail, 1], [-wide * 0.72, y + tail - 7, 1]]), base) + shape(polygon([[5, y, 2], [-5, y, 2], [wide * 0.45, y + tail, 1], [wide * 0.72, y + tail - 7, 1]]), shade)
  + shape(polygon([[0, y, 3], [-wide * 0.88, y - 20, 8], [-wide, y, 8], [-wide * 0.88, y + 20, 8]]), lit) + shape(polygon([[0, y, 3], [wide * 0.88, y - 20, 8], [wide, y, 8], [wide * 0.88, y + 20, 8]]), base)
  + line(`M-9 ${y}L${n(-wide * 0.66)} ${y - 5}M9 ${y}L${n(wide * 0.66)} ${y - 5}`, shade, 2) + shape(box(8, y - 10, y + 10, 4), base);

/** Ariana Grande's cut gem: studded black cap and a fluffy pom-pom on a chain. */
const gem = (glass: string, pom: string, note?: string) => drawn(() => {
  const [light, dark] = [lighter(glass), darker(glass, 0.3)];
  return {
    body: mirrored([[34, -170, 2], [72, -128, 2], [80, -76, 2], [58, -18, 2], [44, 0, 2]]), half: 80, top: -170, glass,
    behind: solid(box(20, -186, -166, 1), STEEL, 20) + solid(box(30, -238, -182, 4, 2), BLACK, 30)
      + [-226, -210, -194].map((y) => [-20, -7, 7, 20].map((x) => shape(circle(x, y, 3.2), STEEL.base)).join("")).join(""),
    front: facet([[-34, -170], [34, -170], [0, -134]], light) + pair([[34, -170], [72, -128], [40, -106], [0, -134]], lighter(glass, 0.3), dark)
      + pair([[72, -128], [80, -76], [40, -106]], lighter(glass, 0.65), darker(glass, 0.42)) + pair([[80, -76], [58, -18], [30, -52], [40, -106]], glass, dark)
      + facet([[0, -134], [40, -106], [30, -52], [0, -32], [-30, -52], [-40, -106]], lighter(glass, 0.22)) + facet([[0, -134], [-40, -106], [-30, -52]], "#ffffff", 0.3)
      + pair([[30, -52], [58, -18], [44, 0], [0, 0], [0, -32]], light, darker(glass, 0.42)),
    over: line("M22 -178Q50 -178 60 -160", STEEL.shade, 2.5)
      + Array.from({ length: 14 }, (_, i) => place(shape(oval(0, -17, 6, 12), i % 2 ? pom : lighter(pom, 0.28)), 66, -138, i * 25.7)).join("") + shape(circle(65, -139, 15), lighter(pom, 0.15)) + shape(circle(60, -144, 6), lighter(pom, 0.45)),
    shine: false,
  };
}, note);

/** Ariana Grande Cloud: a rounded glass bottle sitting in a puffy cloud. */
const cloud = (glass: string, puff: Material, note: string) => drawn(() => {
  const puffs = [[-66, -38, 34], [-30, -58, 32], [20, -50, 36], [66, -36, 34], [0, -30, 40]] as const;
  return {
    body: "M-62 -20V-128A62 62 0 0 1 62 -128V-20Z", half: 62, top: -190, inner: "M-51 -26V-126A51 51 0 0 1 51 -126V-26Z", glass: lighter(glass, 0.35), opacity: 0.95, liquid: glass, fill: -150,
    behind: solid(box(15, -206, -184, 1), STEEL, 15) + solid(box(24, -248, -202, 9, 3), puff, 24),
    front: shape("M30 -176C52 -150 50 -90 40 -40H64V-170Z", darker(glass, 0.25), 0.4),
    over: shape("M-98 -30Q-98 0 -70 0H70Q98 0 98 -30Z", puff.base) + puffs.map(([x, y, r]) => shape(circle(x, y, r), puff.base)).join("")
      + shape("M-98 -22Q-90 0 -66 0H70Q100 -2 99 -40Q90 -14 60 -16Q40 -6 20 -14Q-10 -4 -34 -16Q-70 -8 -98 -22Z", puff.shade, 0.75)
      + line("M-90 -48Q-82 -64 -66 -64M-48 -74Q-36 -84 -22 -80M6 -76Q18 -80 32 -74", puff.lit, 4),
    shine: "M-40 -148V-112",
  };
}, note);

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

/** Emporio Armani You: rounded glass with two linked rings around the neck. */
const linkedRings = (juice: string, cap: Material) => drawn(() => ({
  body: mirrored([[24, -172, 5], [74, -160, 34], [74, 0, 26]]), half: 74, top: -172, inner: mirrored([[20, -161, 5], [62, -149, 28], [62, -18, 20]]), glass: lighter(juice, 0.7), opacity: 0.94, liquid: juice, fill: -136,
  behind: solid(box(18, -196, -168, 1), STEEL, 18) + solid(box(29, -250, -192, 6, 2), cap, 29),
  front: shape("M62 -140V-18H20Q60 -60 40 -136Z", darker(juice, 0.35), 0.5) + line(circle(0, -78, 25), lighter(juice, 0.45), 3) + line("M-34 -78H34M-28 -68H28M-34 -88H34", lighter(juice, 0.45), 4),
  over: line(oval(-13, -181, 27, 10), STEEL.shade, 8) + line(oval(13, -178, 27, 10), STEEL.shade, 8) + line(oval(-13, -182, 27, 10), STEEL.base, 5) + line(oval(13, -179, 27, 10), "#eef1f7", 5),
}));

/** Armani Privé: a lacquered column with a polished pebble on top. */
const pebbleColumn = (lacquer: string) => drawn(() => ({
  body: box(46, -188, 0, 5), half: 46, top: -188, glass: lacquer,
  behind: solid(box(18, -204, -184, 1), GOLD, 18) + solid(polygon([[-36, -246, 18], [26, -256, 20], [40, -214, 14], [32, -200, 7], [-32, -200, 8], [-41, -214, 13]]), BLACK, 38) + shape(polygon([[-25, -238, 7], [16, -246, 8], [9, -236, 5], [-23, -230, 5]]), "#ffffff", 0.45),
  front: rect(-37, -188, 4, 188, lighter(lacquer, 0.3)) + rect(26, -188, 20, 188, darker(lacquer, 0.5), 0.7) + rect(-46, -12, 92, 3, lighter(lacquer, 0.3)) + print(-106, [24, 16], "#d9bf94", 5, 6) + print(-34, [12], "#d9bf94", 3),
  shine: "M-26 -168V-110",
}));

/** Azzaro Wanted: the cylinder of a revolver. */
const barrel = (glass: string, metal: Material, ink = lighter(metal.base, 0.6)) => drawn(() => ({
  body: box(62, -176, 0, 9, 7), half: 62, top: -176, glass,
  behind: solid(box(26, -192, -172, 1), BLACK, 26) + solid(box(42, -248, -188, 5, 3), metal, 42) + ribs(42, -240, -198, 7, metal.shade, 0.7) + rect(-42, -196, 84, 3, metal.lit),
  front: rect(46, -176, 16, 176, darker(glass), 0.6) + rect(-62, -176, 124, 16, metal.base) + rect(-62, -162, 124, 3, metal.shade) + rect(-62, -22, 124, 22, metal.base) + rect(-62, -22, 124, 3, metal.lit)
    + [-44, 0, 44].map((x) => shape(polygon([[x - 13, -170, 13], [x + 13, -170, 13], [x + 13, -66, 13], [x - 13, -66, 13]]), metal.shade) + shape(polygon([[x - 10, -170, 10], [x + 13, -170, 13], [x + 13, -69, 12], [x - 10, -69, 11]]), darker(glass, 0.3)) + rect(x - 6, -158, 4, 76, lighter(glass, 0.6), 0.7)).join("")
    + print(-50, [32, 18], ink, 6, 5),
  shine: false,
}));

/** Bottega Veneta: a round-shouldered carafe with woven leather pressed into its foot. */
const carafe = (juice: string, leather: string, note?: string) => drawn(() => ({
  body: mirrored([[24, -186, 3], [26, -168, 14], [74, -148, 38], [76, 0, 18]]), half: 76, top: -186, inner: mirrored([[17, -178, 3], [18, -158, 12], [63, -138, 32], [64, -20, 14]]), glass: lighter(juice, 0.55), opacity: 0.94, liquid: juice, fill: -126,
  behind: solid(box(27, -242, -194, 5, 2), paint(leather), 27),
  front: rect(-80, -44, 160, 44, darker(juice, 0.12), 0.7) + weave(80, -42, 2, lighter(juice, 0.75), darker(juice, 0.35)) + print(-96, [30], darker(juice, 0.6), 5),
  over: solid(box(29, -200, -180, 3), paint(leather), 29) + line("M-29 -190H29", lighter(leather, 0.4), 1.8) + line("M12 -184Q24 -170 20 -150M12 -184Q32 -176 36 -156", leather, 3.5),
}), note);

const CRYSTALS = [[-46, -120], [-20, -138], [12, -132], [44, -116], [-64, -86], [-32, -104], [0, -108], [30, -92], [62, -78], [-50, -58], [-14, -72], [16, -58], [48, -46], [-30, -34], [4, -30], [28, -22], [-66, -112], [64, -106]] as const;
/** Britney Spears Fantasy: a jewelled ball with a pointed stopper. */
const jewelled = (ball: string, stones: string, metal: Material, note?: string) => drawn(() => ({
  body: "M-34 0A82 82 0 1 1 34 0Z", half: 82, top: -156, glass: ball,
  behind: solid(box(20, -178, -150, 3), metal, 20) + solid("M-24 -176C-32 -204 -10 -214 0 -254C10 -214 32 -204 24 -176Z", metal, 27) + line("M-22 -190Q4 -188 18 -206M-12 -206Q2 -206 9 -220", metal.shade, 2.5) + rect(-24, -180, 48, 4, metal.lit),
  front: shape("M30 -160C80 -110 66 -30 20 0H92V-160Z", darker(ball), 0.6)
    + CRYSTALS.map(([x, y]) => shape(polygon([[x, y - 8, 1], [x + 7, y, 1], [x, y + 8, 1], [x - 7, y, 1]]), stones) + shape(polygon([[x, y - 8, 0], [x, y, 0], [x - 7, y, 0]]), lighter(stones, 0.65))).join(""),
  shine: "M-60 -96V-72",
}), note);

/** Burberry Brit: a square bottle printed all over with the check. */
const checked = (glass: string, stripes: readonly [string, string, string]) => drawn(() => ({
  body: box(74, -164, 0, 8), half: 74, top: -164, glass: lighter(glass, 0.25),
  behind: solid(box(18, -180, -160, 1), STEEL, 18) + solid(box(28, -234, -176, 4, 2), STEEL, 28) + rect(-28, -184, 56, 3, STEEL.shade),
  front: rect(-64, -154, 128, 136, glass) + check(...stripes) + line("M-64 -154H64V-18H-64Z", "#ffffff", 2.5, 0.8) + rect(-74, -8, 148, 3, "#ffffff", 0.7),
}));

/** Burberry London: a bottle dressed in stitched cloth. */
const clothed = (cloth: string, pattern: string, cap: Material) => drawn(() => ({
  body: box(68, -172, 0, 8), half: 68, top: -172, glass: cloth,
  behind: solid(box(20, -188, -168, 1), GOLD, 20) + solid(box(36, -238, -184, 4, 2), cap, 36) + rect(-36, -190, 72, 3, GOLD.base),
  front: pattern + rect(52, -172, 16, 172, INK, 0.12) + `<path d="M-60 -164H60V-8H-60Z" fill="none" stroke="${darker(cloth, 0.5)}" stroke-width="2" stroke-dasharray="6 4"/>` + rect(-34, -106, 68, 34, GOLD.base) + rect(-34, -106, 68, 3, GOLD.lit) + print(-95, [22, 14], "#4a2f10", 4, 5),
  shine: false,
}), "The cloth cover is right. The metal plate and cap are from memory.");

/** My Burberry: a horn-look cap from a trench coat and a knot of its cloth at the neck. */
const trench = (juice: string, cloth: Material, horn: Material, knotted: boolean) => drawn(() => ({
  body: box(72, -156, 0, 10, 8), half: 72, top: -156, inner: box(60, -145, -22, 6), glass: lighter(juice, 0.7), opacity: 0.94, liquid: juice, fill: -132,
  behind: solid(box(24, -176, -152, 1), GOLD, 24) + solid(box(40, -232, -172, 9, 4), horn, 40) + line("M-30 -216Q-8 -206 8 -218T36 -212M-34 -196Q-10 -186 10 -198T38 -192", horn.lit, 3, 0.6) + rect(-40, -180, 80, 3, GOLD.base),
  front: rect(48, -132, 12, 110, darker(juice, 0.3), 0.5) + rect(-60, -14, 120, 3, "#ffffff", 0.8) + print(-86, [42, 24], "#3a2a20", 6, 6),
  over: solid(box(27, -170, -156, 3), cloth, 27) + (knotted ? bow(-160, 44, cloth, 40) : line("M4 -160Q20 -140 14 -116M-2 -160Q-10 -140 -20 -124", cloth.base, 7) + shape(box(10, -172, -152, 4), cloth.lit)),
}));

/** Bvlgari Aqva: a sea-polished globe under a sweeping metal crown. */
const seaGlobe = (water: string) => drawn(() => ({
  body: "M-36 0A88 88 0 1 1 36 0Z", half: 88, top: -168, inner: "M-34 -14A76 76 0 1 1 34 -14Z", glass: water, opacity: 0.96, liquid: mix(water, "#0a2f3d", 0.25), fill: -120,
  behind: solid(box(24, -204, -156, 4, 1), STEEL, 24) + rect(-24, -186, 48, 3, STEEL.shade),
  front: shape("M34 -160C82 -110 66 -30 18 -6H96V-160Z", darker(water, 0.45), 0.5) + shape("M-76 -58Q-40 -76 0 -58T76 -58V0H-76Z", lighter(water, 0.3), 0.35) + print(-88, [30, 18], "#eef6f8", 5, 6),
  over: solid("M-60 -142Q-40 -176 0 -178Q40 -176 60 -142Q30 -160 0 -160Q-30 -160 -60 -142Z", STEEL, 60),
  shine: "M-60 -104V-70",
}), "The round sea-colored glass is right. The metal crown is from memory.");

/** Bvlgari Omnia: a ring of glass linked through a ring of metal. */
const omnia = (juice: string) => drawn(() => ({
  body: circle(0, -74, 74), half: 74, top: -148, inner: circle(0, -74, 64), glass: lighter(juice, 0.5), opacity: 0.95, liquid: juice, fill: -122,
  behind: line(circle(0, -182, 53), STEEL.shade, 20) + line(circle(-1, -183, 53), STEEL.base, 15) + line("M-46 -210A53 53 0 0 1 -14 -234", "#ffffff", 5),
  front: shape(circle(0, -74, 34), darker(juice, 0.25), 0.35) + shape(circle(0, -74, 29), lighter(juice, 0.55)) + line(circle(0, -74, 34), "#ffffff", 3) + shape("M30 -140A74 74 0 0 1 30 -8Q70 -60 30 -140Z", darker(juice, 0.35), 0.35),
  over: line("M-46 -157A53 53 0 0 0 -4 -129.5", STEEL.shade, 20) + line("M-47 -158A53 53 0 0 0 -4 -130.5", STEEL.base, 15) + line("M-42 -153A53 53 0 0 0 -22 -138", "#ffffff", 4),
  shine: "M-52 -96Q-56 -76 -51 -58",
}), "The two linked rings are right. How the metal ring is turned is from memory.");

/** Calvin Klein Obsession: an amber pebble with a dark oval top. */
const pebble = (w: number, top: number, juice: string, cap: Material) => drawn(() => ({
  body: curved([[w * 0.42, top], [w * 0.86, top * 0.84], [w, top * 0.5], [w * 0.88, top * 0.16], [w * 0.58, 0]]), half: w, top, glass: juice,
  behind: solid(box(w * 0.36, top - 12, top + 6, 1), GOLD, w * 0.36) + solid(curved([[w * 0.3, top - 58], [w * 0.54, top - 44], [w * 0.58, top - 26], [w * 0.44, top - 8]]), cap, w * 0.56),
  front: shape(`M${n(w * 0.3)} ${top}C${n(w * 0.8)} ${n(top * 0.7)} ${n(w * 0.7)} ${n(top * 0.2)} ${n(w * 0.3)} 0H${w + 10}V${top}Z`, darker(juice), 0.6) + shape(oval(-w * 0.3, top * 0.6, w * 0.34, -top * 0.26), lighter(juice, 0.35), 0.5) + print(top * 0.36, [w * 0.44, w * 0.26], "#ffe9c8", 5, 5),
}));

/** Carolina Herrera Bad Boy: a lightning bolt. */
const bolt = (color: string, trim: Material, note: string) => drawn(() => ({
  body: polygon([[-16, -256, 4], [62, -256, 4], [36, -158, 3], [74, -150, 4], [10, 0, 5], [-48, 0, 5], [-24, -104, 3], [-64, -112, 4]]), half: 70, top: -256, glass: color,
  front: facet([[62, -256], [36, -158], [74, -150], [10, 0], [-14, 0], [34, -136], [2, -142], [30, -256]], darker(color, 0.5)) + facet([[-16, -256], [2, -256], [-42, -110], [-64, -112]], lighter(color, 0.35)) + facet([[-24, -104], [-6, -101], [-30, 0], [-48, 0]], lighter(color, 0.35))
    + facet([[-20, -260], [70, -260], [58, -226], [-30, -226]], trim.base) + facet([[36, -260], [70, -260], [58, -226], [28, -226]], trim.shade) + rect(-60, -228, 130, 4, trim.lit) + rect(-60, -10, 120, 10, trim.base),
  shine: false,
}), note);

/** Carolina Herrera 212: a pill in two halves, metal above and glass or metal below. */
const pill = (half: number, upper: Material, lower: Material, ink?: string) => drawn(() => ({
  body: box(half, -246, 0, half * 0.95, half * 0.6), half, top: -246, glass: lower.base,
  front: rect(half * 0.4, -110, half, 110, lower.shade, 0.6) + rect(-half * 0.74, -98, 6, 70, lower.lit) + solid(`M-104 -250H104V-114H-104Z`, upper, half) + rect(-104, -118, 208, 4, upper.lit) + rect(-104, -114, 208, 4, darker(upper.shade, 0.3))
    + (ink ? print(-74, [half * 0.6, half * 0.4], ink, 6, 6) : rect(-104, -12, 208, 3, lower.lit, 0.8)),
  shine: false,
}));

/** Carolina Herrera CH: a flask wrapped in stitched leather. */
const leathered = (leather: string, metal: Material, note: string) => drawn(() => ({
  body: box(68, -176, 0, 10), half: 68, top: -176, glass: leather,
  behind: solid(box(22, -192, -172, 1), metal, 22) + solid(box(38, -244, -188, 5, 2), metal, 38) + rect(-38, -198, 76, 3, metal.shade),
  front: rect(48, -176, 20, 176, darker(leather), 0.55) + `<path d="M-60 -168H60V-8H-60Z" fill="none" stroke="${lighter(leather, 0.6)}" stroke-width="2" stroke-dasharray="6 4"/>` + solid(box(28, -118, -66, 4), metal, 28) + shape(box(18, -108, -76, 3), darker(leather, 0.2)) + print(-95, [10], metal.lit, 5),
  shine: "M-50 -152V-96",
}), note);

/** Cartier Déclaration: clear walls under a sprung arc of metal. */
const arc = (juice: string, metal: Material) => drawn(() => ({
  body: mirrored([[60, -186, 30], [62, 0, 8]]), half: 62, top: -186, inner: mirrored([[49, -170, 22], [51, -20, 5]]), glass: lighter(juice, 0.6), opacity: 0.94, liquid: juice, fill: -140,
  behind: solid(box(24, -226, -180, 4, 1), metal, 24) + solid(box(15, -246, -222, 6, 1), metal, 15) + rect(-24, -206, 48, 3, metal.shade),
  front: rect(37, -140, 14, 120, darker(juice, 0.35), 0.5) + print(-90, [32, 20], darker(juice, 0.75), 5, 6),
  over: line("M-61 -140V-158Q-60 -190 -28 -190H28Q60 -190 61 -158V-140", metal.shade, 11) + line("M-62 -140V-159Q-61 -191 -29 -191H28Q59 -191 60 -159V-140", metal.base, 7) + line("M-58 -164Q-54 -186 -30 -190", metal.lit, 3),
}), "The arc of metal over clear glass is right. The button and proportions are from memory.");

/** Chloé: pleated glass, a silver collar and a hand-tied ribbon. */
const pleated = (juice: string, ribbon: Material) => drawn(() => ({
  body: box(68, -160, 0, 14, 10), half: 68, top: -160, inner: box(58, -148, -18, 8), glass: lighter(juice, 0.5), opacity: 0.95, liquid: juice, fill: -148,
  behind: solid(box(30, -226, -176, 10, 3), CRYSTAL, 30) + solid(box(19, -218, -176, 5, 1), STEEL, 19),
  front: Array.from({ length: 11 }, (_, i) => rect(-62 + i * 12, -146, 3, 136, "#ffffff", 0.75) + rect(-58 + i * 12, -146, 2.5, 136, darker(juice, 0.25), 0.55)).join(""),
  over: solid(box(44, -180, -150, 3), STEEL, 44) + print(-160, [20], STEEL.shade, 3) + line("M-44 -174H44", ribbon.base, 7) + place(bow(0, 28, ribbon, 52), 22, -173),
  shine: false,
}));

/** Coach: soft square glass, a turnlock cap and a leather hangtag on a chain. */
const hangtag = (juice: string, tag: string) => drawn(() => ({
  body: box(68, -166, 0, 11), half: 68, top: -166, inner: box(56, -154, -22, 7), glass: lighter(juice, 0.7), opacity: 0.94, liquid: juice, fill: -138,
  behind: solid(box(22, -184, -162, 1), STEEL, 22) + solid(box(38, -214, -180, 5, 2), STEEL, 38) + solid(box(9, -226, -210, 1), STEEL, 9) + solid(box(24, -242, -222, 8), STEEL, 24),
  front: rect(44, -138, 12, 116, darker(juice, 0.25), 0.4) + print(-70, [36, 20], "#6b5548", 6, 6),
  over: line("M-22 -174Q-46 -168 -38 -140", STEEL.shade, 3) + place(shape(box(13, 0, 40, 6), darker(tag, 0.3)) + shape(polygon([[-13, 0, 6], [10, 0, 6], [10, 38, 6], [-13, 38, 6]]), tag) + shape(circle(-1, 7, 3), "#ffffff") + rect(-7, 20, 12, 3, lighter(tag, 0.6)), -38, -142, 8),
}));

/** Dior Eau Sauvage: slanting flutes and a thimble cap. */
const slantedFlutes = (juice: string, cap: Material) => drawn(() => ({
  body: box(64, -178, 0, 10, 8), half: 64, top: -178, inner: box(54, -167, -18, 6), glass: lighter(juice, 0.6), opacity: 0.94, liquid: juice, fill: -154,
  behind: solid(box(20, -194, -174, 1), STEEL, 20) + solid(box(31, -246, -190, 8, 2), cap, 31) + ribs(31, -236, -200, 11, cap.shade, 0.6) + rect(-31, -196, 62, 3, cap.lit),
  front: clipped("M-54 -167H54V-94L-54 -52Z", Array.from({ length: 13 }, (_, i) => line(`M${-110 + i * 18} -30L${-40 + i * 18} -180`, i % 2 ? darker(juice, 0.2) : "#ffffff", 3.5, 0.7)).join("")) + line("M-54 -52L54 -94", "#ffffff", 2.5) + print(-50, [34, 18], INK, 5, 6),
}));

// Bottles that already exist and lend their shape to a flanker.
const giulia = designerB["giorgio-armani-acqua-di-gio-edt"], chance = designerA["chanel-chance-eau-tendre-edt"], bleu = designerA["chanel-bleu-de-chanel-edp"];
const allureSport = designerA["chanel-allure-homme-sport-edt"], no5 = sample["chanel-no-5-edp"], shoe = designerC["carolina-herrera-good-girl-edp"];
const homme = designerA["dior-dior-homme-intense-edp"], apple = designerA["dior-hypnotic-poison-edt"], missDior = designerA["dior-miss-dior-edp"];

const seaGlass = (glass: string, frost: string, cap: string, ink: string, note?: string) =>
  flanker(giulia, { "#d3e5e3": glass, "#c4e2da": glass, "#eef6f3": frost, "#9fc4c0": darker(glass, 0.2), "#5d7075": ink, "#7d848c": lighter(cap, 0.2), ...swap(paint("#b3b9bf"), paint(cap)) }, note);
const round = (juice: string) => flanker(chance, { "#f79bb0": juice, "#e0708c": darker(juice, 0.22) });
const stiletto = (lacquer: string, heel = GOLD, note?: string) =>
  flanker(shoe, { "#1d2359": lacquer, "#0b0e2c": darker(lacquer, 0.38), "#7d8ae0": lighter(lacquer, 0.65), "#5565c4": lighter(lacquer, 0.38), ...swap(GOLD, heel) }, note);
const no5Like = (juice: string, cap: Material, metal: Material) => flanker(no5, { "#e8b04a": juice, ...swap(BLACK, cap), ...swap(GOLD, metal) });
const strawHomme = (juice: string, ink = INK, straw: Dye = {}) => flanker(homme, { "#b5653f": juice, "#d38a5e": lighter(juice, 0.3), "#7c3b2a": darker(juice, 0.3), [PAPER]: ink, ...straw });
const poison = (glass: string, stopper: Material, collar: Material, ink: string) =>
  flanker(apple, { "#c3132b": glass, "#7d0a20": darker(glass, 0.45), "#e8425a": lighter(glass, 0.35), "#f2c56b": ink, "#5d5566": stopper.shade, "#211a26": stopper.base, "#0f0a13": stopper.shade, ...swap(GOLD, collar) }, "The apple shape and color are right. The stopper and collar are from memory.");
const silverBow = (juice: string) => drawn(() => ({ ...dyed(missDior.draw(), { "#f7a9b8": juice, "#e27f98": darker(juice, 0.2), "#ffe9ee": lighter(juice, 0.7) }), over: bow(-160, 48, STEEL, 50) }));

const LIPSTICK = paint("#d01f30");

export const iconsA: Drawings = {
  // Ariana Grande
  "ariana-grande-ari-edp": gem("#f5b9c6", "#f7d9df", "The cut gem and pom-pom are right. The pom-pom's color is from memory."),
  "ariana-grande-sweet-like-candy-edp": gem("#e98fb0", "#2a2230", "The cut gem and pom-pom are right. The pom-pom's color is from memory."),
  "ariana-grande-moonlight-edp": gem("#a08fd0", "#2a2230", "The cut gem and pom-pom are right. The pom-pom's color is from memory."),
  "ariana-grande-cloud-edp": cloud("#a9d3f0", { base: "#f7f8fc", lit: "#ffffff", shade: "#c3cede" }, "The sky blue glass in a white cloud is right. The cap is from memory."),
  "ariana-grande-cloud-pink-edp": cloud("#f3a3bf", { base: "#fbd9e4", lit: "#ffffff", shade: "#e2a4b8" }, "Drawn as a pink version of Cloud. The exact pinks and the cap are from memory."),
  // A pink heart with a crack running through it.
  "ariana-grande-thank-u-next-edp": drawn(() => ({
    body: heart(90, -176, 0), half: 90, top: -170, glass: "#f4a9bd", opacity: 0.97,
    behind: solid(box(16, -186, -130, 1), STEEL, 16) + solid(box(25, -240, -184, 5, 2), STEEL, 25),
    front: shape("M40 -180C80 -130 50 -60 0 0H100V-190Z", "#cf6f8e", 0.55) + shape(oval(-46, -118, 22, 26), "#ffffff", 0.35)
      + line("M4 -150L-14 -116L14 -92L-10 -60L8 -36L0 4", "#8f3553", 6) + line("M1 -150L-17 -116L11 -92L-13 -60L5 -36L-3 4", "#ffe6ee", 3),
    shine: "M-74 -128V-104",
  }), "Drawn from memory of a cracked pink heart. The cap is a guess."),

  // Billie Eilish
  "billie-eilish-eilish-edp": bust(paint("#b98046")),
  "billie-eilish-eilish-no-2-edp": bust(paint("#4b515c"), "The bust is right. The slate gray was only confirmed by a resale listing."),
  "billie-eilish-eilish-no-3-edp": bust(paint("#97222f"), "The bust is right. The red is from memory."),

  // Giorgio Armani
  "giorgio-armani-acqua-di-gio-edp": seaGlass("#cfe0d8", "#e8f2ec", "#5b6467", "#4b5c5c", "The bottle is right. The gray cap is from memory."),
  "giorgio-armani-acqua-di-gio-profondo-edp": seaGlass("#1f5fa0", "#2f74b8", "#17325c", "#e6eef6"),
  "giorgio-armani-acqua-di-gio-profumo-parfum": seaGlass("#26282c", "#3a3d43", "#1b1c20", "#d5d8dc"),
  "giorgio-armani-si-passione-edp": flanker(designerB["giorgio-armani-si-edp"], { "#fbeeea": "#ee4a4c", "#f3bfae": "#c4161c", "#e8a896": "#8e0c14", [INK]: "#ffffff" }),
  // Clear glass under a lapis stone set in gold.
  "giorgio-armani-my-way-edp": drawn(() => ({
    body: box(70, -156, 0, 9), half: 70, top: -156, inner: box(58, -145, -22, 5), glass: "#fdeeec", opacity: 0.94, liquid: "#f3bdb8", fill: -134,
    behind: solid(box(20, -174, -152, 1), GOLD, 20) + solid("M-40 -178V-196A40 40 0 0 1 40 -196V-178Z", paint("#2b4a9b"), 40) + shape("M-8 -230Q14 -222 10 -200Q24 -190 34 -194L30 -182H4Q-6 -206 -8 -230Z", "#6f8ad8", 0.5) + solid(box(43, -184, -172, 3), GOLD, 43),
    front: rect(46, -134, 12, 112, "#d9918c", 0.45) + print(-90, [36, 22], "#7a4a48", 6, 6) + rect(-58, -14, 116, 3, "#ffffff", 0.8),
  })),
  // A tall cut diamond.
  "giorgio-armani-emporio-armani-diamonds-edp": drawn(() => ({
    body: mirrored([[38, -196, 2], [58, -168, 2], [54, -30, 2], [36, 0, 2]]), half: 58, top: -196, glass: "#f3cdd3",
    behind: solid(box(18, -208, -192, 1), STEEL, 18) + solid(box(29, -254, -204, 3, 2), STEEL, 29),
    front: Array.from({ length: 4 }, (_, i) => {
      const y = -172 + i * 38;
      return pair([[0, y], [30, y + 19], [0, y + 38]], "#ffffff", "#dc9aa6", 0.75) + pair([[60, y], [60, y + 38], [30, y + 19]], "#fbe4e8", "#b9707f", 0.85) + pair([[0, y], [60, y], [30, y + 19]], "#f7d9de", "#e5aeb8", 0.8);
    }).join("") + pair([[0, -200], [40, -200], [62, -168], [0, -172]], "#ffffff", "#e0a3af", 0.8),
    shine: false,
  })),
  "giorgio-armani-emporio-armani-because-its-you-edp": linkedRings("#f0a3b0", STEEL),
  "giorgio-armani-emporio-armani-stronger-with-you-edt": linkedRings("#c08a50", paint("#4a342a")),
  "giorgio-armani-emporio-armani-stronger-with-you-intensely-edp": linkedRings("#8f4a22", paint("#33211b")),
  "giorgio-armani-emporio-armani-stronger-with-you-absolutely-parfum": linkedRings("#6b2b1c", BLACK),
  "giorgio-armani-armani-prive-bois-dencens-edp": pebbleColumn("#33241f"),
  "giorgio-armani-armani-prive-rose-darabie-edp": pebbleColumn("#5c1a22"),

  // Azzaro
  "azzaro-wanted-edt": barrel("#e6d3a0", GOLD, "#6b4310"),
  "azzaro-wanted-by-night-edp": barrel("#5a2a1e", paint("#b5773a")),
  "azzaro-the-most-wanted-edp": barrel("#8a1c1e", paint("#3a3038")),
  "azzaro-the-most-wanted-parfum": barrel("#1c1719", GOLD),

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
  "britney-spears-fantasy-edp": jewelled("#d6317f", "#9fd86a", GOLD),
  "britney-spears-midnight-fantasy-edp": jewelled("#23358c", "#8fc6f2", paint("#3f58bd")),
  "britney-spears-hidden-fantasy-edp": jewelled("#b3152a", "#f59ab8", GOLD, "The cherry red ball with pink crystals is right. The gold stopper is from memory."),
  "britney-spears-circus-fantasy-edp": jewelled("#58aee0", "#d8263c", GOLD, "The blue ball with red crystals is right. The gold stopper is from memory."),
  // Blue glass with an old-fashioned squeeze bulb.
  "britney-spears-curious-edp": drawn(() => ({
    body: mirrored([[24, -158, 6], [70, -132, 30], [66, -20, 26], [44, 0, 6]]), half: 70, top: -158, glass: "#4fa8d8", opacity: 0.97,
    behind: solid(box(18, -186, -152, 2), STEEL, 18) + solid(mirrored([[14, -218, 12], [20, -184, 4]]), STEEL, 18) + line("M14 -190Q46 -204 62 -186", "#d76a9a", 7) + shape(circle(74, -166, 24), "#d76a9a") + shape(circle(68, -172, 13), "#f2a6c4") + line("M74 -142V-120M68 -142L64 -122M80 -142L84 -122", "#d76a9a", 3.5),
    front: [-40, -14, 14, 40].map((x) => line(`M${x * 0.5} -160Q${x * 1.6} -80 ${x * 0.8} 0`, x < 0 ? "#a5dbf5" : "#256f9f", 4, 0.8)).join("") + shape("M36 -150Q64 -80 30 0H80V-150Z", "#256f9f", 0.4),
    over: line("M-16 -164Q-30 -150 -28 -132", STEEL.shade, 2) + place(shape(heart(12, -24, 0), "#d76a9a"), -28, -110),
  }), "The blue glass and squeeze bulb are from memory, as are the bulb's color and the charm."),

  // Burberry
  "burberry-brit-for-her-edp": checked("#ecd0a0", ["#fff6e2", "#4a3a34", "#c0392f"]),
  "burberry-brit-for-him-edt": checked("#c3c8cd", ["#f3f5f7", "#4c5058", "#7d828c"]),
  "burberry-brit-sheer-edt": checked("#f5bfca", ["#fff1f4", "#c77f92", "#e05f7f"]),
  "burberry-london-for-men-edt": clothed("#c4a27a", "", paint("#4a3226")),
  "burberry-london-for-women-edp": clothed("#dcc39c", check("#fff6e2", "#4a3a34", "#c0392f"), IVORY),
  "burberry-my-burberry-edp": trench("#efc06c", paint("#cfae80"), paint("#6b4326"), true),
  "burberry-my-burberry-black-parfum": trench("#c27a30", BLACK, BLACK, true),
  "burberry-mr-burberry-edt": trench("#e6cf8c", BLACK, paint("#3a2a20"), false),

  // Bvlgari
  "bvlgari-aqva-pour-homme-edt": seaGlobe("#1f6b7a"),
  "bvlgari-aqva-pour-homme-marine-edt": seaGlobe("#5fb0cc"),
  // A steel-hubbed disc in a black rubber tire.
  "bvlgari-black-edt": drawn(() => ({
    body: "M-32 0A88 88 0 1 1 32 0Z", half: 88, top: -170, glass: "#29262c",
    behind: solid(box(26, -206, -160, 3, 1), STEEL, 26) + rect(-26, -184, 52, 3, STEEL.shade),
    front: line(circle(0, -82, 78), "#55505a", 3) + Array.from({ length: 28 }, (_, i) => place(rect(-2, -88, 4, 9, "#6b6671"), 0, -82, i * 12.9)).join("") + shape(circle(0, -82, 58), STEEL.shade) + shape(circle(-1, -83, 55), STEEL.base) + shape("M12 -136A55 55 0 0 1 12 -30Q44 -82 12 -136Z", STEEL.shade, 0.6) + shape(circle(0, -82, 40), "#29262c") + print(-90, [24, 14], "#e6e8ef", 6, 6),
    shine: false,
  })),
  "bvlgari-omnia-crystalline-edt": omnia("#dcebf2"),
  "bvlgari-omnia-amethyste-edt": omnia("#b79ade"),
  "bvlgari-omnia-coral-edt": omnia("#f07f6c"),
  "bvlgari-jasmin-noir-edp": drawn(() => ({
    body: "M-34 0A80 80 0 1 1 34 0Z", half: 80, top: -152, glass: "#201b24",
    behind: solid(box(24, -172, -146, 1), GOLD, 24) + solid(box(32, -226, -168, 12, 3), BLACK, 32) + solid(box(35, -180, -166, 4), GOLD, 35),
    front: shape("M30 -150C74 -100 60 -30 18 0H90V-150Z", "#0b080d") + shape(oval(-34, -98, 22, 28), "#4a4351", 0.6) + print(-74, [32, 18], "#dba53a", 5, 6),
    shine: "M-58 -92V-66",
  }), "The round black glass with gold is right. The cap is from memory."),

  // Cacharel
  // White opaline milk glass with a painted lily label.
  "cacharel-anais-anais-edt": drawn(() => ({
    body: box(54, -176, 0, 10, 7), half: 54, top: -176, glass: "#f6f2ea",
    behind: solid(box(44, -190, -172, 2), STEEL, 44) + solid(box(46, -240, -186, 5, 2), IVORY, 46),
    front: rect(34, -176, 20, 176, "#d5cbc0", 0.6) + rect(-36, -132, 72, 86, "#f6d3d6") + line("M-36 -132H36V-46H-36Z", "#c98a94", 2) + line("M-18 -60Q-8 -84 -6 -104M8 -58Q6 -76 16 -92", "#6f9a68", 3)
      + [[-8, -108, 0], [17, -96, 25], [-20, -88, -30]].map(([x, y, turn]) => place([-50, 0, 50].map((a) => place(shape(oval(0, -10, 5, 12), a ? "#ffffff" : "#e8879c"), 0, 0, a)).join(""), x, y, turn)).join("") + print(-60, [22], "#8a4a58", 4),
    shine: "M-45 -160V-110",
  })),
  // An octagonal blue flask with a wine-red spire.
  "cacharel-loulou-edp": drawn(() => ({
    body: mirrored([[34, -158, 3], [80, -116, 4], [80, -44, 4], [44, 0, 4]]), half: 80, top: -158, glass: "#4a9fbd",
    behind: solid(box(16, -174, -154, 1), paint("#8a1c2c"), 16) + solid("M0 -260L16 -190Q26 -180 22 -170H-22Q-26 -180 -16 -190Z", paint("#8a1c2c"), 20),
    front: pair([[34, -158], [80, -116], [62, -106], [26, -140]], "#9bd6ea", "#2f7590") + pair([[80, -116], [80, -44], [62, -52], [62, -106]], "#7cc3dc", "#235d75") + pair([[80, -44], [44, 0], [34, -18], [62, -52]], "#5fb0cc", "#1b4a5e") + line(mirrored([[26, -140, 3], [62, -106, 3], [62, -52, 3], [34, -18, 3]]), "#8a1c2c", 3) + print(-86, [34, 18], "#ffffff", 5, 6),
    shine: false,
  })),
  // A clear globe with a pearl hanging inside.
  "cacharel-noa-edt": drawn(() => ({
    body: "M-32 0A88 88 0 1 1 32 0Z", half: 88, top: -168, inner: "M-30 -12A77 77 0 1 1 30 -12Z", glass: "#eef2f2", opacity: 0.94, liquid: "#f3eccb", fill: -112,
    behind: solid(box(20, -186, -160, 1), STEEL, 20) + solid(box(31, -212, -180, 7, 2), STEEL, 31),
    front: shape(circle(16, -66, 25), "#b9b3c4", 0.8) + shape(circle(14, -68, 23), "#fbf7f4") + shape(circle(6, -76, 7), "#ffffff") + line("M26 -54A19 19 0 0 1 8 -50", "#cfc4d0", 4) + print(-116, [24], "#7d7a88", 5),
    shine: "M-62 -100V-70",
  })),
  "cacharel-yes-i-am-edp": drawn(() => ({
    body: box(42, -158, 0, 4), half: 42, top: -158, glass: LIPSTICK.base,
    behind: solid(polygon([[-30, -226, 12], [30, -258, 12], [30, -176, 1], [-30, -176, 1]]), LIPSTICK, 30) + shape(polygon([[-26, -222, 8], [26, -250, 8], [22, -238, 6], [-22, -214, 6]]), LIPSTICK.lit, 0.8) + solid(box(37, -184, -154, 2), GOLD, 37),
    front: rect(18, -158, 24, 158, LIPSTICK.shade, 0.7) + rect(-42, -158, 84, 9, GOLD.base) + rect(-42, -149, 84, 2, GOLD.shade) + studRow(-134) + studRow(-20) + print(-84, [24, 14], "#ffffff", 6, 6),
    shine: "M-30 -118V-60",
  }), "The red lipstick shape is right. The studs and the slanted tip are from memory."),

  // Calvin Klein
  "calvin-klein-ck-be-edt": flanker(designerC["calvin-klein-ck-one-edt"], { "#dfe6e2": "#2a272d", "#e9eddc": "#1d1a20", "#3c3a44": "#d5d8df", "#7d8086": "#a4a8b2" }),
  "calvin-klein-obsession-edp": pebble(76, -178, "#cf8434", paint("#5a2f1c")),
  "calvin-klein-obsession-for-men-edt": pebble(66, -194, "#a8602a", paint("#3a2016")),
  // Purple glass held in a sweep of silver, like an orchid petal.
  "calvin-klein-euphoria-edp": drawn(() => ({
    body: "M-20 -222Q8 -230 30 -214C70 -170 74 -70 44 -8Q40 0 30 0H-30Q-40 0 -46 -10C-74 -80 -62 -170 -20 -222Z", half: 68, top: -224, glass: "#8a4a78",
    behind: solid(box(20, -254, -212, 6, 1), STEEL, 20),
    front: shape("M30 -220C84 -160 74 -40 34 0H90V-220Z", "#57284e", 0.7) + shape("M-20 -230C-90 -160 -76 -60 -40 0H4C-44 -60 -40 -150 30 -216Z", STEEL.base) + shape("M-6 -10C-44 -66 -38 -150 30 -216L20 -218C-54 -156 -56 -60 -14 0H4Z", STEEL.shade) + line("M-34 -196C-66 -140 -62 -70 -40 -20", "#ffffff", 5) + print(-92, [18], "#f3dcea", 5, 5, 22),
    shine: false,
  }), "The purple petal shape in silver is right. How the metal wraps around is from memory."),

  // Carolina Herrera
  "carolina-herrera-good-girl-blush-edp": stiletto("#f0a9b8"),
  "carolina-herrera-very-good-girl-edp": stiletto("#d01f2a"),
  "carolina-herrera-good-girl-supreme-edp": stiletto("#4a1238", GOLD, "The stiletto is right. The dark wine color is a guess."),
  "carolina-herrera-bad-boy-edt": bolt("#1f2f5a", GOLD, "The lightning bolt is right. The gold trim is from memory."),
  "carolina-herrera-bad-boy-cobalt-edp": bolt("#2456c8", BLACK, "The cobalt bolt with black lacquer is right. Where the black sits is from memory."),
  "carolina-herrera-212-edt": pill(36, STEEL, paint("#dfe6e6")),
  "carolina-herrera-212-sexy-edp": pill(36, STEEL, paint("#f2a3ba")),
  "carolina-herrera-212-vip-edp": pill(36, GOLD, GOLD, "#6b4310"),
  "carolina-herrera-212-men-edt": pill(43, STEEL, paint("#a9afbb"), "#3f4350"),
  "carolina-herrera-212-vip-men-edt": pill(43, paint("#9a9ea8"), paint("#868a95"), "#1d1226"),
  "carolina-herrera-212-vip-black-edp": pill(43, BLACK, BLACK, "#ffffff"),
  "carolina-herrera-ch-edt": leathered("#b01c28", GOLD, "The red leather wrap is right. The buckle and cap are from memory."),
  "carolina-herrera-ch-men-edt": leathered("#7d3524", STEEL, "The leather wrap is right. Its color, the buckle and cap are from memory."),

  // Cartier
  // Thick crystal closed like a lighter by a bar of steel.
  "cartier-baiser-vole-edp": drawn(() => ({
    body: box(56, -176, 0, 4), half: 56, top: -176, inner: box(43, -170, -26, 3), glass: "#fbf2ef", opacity: 0.94, liquid: "#f6d6cd", fill: -152,
    behind: solid(box(56, -248, -178, 4, 1), STEEL, 56) + [-238, -230, -222, -214].map((y) => rect(-56, y, 112, 2, STEEL.shade, 0.7)).join("") + rect(-56, -184, 112, 6, STEEL.shade),
    front: rect(30, -152, 13, 126, "#d9a598", 0.5) + rect(-56, -14, 112, 3, "#ffffff") + print(-94, [24], "#7d6a68", 5),
  })),
  // A panther's face cut into the inside of a square block.
  "cartier-la-panthere-edp": drawn(() => ({
    body: box(82, -176, 0, 8), half: 82, top: -176, glass: "#fdf3e2", opacity: 0.97,
    behind: solid(box(26, -194, -172, 1), GOLD, 26) + solid(box(42, -222, -190, 4, 2), GOLD, 42),
    front: rect(-82, -12, 164, 12, "#ffffff", 0.8)
      + facet([[-62, -158], [-34, -146], [34, -146], [62, -158], [66, -112], [54, -64], [26, -20], [-26, -20], [-54, -64], [-66, -112]], "#ecb565")
      + pair([[62, -158], [66, -112], [40, -116], [34, -146]], "#fbdca4", "#b9782f") + facet([[-34, -146], [34, -146], [14, -104], [-14, -104]], "#f7cf8e") + pair([[34, -146], [40, -116], [14, -104]], "#fff0cf", "#d9983f")
      + pair([[66, -112], [54, -64], [30, -78], [40, -116]], "#f3c47a", "#a5662a") + pair([[54, -64], [26, -20], [18, -48], [30, -78]], "#fbdca4", "#c4822f") + facet([[-14, -104], [14, -104], [20, -58], [-20, -58]], "#fff0cf")
      + pair([[42, -104], [16, -90], [34, -86]], "#4a2c14", "#4a2c14") + facet([[-14, -58], [14, -58], [0, -44]], "#4a2c14") + line("M0 -44V-34M-14 -28Q0 -38 14 -28", "#8a5424", 3),
    shine: "M-74 -150V-100",
  })),
  // A golden capsule floating under a glass dome.
  "cartier-lenvol-edp": drawn(() => ({
    body: "M-70 0V-150A70 70 0 0 1 70 -150V0Z", half: 70, top: -220, glass: "#e8f0f4", opacity: 0.85,
    behind: solid(box(16, -240, -214, 5, 1), STEEL, 16),
    front: shape(box(46, -190, -22, 42, 20), "#ffffff") + clipped(box(43, -187, -25, 40, 18), rect(-60, -200, 120, 200, "#fbf0d8") + rect(-60, -140, 120, 140, "#e6b256") + rect(-60, -140, 120, 4, "#fbe2a8") + rect(20, -200, 40, 200, "#b57d2a", 0.45)) + solid(box(18, -222, -184, 3), STEEL, 18) + rect(-70, -14, 140, 14, STEEL.base) + rect(-70, -14, 140, 3, "#ffffff") + print(-90, [22], "#6b4310", 5),
    shine: "M-58 -144V-66",
  }), "The capsule under a dome is right. The cap and base are from memory."),
  // A heavy round-shouldered flask with a grooved gold cap, a blue stone and a chain.
  "cartier-pasha-de-cartier-edt": drawn(() => ({
    body: mirrored([[30, -166, 6], [72, -146, 32], [72, 0, 20]]), half: 72, top: -166, inner: mirrored([[24, -154, 6], [60, -136, 26], [60, -20, 14]]), glass: "#f6f0da", opacity: 0.94, liquid: "#dcc678", fill: -124,
    behind: solid(box(30, -232, -164, 7, 2), GOLD, 30) + ribs(30, -224, -178, 9, GOLD.shade, 0.7) + shape("M-15 -232A15 15 0 0 1 15 -232Z", "#24459c") + line("M-8 -237A10 10 0 0 1 0 -243", "#a9c0ff", 3),
    front: rect(44, -124, 16, 104, "#a98f3c", 0.45) + print(-82, [32, 20], "#6b4310", 6, 6),
    over: [0, 1, 2, 3, 4].map((i) => line(circle(33 + i * 4.5, -196 + i * 9, 4), i % 2 ? GOLD.base : GOLD.shade, 2.5)).join(""),
  }), "The grooved cap with a stone and chain is right. The stone color and proportions are from memory."),
  "cartier-declaration-edt": arc("#e9dfae", STEEL),
  "cartier-declaration-dun-soir-edt": arc("#8a2032", paint("#6a6d78")),

  // Chanel
  "chanel-chance-edt": round("#f0d489"),
  "chanel-chance-eau-fraiche-edt": round("#cfe09a"),
  "chanel-chance-eau-vive-edt": round("#f8b287"),
  "chanel-chance-eau-splendide-edp": round("#c3a9e2"),
  "chanel-bleu-de-chanel-edt": flanker(bleu, { "#101a33": "#1a3158", "#2c4a86": "#3f66a8", "#1c305d": "#2a4880" }),
  "chanel-bleu-de-chanel-parfum": flanker(bleu, { "#101a33": "#0b1020", "#2c4a86": "#1f3157", "#1c305d": "#141f3b", "#dfe5f0": "#d3b67c", "#9aa6c0": "#d3b67c" }),
  "chanel-allure-homme-edition-blanche-edp": flanker(allureSport, { "#c5cad6": "#f3f2ec", "#9299ad": "#cfccc4", "#b0b6c6": "#e2dfd7", "#8a91a6": "#b9b5ab", "#d3202f": INK, ...swap(BLACK, IVORY) }),
  "chanel-allure-homme-sport-eau-extreme-edp": flanker(allureSport, { "#c5cad6": "#a9afbd", "#9299ad": "#757c90", "#b0b6c6": "#949bac", "#eef1f7": "#d5dae4", "#d3202f": INK }),
  "chanel-coco-mademoiselle-intense-edp": flanker(designerA["chanel-coco-mademoiselle-edp"], { "#f3a783": "#e09a58", "#d97f60": "#b06a34" }),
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
  "chloe-chloe-edp": pleated("#f1cdb8", paint("#e3c5a2")),
  "chloe-roses-de-chloe-edt": pleated("#f6b6be", paint("#f08fa2")),
  // A love lock: pleated glass, a metal hasp and a ribbon.
  "chloe-love-story-edp": drawn(() => ({
    body: box(66, -148, 0, 7), half: 66, top: -148, inner: box(55, -137, -18, 4), glass: "#fbeae0", opacity: 0.95, liquid: "#f4cdb8", fill: -126,
    behind: line("M-30 -160V-200A30 30 0 0 1 30 -200V-160", STEEL.shade, 17) + line("M-31 -160V-200A30 30 0 0 1 29 -200V-160", STEEL.base, 12) + line("M-34 -170V-200A33 33 0 0 1 -14 -229", "#ffffff", 3) + solid(box(48, -170, -146, 3), STEEL, 48),
    front: Array.from({ length: 8 }, (_, i) => rect(-48 + i * 14, -126, 3, 108, "#ffffff", 0.7) + rect(-44 + i * 14, -126, 2, 108, "#d99f86", 0.5)).join("") + rect(-66, -10, 132, 3, "#ffffff", 0.8),
    over: place(bow(0, 24, paint("#eebfae"), 46), -30, -168),
    shine: false,
  }), "The padlock idea, pleats and ribbon are right. The proportions are from memory."),
  // A saddle bag of glass with a suede cord.
  "chloe-nomade-edp": drawn(() => ({
    body: "M-76 -146Q-84 -146 -84 -136V-84A84 84 0 0 0 -26 0H26A84 84 0 0 0 84 -84V-136Q84 -146 76 -146Z", half: 84, top: -146, inner: "M-70 -134V-84A70 70 0 0 0 -22 -14H22A70 70 0 0 0 70 -84V-134Z", glass: "#fbe6d9", opacity: 0.95, liquid: "#efb894", fill: -112,
    behind: solid(box(24, -164, -142, 1), GOLD, 24) + solid(box(40, -198, -160, 6, 2), GOLD, 40),
    front: shape("M44 -134H70V-84A70 70 0 0 1 22 -14Q60 -60 44 -134Z", "#c9825c", 0.45) + print(-86, [32], "#7d4a34", 5),
    over: line("M-30 -154H30", "#a0705a", 8) + line("M8 -154Q30 -130 20 -92M12 -154Q46 -140 42 -104", "#a0705a", 4.5) + shape(box(9, -164, -145, 4), "#c08f76"),
  })),

  "coach-coach-new-york-edp": hangtag("#f0cbb6", "#d9a08c"),
  "coach-coach-floral-edp": hangtag("#f4b9c1", "#e88ba0"),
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
  "dior-sauvage-parfum": sauvage(true, ["#16203a", "#121a30", "#0e1527", "#0b101f", "#080c18", "#060912"]),
  "dior-sauvage-elixir-parfum": sauvage(true, ["#0d1a3a", "#0b1530", "#081026", "#060c1c", "#050914", "#04060e"]),
  "dior-dior-homme-edt": strawHomme("#eae2c4"),
  "dior-dior-homme-parfum": strawHomme("#a8602c", PAPER),
  "dior-dior-homme-cologne-edc": strawHomme("#f1f4ea", "#5d6470", { "#1b1520": "#e3e8ee", "#7a7082": "#ffffff", ...swap(BLACK, IVORY) }),
  "dior-fahrenheit-parfum": flanker(designerA["dior-fahrenheit-edt"], { "#7e1514": "#5a1012", "#a31f15": "#701512", "#c53317": "#861c13", "#dd4f1b": "#9c2715", "#ec7022": "#b23718", "#f4922d": "#c64a1c", "#f9b03c": "#d65f22", "#fbc850": "#e2762b" }),
  "dior-miss-dior-blooming-bouquet-edt": silverBow("#f8c3c8"),
  "dior-miss-dior-cherie-edp": silverBow("#f1bd93"),
  "dior-poison-edt": poison("#4f1c66", CRYSTAL, GOLD, "#e6c06a"),
  "dior-tendre-poison-edt": poison("#5cae74", CRYSTAL, GOLD, "#f6e6b0"),
  "dior-pure-poison-edp": poison("#eae7f3", CRYSTAL, STEEL, "#8a8a9a"),
  "dior-midnight-poison-edp": poison("#1f3a94", CRYSTAL, STEEL, "#dfe5f0"),
  "dior-poison-girl-edp": poison("#ef8199", CRYSTAL, ROSE_GOLD, "#ffffff"),
  "dior-eau-sauvage-edt": slantedFlutes("#ece08e", STEEL),
  "dior-eau-sauvage-parfum": slantedFlutes("#d9932f", paint("#5f636e")),

  // An army canteen with its cap on a strap.
  "hugo-boss-hugo-man-edt": drawn(() => ({
    body: mirrored([[24, -192, 3], [26, -178, 10], [70, -158, 40], [70, 0, 24]]), half: 70, top: -192, inner: mirrored([[17, -182, 3], [18, -168, 10], [58, -148, 34], [58, -16, 18]]), glass: "#e3ecdc", opacity: 0.94, liquid: "#cfe0b8", fill: -138,
    behind: solid(box(28, -238, -188, 5, 2), paint("#4d5c3a"), 28) + ribs(28, -230, -196, 9, "#2b3520", 0.6),
    front: shape("M44 -150Q64 -80 44 0H80V-160Z", "#8fa87a", 0.4) + print(-92, [32], "#33402a", 9) + print(-76, [18], "#33402a", 4),
    over: rect(-30, -188, 60, 8, "#33402a") + line("M27 -184Q50 -184 46 -206Q42 -226 26 -224", "#33402a", 5),
  }), "The canteen shape is right. The cap's green and its strap are from memory."),
};

/** A row of round studs. */
function studRow(y: number): string {
  return [-32, -19, -6, 7, 20, 33].map((x) => shape(circle(x, y, 3.5), GOLD.base) + shape(circle(x - 1, y - 1, 1.6), GOLD.lit)).join("");
}

/** The open threads of canvas. */
function weaveCloth(lit: string, shade: string): string {
  return line(Array.from({ length: 24 }, (_, i) => `M-80 ${-184 + i * 8}H80`).join(""), shade, 1.5, 0.45) + line(Array.from({ length: 20 }, (_, i) => `M${-76 + i * 8} -190V0`).join(""), lit, 1.5, 0.5);
}
