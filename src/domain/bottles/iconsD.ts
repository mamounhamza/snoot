import { designerA, privateBlend } from "./designerA";
import { curved, designerB, facet, grenade, pair } from "./designerB";
import { designerC, studs } from "./designerC";
import {
  BLACK, box, circle, clipped, CRYSTAL, type Drawing, type Drawings, GOLD, INK, line, type Material, mirrored, mix, oval, paint, PAPER, place,
  polygon, type Portrait, print, rect, ribs, ROSE_GOLD, shape, solid, STEEL,
} from "./kit";
import { sample } from "./sample";

const known = (draw: () => Portrait): Drawing => ({ sure: true, draw });
const guess = (note: string, draw: () => Portrait): Drawing => ({ sure: false, note, draw });

/* ---------- Recoloring a bottle that is already drawn ---------- */

const channels = (color: string) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
const light = (color: string) => channels(color).reduce((sum, value, i) => sum + value * [0.3, 0.59, 0.11][i], 0);
const isGrey = (color: string) => Math.max(...channels(color)) - Math.min(...channels(color)) < 22;
function hue(color: string): number {
  const [r, g, b] = channels(color);
  return (Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b) * 180) / Math.PI;
}
const sameFamily = (a: string, b: string) => {
  if (isGrey(a) || isGrey(b)) return isGrey(a) && isGrey(b);
  const apart = Math.abs(hue(a) - hue(b));
  return Math.min(apart, 360 - apart) < 40;
};

/** Repaints every shade of `from` as the matching shade of `to`. Other colors and the label ink stay. */
const dye = (drawing: string, from: string, to: string, every = false) => drawing.replace(/#[0-9a-f]{6}/g, (color) => {
  if (color === INK || !(every || sameFamily(color, from))) return color;
  const step = light(color) - light(from);
  return step > 0 ? mix(to, "#ffffff", step / (255 - light(from))) : mix(to, INK, -step / light(from));
});

/** The same bottle in another glass. The cap keeps its color unless one is given. */
function redo(original: Drawing, from: string, look: { glass: string; juice?: string; cap?: string }): Portrait {
  const p = original.draw();
  return {
    ...p, glass: look.glass, liquid: look.juice ?? p.liquid, front: dye(p.front ?? "", from, look.juice ?? look.glass),
    behind: look.cap ? dye(p.behind ?? "", from, look.cap) : p.behind,
  };
}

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

/** Kayali: a jewel cut like an emerald, a gold collar and a stone for a cap. */
const kayali = (color: string) => guess("The gem-cut bottle with a jeweled cap is documented; the color of the cap's stone and the exact facets are from memory.", () => {
  const { lit, shade } = paint(color);
  const soft = mix(color, "#ffffff", 0.3), deep = mix(color, shade, 0.4);
  return {
    body: mirrored([[48, -176, 2], [78, -146, 2], [78, -30, 2], [50, 0, 2]]), half: 78, top: -176, glass: color,
    behind: solid(box(24, -192, -172, 1), GOLD, 24) + solid(box(32, -198, -188, 2), GOLD, 32) + jewel(39, -254, -197, paint(color)),
    front: facet([[-48, -176], [48, -176], [32, -138], [-32, -138]], lit) + pair([[48, -176], [78, -146], [50, -118], [32, -138]], mix(color, "#ffffff", 0.7), deep)
      + pair([[78, -146], [78, -30], [50, -54], [50, -118]], soft, mix(color, shade, 0.65)) + pair([[78, -30], [50, 0], [32, -34], [50, -54]], deep, shade)
      + facet([[-50, 0], [50, 0], [32, -34], [-32, -34]], mix(color, shade, 0.55))
      + facet([[-50, -118], [-32, -138], [2, -138], [-50, -72]], "#ffffff", 0.35) + print(-94, [27, 15], light(color) < 130 ? "#ffe5a0" : INK, 6, 6),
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

/** Tom Ford's signature bottle: fluted glass, a stepped neck, a metal plate and a block cap. */
const fluted = (glass: string, cap: Material, plate: Material, note?: string): Drawing => ({
  sure: !note, note,
  draw: () => ({
    body: mirrored([[28, -184, 2], [32, -174, 3], [60, -166, 5], [60, 0, 5]]), half: 60, top: -184, glass,
    behind: solid(box(23, -196, -180, 1), plate, 23) + solid(box(35, -248, -194, 3, 2), cap, 35) + rect(-35, -200, 70, 2.5, cap.lit, 0.7),
    front: ribs(60, -162, -12, 11, mix(glass, INK, 0.45), 0.7) + place(ribs(60, -162, -12, 11, mix(glass, "#ffffff", 0.6), 0.75), 3, 0)
      + line("M-60 -163H60", mix(glass, "#ffffff", 0.5), 2) + rect(-60, -12, 120, 3, mix(glass, "#ffffff", 0.4))
      + rect(-33, -110, 70, 56, INK, 0.45) + rect(-35, -113, 70, 56, plate.base) + rect(-35, -113, 70, 3, plate.lit) + rect(-35, -60, 70, 3, plate.shade) + print(-99, [21], INK, 5) + print(-86, [24, 13], INK, 4, 5),
    shine: false,
  }),
});
const FLUTE_NOTE = "Plate and block cap are documented; the fluting on this edition is from memory.";

/** A black bottle and its black cap, both turned into another color. */
const redoAll = (original: Drawing, glass: string): Portrait => {
  const p = original.draw();
  return { ...p, glass, front: dye(p.front ?? "", p.glass, glass), behind: dye(p.behind ?? "", p.glass, glass) };
};
const orchid = (glass: string) => redoAll(designerA["tom-ford-black-orchid-edp"], glass);

/* ---------- Valentino ---------- */

const romaDonna = (glass: string) => guess("Studs and the color are documented; the label and cap are from memory.", () => redo(designerC["valentino-donna-born-in-roma-edp"], "#f3a9bd", { glass }));
const romaUomo = (glass: string, label: string) => guess("Studs and the color are documented; the label and cap are from memory.", () => ({
  ...designerC["valentino-uomo-born-in-roma-edt"].draw(), glass,
  front: [[-192, -122, 3], [-84, 0, 4]].map(([top, foot, rows]) => studs(60, top, foot, 5, rows, mix(glass, "#ffffff", 0.55), mix(glass, INK, 0.6))).join("")
    + rect(-60, -122, 120, 38, mix(label, INK, 0.5)) + rect(-60, -120, 120, 33, label) + print(-112, [40, 22], light(label) < 120 ? PAPER : INK, 8, 6),
}));

/** Valentino Donna and Uomo: glass pressed all over with diamonds. */
const pressed = (half: number, top: number, glass: string, cap: Material, ring: Material) => known(() => ({
  body: box(half, top, 0, 9), half, top, glass,
  behind: solid(box(20, top - 14, top + 4, 1), ring, 20) + solid(box(32, top - 62, top - 12, 4, 2), cap, 32) + rect(-32, top - 16, 64, 4, ring.base),
  front: diamonds(half, top, 6, glass) + rect(-half, -9, 2 * half, 9, mix(glass, INK, 0.3), 0.6),
  shine: false,
}));

/* ---------- Versace ---------- */

const eros = (glass: string, juice: string, cap: string) => known(() => redo(sample["versace-eros-edt"], "#35c4c6", { glass, juice, cap }));

const bright = (glass: string, juice: string, stopper?: string) => known(() => {
  const p = redo(designerB["versace-bright-crystal-edt"], "#f5a3bd", { glass, juice });
  return stopper ? { ...p, behind: dye(p.behind ?? "", "#c3d0e4", stopper, true) } : p;
});

/** The women's Dylans: a small amphora in frosted color, with a gold seal and gold collar. */
const amphora = (glass: string, cap: string, metal: Material) => guess("The amphora, its color and the metal seal are documented; the cap is from memory.", () => ({
  body: curved([[26, -186], [32, -176], [66, -156], [77, -124], [70, -78], [54, -30], [47, 0]]), half: 77, top: -186, glass,
  behind: solid(box(24, -198, -180, 2), metal, 24) + solid(box(32, -252, -196, 5, 2), paint(cap), 32) + rect(-32, -216, 64, 15, metal.base) + meander(32, -213, metal.shade),
  front: clipped(circle(90, -90, 74), rect(0, -190, 104, 190, INK, 0.16)) + shape("M-80 -124C-72 -80 -58 -34 -52 0H-36C-44 -40 -58 -84 -62 -150Z", "#ffffff", 0.28)
    + seal(-108, 33, metal) + print(-58, [30, 18], metal.lit, 5, 5) + rect(-60, -13, 120, 3, metal.base),
  shine: false,
}));

/** The men's column of glass: a Greek key around the collar and a small metal seal. */
const column = (glass: string, juice: string | undefined, cap: Material, metal: Material) => guess("Color and metal seal are documented; the collar and proportions are from memory.", (): Portrait => ({
  body: mirrored([[30, -188, 3], [56, -176, 8], [58, 0, 7]]), half: 58, top: -188, glass, opacity: juice ? 0.9 : 1,
  inner: juice ? mirrored([[26, -178, 3], [46, -168, 6], [48, -20, 5]]) : undefined, liquid: juice, fill: -154,
  behind: solid(box(28, -204, -184, 1), metal, 28) + meander(28, -199, metal.shade) + solid(box(32, -252, -203, 4, 2), cap, 32) + rect(-32, -210, 64, 2.5, cap.lit, 0.8),
  front: seal(-112, 24, metal) + print(-70, [32, 20], juice ? INK : metal.base, 5, 5) + rect(-46, -12, 92, 3, "#ffffff", 0.5),
}));

/* ---------- Viktor&Rolf ---------- */

const flowerbomb = (glass: string) => guess("The cut-glass grenade and its color are documented; the seal, cord and cap are from memory.", () => redo(designerB["viktor-and-rolf-flowerbomb-edp"], "#f7a8bf", { glass }));

/* ---------- Yves Saint Laurent ---------- */

/** Libre with a darker juice. Only the juice changes: its glass and gold share one hue, so nothing is dyed. */
const libre = (juice: string) => known(() => {
  const p = designerA["yves-saint-laurent-libre-edp"].draw();
  return { ...p, liquid: juice, front: p.front?.replace("#d27f43", mix(juice, INK, 0.25)) };
});

const opiumBlack = (glass: string, disc: string) => {
  const p = redo(designerA["yves-saint-laurent-black-opium-edp"], "#1d1722", { glass });
  return { ...p, front: dye(p.front ?? "", "#f0a493", disc) };
};

/** L'Homme: clear glass cut to a hexagon, under a cap like a hexagonal steel nut. */
const hexagon = (glass: string, juice: string, cap: Material): Portrait => ({
  body: mirrored([[46, -176, 5], [57, -160, 4], [53, 0, 4]]), half: 57, top: -176, glass, opacity: 0.88,
  inner: mirrored([[40, -166, 4], [48, -154, 3], [45, -20, 3]]), liquid: juice, fill: -146,
  behind: solid(box(19, -190, -170, 1), STEEL, 19) + shape(box(37, -248, -188, 4), cap.base) + facet([[-37, -248], [-18, -248], [-18, -188], [-37, -188]], cap.lit) + facet([[18, -248], [37, -248], [37, -188], [18, -188]], cap.shade)
    + rect(-37, -194, 74, 2.5, cap.shade),
  front: facet([[-57, -164], [-30, -164], [-28, 0], [-53, 0]], "#ffffff", 0.35) + facet([[30, -164], [57, -164], [53, 0], [28, 0]], INK, 0.12) + line("M-57 -161H57", mix(glass, INK, 0.3), 2) + print(-100, [22, 18, 11], INK, 5, 6),
});

const LA_NUIT_NOTE = "The hexagonal bottle and cap are documented; how the glass fades is from memory.";

/** Kouros: a white (or black) slab with a wide steel shoulder and cap. */
const kouros = (slab: string, letters: string): Portrait => ({
  body: mirrored([[56, -186, 8], [60, 0, 8]]), half: 60, top: -186, glass: slab,
  behind: solid(box(46, -204, -180, 2), STEEL, 46) + solid(box(39, -240, -202, 4, 2), STEEL, 39) + rect(-39, -208, 78, 2.5, STEEL.shade),
  front: rect(-60, -186, 120, 13, STEEL.base) + rect(-60, -175, 120, 3, STEEL.shade) + rect(-60, -186, 34, 10, "#ffffff") + print(-112, [34, 17], letters, 8, 9) + rect(-60, -9, 120, 3, STEEL.base),
  shine: "M-47 -156V-84",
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

const myslf = (metal: Material): Portrait => ({
  body: box(54, -194, 0, 3), half: 54, top: -194, glass: "#1a171e",
  behind: solid(box(20, -206, -190, 1), metal, 20) + solid(box(33, -254, -204, 2), BLACK, 33) + rect(-33, -207, 66, 3, metal.base),
  front: facet([[-54, -194], [-42, -182], [-42, -12], [-54, 0]], "#5d5566") + facet([[54, -194], [42, -182], [42, -12], [54, 0]], "#09060c") + facet([[-54, -194], [54, -194], [42, -182], [-42, -182]], "#77707f")
    + facet([[-42, -104], [18, -182], [42, -182], [-42, -72]], "#ffffff", 0.12) + print(-76, [28, 17], metal.base, 6, 6),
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

  "tom-ford-cafe-rose-edp": blend(BROWN_GLASS),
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
  // Matte black with a plate wrapped in black leather.
  "tom-ford-ombre-leather-edp": privateBlend({ glass: "#231f24", plate: paint("#4a4246"), ink: "#e9dfd2" }),
  "tom-ford-ombre-leather-parfum": privateBlend({ glass: "#141015", plate: paint("#3a2a26"), ink: "#e0b45c" }),
  "tom-ford-black-orchid-parfum": known(() => orchid("#c1923a")),
  "tom-ford-velvet-orchid-edp": known(() => orchid("#54297a")),
  "tom-ford-white-patchouli-edp": known(() => orchid("#e2dad0")),
  "tom-ford-grey-vetiver-edp": fluted("#d5dbdf", STEEL, STEEL),
  "tom-ford-noir-extreme-edp": fluted("#4e2f1e", GOLD, GOLD, FLUTE_NOTE),
  "tom-ford-noir-edp": fluted("#262024", BLACK, STEEL, FLUTE_NOTE),
  "tom-ford-noir-pour-femme-edp": fluted("#5a3026", BLACK, GOLD, FLUTE_NOTE),
  "tom-ford-tom-ford-for-men-edt": fluted("#e3bd80", paint("#5a3420"), GOLD, FLUTE_NOTE),

  "valentino-donna-born-in-roma-coral-fantasy-edp": romaDonna("#f6846a"),
  "valentino-donna-born-in-roma-intense-edp": romaDonna("#cf3a64"),
  "valentino-donna-born-in-roma-yellow-dream-edp": romaDonna("#f2cb48"),
  "valentino-uomo-born-in-roma-coral-fantasy-edt": romaUomo("#ec6a54", "#211a26"),
  "valentino-uomo-born-in-roma-yellow-dream-edt": romaUomo("#ecc237", "#211a26"),
  "valentino-uomo-born-in-roma-intense-edp": romaUomo("#2c272f", "#7d1f2e"),
  "valentino-donna-edp": pressed(72, -160, "#f0c4b8", GOLD, paint("#d9a08e")),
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

  "versace-eros-edp": eros("#1d8c93", "#0f6f79", "#2b2630"),
  "versace-eros-parfum": eros("#15606c", "#0d4854", "#15505c"),
  "versace-eros-flame-edp": eros("#d8303a", "#b5121f", "#c21f2b"),
  "versace-eros-energy-edp": eros("#f2dc3c", "#dcbd1c", "#e6cb2a"),
  "versace-eros-pour-femme-edp": eros("#f3dcae", "#e2b76c", "#d9a944"),
  "versace-bright-crystal-absolu-edp": bright("#ffd3e2", "#ea3f7e"),
  "versace-crystal-noir-edt": bright("#8a6a9c", "#3b1f4e", "#5b4470"),
  "versace-yellow-diamond-edt": bright("#fffbe0", "#f0d955", "#eee2a0"),
  "versace-dylan-blue-pour-femme-edp": amphora("#1d3a9c", "#17307f", GOLD),
  "versace-dylan-turquoise-edt": amphora("#45c1c4", "#35aeb4", paint("#e6cf96")),
  "versace-dylan-purple-edp": amphora("#a47bd0", "#9468c4", ROSE_GOLD),
  "versace-pour-homme-edt": column("#cfe4f0", "#a5cde2", STEEL, STEEL),
  "versace-pour-homme-oud-noir-edp": column("#1c181f", undefined, GOLD, GOLD),
  "versace-man-eau-fraiche-edt": column("#d3edf5", "#9ad3e6", paint("#8fcbe0"), STEEL),
  "versace-versense-edt": column("#e6f2cf", "#bcd97c", paint("#b4d47e"), STEEL),
  // A little soda bottle in blue glass.
  "versace-blue-jeans-edt": known(() => ({
    body: curved([[17, -222], [18, -204], [28, -176], [44, -144], [47, -112], [39, -78], [42, -40], [46, -10], [43, 0]]), half: 47, top: -222, glass: "#2f6fc4",
    behind: solid(box(16, -230, -216, 1), STEEL, 16) + solid(box(21, -260, -226, 4, 2), paint("#2a61b4"), 21) + ribs(21, -256, -230, 7, "#173c7a", 0.6),
    front: ribs(47, -72, -14, 7, "#8fbbee", 0.6) + ribs(40, -190, -146, 7, "#8fbbee", 0.45) + shape("M-50 -136H50V-84H-50Z", "#255cab") + rect(-50, -138, 100, 3, "#a9cdf5") + rect(-50, -84, 100, 3, "#a9cdf5") + seal(-111, 20, GOLD),
    shine: false,
  })),

  "viktor-and-rolf-flowerbomb-nectar-edp": flowerbomb("#e88a6c"),
  "viktor-and-rolf-flowerbomb-ruby-orchid-edp": flowerbomb("#cf2f50"),
  "viktor-and-rolf-spicebomb-infrared-edt": known(() => grenade("#c8222e", "#7a0f1c", "#e2473f", BLACK, "#f4c4bc", STEEL.base)),
  "viktor-and-rolf-spicebomb-night-vision-edt": known(() => grenade("#24513f", "#0f2a20", "#3b6e50", BLACK, "#cfe3d4", STEEL.base)),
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

  "yves-saint-laurent-libre-intense-edp": libre("#d98235"),
  "yves-saint-laurent-libre-le-parfum-parfum": libre("#c2501f"),
  "yves-saint-laurent-black-opium-over-red-edp": known(() => opiumBlack("#97122a", "#f08a86")),
  "yves-saint-laurent-black-opium-le-parfum-parfum": guess("The glitter bottle is certain; the darker copper of the disc is from memory.", () => opiumBlack("#1d1722", "#c98a5e")),
  "yves-saint-laurent-la-nuit-de-lhomme-bleu-electrique-edt": guess(LA_NUIT_NOTE, () => redo(designerA["yves-saint-laurent-la-nuit-de-lhomme-edt"], "#583164", { glass: "#1f49b4" })),
  "yves-saint-laurent-la-nuit-de-lhomme-le-parfum-edp": guess(LA_NUIT_NOTE, () => redo(designerA["yves-saint-laurent-la-nuit-de-lhomme-edt"], "#583164", { glass: "#3a3536" })),
  "yves-saint-laurent-lhomme-edt": known(() => hexagon("#edf1f2", "#e3dcb4", STEEL)),
  "yves-saint-laurent-lhomme-ultime-edp": guess("The hexagonal bottle is shared by the line; the smoky tint is from memory.", () => hexagon("#a5a7ac", "#b3a27e", paint("#5f626b"))),
  // Clear glass with the same steel notch as the blue one.
  "yves-saint-laurent-y-edt": known(() => ({
    body: box(58, -184, 0, 4), half: 58, top: -184, inner: box(48, -174, -18, 3), glass: "#e6eef3", opacity: 0.9, liquid: "#c5dbe8", fill: -170,
    behind: solid(box(18, -200, -180, 1), STEEL, 18) + solid(box(31, -250, -196, 3), BLACK, 31) + rect(-31, -201, 62, 4, STEEL.base),
    front: facet([[-46, -184], [0, -100], [46, -184]], STEEL.shade) + facet([[-34, -184], [0, -122], [34, -184]], STEEL.base) + facet([[0, -122], [34, -184], [12, -184]], "#8e95aa") + line("M-46 -184L0 -100L46 -184", "#ffffff", 4) + print(-58, [21, 12], INK, 5, 7),
    shine: "M-46 -140V-74",
  })),
  "yves-saint-laurent-y-le-parfum-parfum": guess("Black glass and the steel notch are certain; the direction of the fade is from memory.", () => redo(designerA["yves-saint-laurent-y-edp"], "#1c3f8a", { glass: "#2b2a31" })),
  "yves-saint-laurent-kouros-edt": known(() => kouros("#fbfaf7", "#4a5f95")),
  "yves-saint-laurent-body-kouros-edt": known(() => kouros("#221d26", STEEL.base)),
  "yves-saint-laurent-rive-gauche-edt": known(() => canister([[34, "#2147a8"], [16, STEEL.base], [24, "#17131c"], [82, "#2147a8"], [24, "#17131c"], [16, STEEL.base], [18, "#2147a8"]])),
  "yves-saint-laurent-rive-gauche-pour-homme-edt": known(() => canister([[34, "#4a4850"], [16, "#a8703a"], [24, "#17131c"], [82, "#4a4850"], [24, "#17131c"], [16, "#a8703a"], [18, "#4a4850"]])),
  "yves-saint-laurent-myslf-edp": known(() => myslf(STEEL)),
  "yves-saint-laurent-myslf-le-parfum-parfum": known(() => myslf(GOLD)),
  // Pink cut glass with a loose black bow tied at the neck.
  "yves-saint-laurent-mon-paris-edp": known(() => ({
    body: mirrored([[46, -168, 3], [66, -150, 3], [66, -14, 3], [54, 0, 3]]), half: 66, top: -168, glass: "#f4a9b5",
    behind: solid(box(20, -186, -164, 1), STEEL, 20) + solid(box(31, -238, -184, 3), BLACK, 31),
    front: diamonds(66, -168, 3, "#f4a9b5") + rect(-66, -14, 132, 14, "#c96b7e", 0.6) + print(-62, [30, 18], INK, 6, 6),
    over: rect(-27, -183, 54, 13, BLACK.base) + shape("M0 -176C-26 -204 -62 -196 -60 -172C-58 -152 -26 -158 0 -176Z", BLACK.base) + shape("M0 -176C26 -204 62 -196 60 -172C58 -152 26 -158 0 -176Z", BLACK.shade)
      + line("M-48 -178C-38 -186 -22 -184 -10 -177M48 -178C38 -186 22 -184 10 -177", BLACK.lit, 2.5) + shape("M-7 -174L-30 -92L-16 -98L-9 -86L5 -174Z", BLACK.base) + shape("M7 -174L26 -104L14 -108L8 -98L-4 -174Z", BLACK.shade) + shape(circle(0, -176, 8), BLACK.lit),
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
