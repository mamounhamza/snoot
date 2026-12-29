import { BLACK, box, circle, clipped, CRYSTAL, type Drawings, GOLD, INK, line, type Material, mirrored, mix, n, oval, paint, PAPER, place, polygon, type Portrait, print, rect, ribs, shape, solid, STEEL, WOOD } from "./kit";

type Point = readonly [x: number, y: number];

/** A flat facet with sharp corners. */
export const facet = (points: readonly Point[], fill: string, opacity = 1) =>
  shape(polygon(points.map(([x, y]) => [x, y, 0] as const)), fill, opacity);

/** The same facet on both sides of the bottle, lighter on the left and darker on the right. */
export const pair = (points: readonly Point[], left: string, right: string, opacity = 1) =>
  facet(points.map(([x, y]) => [-x, y] as const), left, opacity) + facet(points, right, opacity);

/** A stroke on both sides. `draw` gets the side as -1 or 1. */
export const sides = (draw: (side: 1 | -1) => string) => draw(-1) + draw(1);

/** A soft symmetric outline through the points of its right side, listed top to bottom. */
export function curved(right: readonly Point[]): string {
  const run = (points: readonly Point[]) => points.slice(1).map((to, i) => {
    const from = points[i], before = points[i - 1] ?? from, after = points[i + 2] ?? to;
    return `C${n(from[0] + (to[0] - before[0]) / 6)} ${n(from[1] + (to[1] - before[1]) / 6)} ${n(to[0] - (after[0] - from[0]) / 6)} ${n(to[1] - (after[1] - from[1]) / 6)} ${to[0]} ${to[1]}`;
  }).join("");
  const left = right.map(([x, y]) => [-x, y] as const).reverse();
  return `M${right[0][0]} ${right[0][1]}${run(right)}L${left[0][0]} ${left[0][1]}${run(left)}Z`;
}

/** The hand grenade shared by the two Spicebombs: a cut-glass egg, a metal belt, a fuse and a pin. */
export function grenade(glass: string, cuts: string, juice: string, belt: Material, mark: string, pin: string): Portrait {
  const body = curved([[30, -178], [52, -168], [68, -140], [74, -100], [71, -56], [58, -16], [46, 0]]);
  const rows = [-150, -118, -46, -20];
  return {
    body, half: 74, top: -178, glass, opacity: 0.96,
    inner: curved([[26, -168], [46, -158], [59, -134], [64, -100], [61, -58], [48, -22], [38, -14]]), liquid: juice, fill: -152,
    behind: solid(box(25, -194, -174, 2), BLACK, 25) + solid(polygon([[-20, -238, 4], [20, -238, 4], [24, -190, 2], [-24, -190, 2]]), BLACK, 22)
      + ribs(21, -214, -194, 6, BLACK.lit, 0.55)
      + shape(polygon([[-16, -252, 4], [34, -252, 7], [62, -206, 5], [60, -176, 3], [50, -176, 3], [51, -202, 5], [28, -238, 4], [-16, -238, 3]]), BLACK.base)
      + line("M-10 -248H31L54 -209", BLACK.lit, 3)
      + line(circle(-39, -222, 13), pin, 4.5) + line("M-28 -226H-8", pin, 4.5),
    front: rows.map((y) => line(`M-80 ${y}Q0 ${y + 14} 80 ${y}`, cuts, 5)).join("")
      + sides((s) => line(`M${s * 14} -180Q${s * 25} -90 ${s * 15} 2`, cuts, 5) + line(`M${s * 32} -178Q${s * 58} -90 ${s * 36} 2`, cuts, 5))
      + facet([[-22, -140], [-6, -138], [-6, -114], [-23, -116]], "#ffffff", 0.28) + facet([[-52, -140], [-32, -142], [-34, -117], [-58, -121]], "#ffffff", 0.36)
      + facet([[24, -36], [46, -40], [38, -20], [21, -15]], INK, 0.2) + facet([[25, -110], [57, -114], [57, -100], [25, -98]], INK, 0.16)
      + shape("M-90 -101Q0 -87 90 -101V-61Q0 -47 -90 -61Z", belt.base) + clipped(body, shape("M36 -95Q64 -98 90 -101V-61Q64 -57 36 -54Z", belt.shade) + shape("M-62 -98L-52 -96V-56L-62 -58Z", belt.lit))
      + line("M-90 -96Q0 -82 90 -96M-90 -66Q0 -52 90 -66", belt.lit, 1.8, 0.8) + print(-81, [34, 18], mark, 7, 5),
    shine: false,
  };
}

const star = (cx: number, cy: number, points: readonly Point[]) => points.map(([x, y]) => [x + cx, y + cy] as const);

export const designerB: Drawings = {
  // Frosted sea-water glass that clears towards a heavy base, under a plain satin metal cap.
  "giorgio-armani-acqua-di-gio-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[24, -186, 4], [58, -176, 15], [63, 0, 8]]), half: 63, top: -186,
      inner: mirrored([[20, -178, 4], [51, -169, 11], [55, -24, 5]]), glass: "#d3e5e3", opacity: 0.96, liquid: "#c4e2da", fill: -158,
      behind: solid(box(19, -196, -180, 1), STEEL, 19) + solid(box(31, -248, -192, 4, 2), paint("#b3b9bf"), 31) + rect(-31, -199, 62, 2, "#7d848c") + print(-226, [9], "#7d848c", 4),
      front: rect(-70, -190, 140, 88, "#eef6f3", 0.72) + rect(-70, -102, 140, 26, "#eef6f3", 0.42) + rect(-70, -76, 140, 20, "#eef6f3", 0.2)
        + print(-134, [36, 24], "#5d7075", 6, 7) + rect(-70, -20, 140, 20, "#ffffff", 0.55) + facet([[-50, -16], [50, -16], [36, -7], [-36, -7]], "#9fc4c0", 0.8) + print(-42, [24], "#5d7075", 3.5),
      shine: "M-46 -156V-86",
    }),
  },
  // Blush juice in a thick rounded slab, a gold ring and a black polished-stone cap.
  "giorgio-armani-si-edp": {
    sure: false, note: "Shape and blush color are confirmed. The uneven black cap and gold ring are from memory.",
    draw: () => ({
      body: mirrored([[26, -170, 6], [70, -164, 24], [74, 0, 12]]), half: 74, top: -170,
      inner: mirrored([[24, -159, 6], [59, -154, 18], [62, -24, 10]]), glass: "#fbeeea", opacity: 0.9, liquid: "#f3bfae", fill: -138,
      behind: solid(box(22, -184, -166, 2), GOLD, 22)
        + solid(polygon([[-37, -236, 17], [30, -246, 19], [41, -194, 12], [34, -182, 6], [-34, -182, 7], [-42, -196, 12]]), BLACK, 40)
        + shape(polygon([[-26, -229, 8], [18, -236, 8], [10, -227, 5], [-24, -221, 5]]), "#ffffff", 0.5) + solid(box(35, -186, -179, 2), GOLD, 35),
      front: facet([[-60, -20], [60, -20], [44, -8], [-44, -8]], "#e8a896", 0.65) + facet([[60, -20], [74, -4], [74, -150], [62, -140]], "#ffffff", 0.45)
        + print(-98, [24], INK, 11) + print(-79, [30, 20], INK, 3.5, 5),
      shine: "M-49 -136V-68",
    }),
  },
  // Deep blue painted glass, a big gold seal and a blue cap banded with gold.
  "versace-dylan-blue-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[25, -186, 4], [64, -172, 14], [66, 0, 8]]), half: 66, top: -186, glass: "#17378f", opacity: 1,
      behind: solid(box(23, -198, -180, 2), GOLD, 23) + solid(box(33, -250, -194, 5, 2), paint("#152c72"), 33)
        + rect(-33, -214, 66, 14, "#dba53a") + Array.from({ length: 5 }, (_, i) => line(`M${-29 + i * 12} -203V-211H${-21 + i * 12}V-206H${-25 + i * 12}`, "#152c72", 2)).join("") + rect(-22, -248, 6, 32, "#6f8ad8"),
      front: facet([[-70, -190], [-54, -160], [-54, -14], [-70, 0]], "#4a72d6") + facet([[70, -190], [54, -160], [54, -14], [70, 0]], "#0d2262") + facet([[-70, 0], [70, 0], [54, -14], [-54, -14]], "#0b1c55")
        + facet([[-54, -160], [54, -160], [40, -190], [-40, -190]], "#2c55b9") + facet([[-54, -92], [-10, -160], [22, -160], [-54, -42]], "#2f5bc2", 0.55)
        + shape(circle(0, -108, 35), "#8f5a12") + shape(circle(-1, -110, 34), "#dba53a") + line(circle(-1, -110, 28), "#8f5a12", 3)
        + shape(circle(-1, -110, 21), "#ffe5a0") + shape(polygon([[-13, -121, 3], [-1, -125, 3], [11, -121, 3], [10, -105, 6], [-1, -95, 2], [-12, -105, 6]]), "#c08626")
        + print(-52, [38, 24], "#e6b955", 6, 6),
      shine: "M-61 -146V-84",
    }),
  },
  // A small pink flask carrying an oversized cut-crystal stopper.
  "versace-bright-crystal-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[24, -146, 4], [57, -138, 17], [66, 0, 13]]), half: 66, top: -146,
      inner: mirrored([[22, -136, 4], [47, -129, 13], [54, -20, 10]]), glass: "#fff0f4", opacity: 0.9, liquid: "#f5a3bd", fill: -122,
      behind: solid(box(23, -160, -142, 2), STEEL, 23) + facet([[-31, -254], [31, -254], [52, -226], [50, -186], [28, -158], [-28, -158], [-50, -186], [-52, -226]], "#d5dfee")
        + facet([[-31, -254], [31, -254], [24, -234], [-24, -234]], "#ffffff") + pair([[31, -254], [52, -226], [33, -218], [24, -234]], "#f3f8ff", "#b2c0d8")
        + pair([[52, -226], [50, -186], [32, -192], [33, -218]], "#c3d0e4", "#8797b6") + pair([[50, -186], [28, -158], [21, -178], [32, -192]], "#ffffff", "#a4b2cd")
        + facet([[-28, -158], [28, -158], [21, -178], [-21, -178]], "#b7c5dc") + facet([[-24, -234], [24, -234], [0, -206]], "#c4d1e6") + pair([[24, -234], [33, -218], [32, -192], [0, -206]], "#eef4ff", "#98a7c4")
        + pair([[32, -192], [21, -178], [0, -178], [0, -206]], "#dfe8f5", "#a4b2cd"),
      front: facet([[-52, -18], [52, -18], [38, -7], [-38, -7]], "#ec87a8", 0.7) + shape(circle(0, -92, 17), "#8791aa") + shape(circle(-1, -93, 16), "#dfe4ee") + line(circle(-1, -93, 12), "#8791aa", 2) + shape(polygon([[-7, -100, 4], [5, -100, 4], [6, -92, 3], [-1, -85, 3], [-8, -92, 3]]), "#8791aa")
        + print(-62, [29, 18], "#7d3a55", 5, 5),
      shine: "M-43 -108V-54",
    }),
  },
  // A dressmaker's torso in blue glass wearing a sailor top, with a bare metal sprayer.
  "jean-paul-gaultier-le-male-edt": {
    sure: true,
    draw: () => {
      const body = curved([[19, -218], [21, -202], [42, -193], [70, -180], [78, -160], [70, -134], [60, -104], [51, -68], [53, -36], [60, -8], [58, 0]]);
      return {
        body, half: 78, top: -218, glass: "#6fb4dc", opacity: 1,
        behind: solid(box(16, -238, -214, 2), STEEL, 16) + solid(box(12, -260, -234, 4, 1), STEEL, 12) + rect(-5, -253, 9, 4, INK, 0.7) + solid(box(23, -224, -213, 3), STEEL, 23),
        front: Array.from({ length: 10 }, (_, i) => {
          const y = -164 + i * 17;
          return line(i < 4 ? `M-90 ${y - 5}Q-34 ${y + 11} 0 ${y}Q34 ${y + 11} 90 ${y - 5}` : `M-90 ${y - 5}Q0 ${y + 9} 90 ${y - 5}`, "#1d4c93", 7.5);
        }).join("")
          + shape("M-24 -224V-202Q-22 -180 0 -178Q22 -180 24 -202V-224Z", "#a9d9f0") + line("M-27 -204Q-24 -177 0 -174Q24 -177 27 -204", "#1d4c93", 4)
          + line("M0 -168V-62", "#17407f", 2, 0.55) + shape("M-58 -156Q-34 -134 -6 -148Q-32 -122 -56 -136Z", "#ffffff", 0.22) + shape("M58 -156Q34 -134 6 -148Q32 -122 56 -136Z", INK, 0.14)
          + sides((s) => line(`M${s * 80} -140Q${s * 58} -150 ${s * 56} -190`, "#17407f", 3, 0.7)),
        shine: "M-50 -114L-42 -78",
      };
    },
  },
  // A corseted dress form in clear glass over peach juice.
  "jean-paul-gaultier-classique-edt": {
    sure: false, note: "The clear bust with an etched corset is confirmed. The juice tint and metal collar are from memory.",
    draw: () => {
      const body = curved([[17, -216], [19, -198], [36, -189], [60, -178], [64, -158], [60, -132], [44, -104], [34, -84], [42, -58], [62, -32], [68, -10], [64, 0]]);
      return {
        body, half: 68, top: -216, glass: "#fbe0d2", opacity: 1,
        behind: solid(box(15, -238, -212, 2), STEEL, 15) + solid(box(11, -260, -234, 4, 1), STEEL, 11) + rect(-4, -253, 8, 4, INK, 0.7) + solid(box(21, -222, -211, 3), STEEL, 21),
        front: rect(-90, -12, 180, 12, "#fff1e4", 0.8)
          + shape("M-80 -146Q-46 -176 -4 -150H4Q46 -176 80 -146V-24Q40 -8 0 -4Q-40 -8 -80 -24Z", "#f5b48c")
          + shape("M-22 -160L-4 -150H4L22 -160Q24 -120 10 -84Q16 -44 20 -4H-20Q-16 -44 -10 -84Q-24 -120 -22 -160Z", "#fbd3b8") + line("M-80 -146Q-46 -176 -4 -150H4Q46 -176 80 -146", "#c77e63", 4)
          + shape("M38 -158Q58 -156 80 -144V-24L46 -13Q32 -60 28 -84Q36 -108 42 -134Z", "#dd9068")
          + sides((s) => line(`M${s * 40} -160Q${s * 42} -116 ${s * 20} -84Q${s * 34} -46 ${s * 42} -14`, "#fff1e6", 2.5) + line(`M${s * 22} -160Q${s * 24} -120 ${s * 10} -84Q${s * 16} -44 ${s * 20} -9`, "#fff1e6", 2.5))
          + line("M-80 -126Q-36 -114 0 -126Q36 -114 80 -126M-60 -84Q0 -74 60 -84", "#fff1e6", 2.5)
          + [-114, -101, -64, -50, -36, -22].map((y) => line(`M-6 ${y}L6 ${y + 8}M6 ${y}L-6 ${y + 8}`, "#b5674e", 2)).join("")
          + line("M-80 -24Q-40 -8 0 -4Q40 -8 80 -24", "#c77e63", 4) + sides((s) => line(`M${s * 44} -168Q${s * 40} -184 ${s * 34} -196`, "#c77e63", 4)),
        shine: "M-48 -146Q-50 -130 -42 -118",
      };
    },
  },
  // A faceted pink block with a pair of golden legs diving in, heels up.
  "jean-paul-gaultier-scandal-edp": {
    sure: true,
    draw: () => {
      const gold = "#e2ab52", dark = "#a3681f", light = "#ffe3a6";
      const thigh = shape("M-15 4C-14 -20 -11 -36 -9 -54H10C11 -36 14 -18 15 4Z", gold) + shape("M5 4C6 -20 4 -36 3 -54H10C11 -36 14 -18 15 4Z", dark) + line("M-8 0Q-7 -26 -4 -42", light, 3.5);
      const calf = shape("M-9 0C-11 -20 -8 -36 -5 -53C-9 -61 -16 -70 -24 -79L-19 -83C-9 -79 0 -73 8 -66C8 -59 6 -54 5 -50C11 -36 14 -20 10 0A9.5 9.5 0 0 1 -9 0Z", gold)
        + shape("M3 5C6 -20 2 -36 0 -52L-3 -62L8 -66C8 -59 6 -54 5 -50C11 -36 14 -20 10 0Q8 5 3 5Z", dark) + shape("M-24 -79L-19 -83C-9 -79 0 -73 8 -66L7 -60C-3 -65 -13 -71 -24 -79Z", "#7d4a12")
        + shape("M2 -71L8 -65L11 -88H8Z", "#7d4a12") + line("M-4 -6Q-5 -24 -2 -38", light, 3.5);
      const leg = (x: number, hip: number, knee: number) => {
        const turn = (hip * Math.PI) / 180;
        return place(thigh, x, -122, hip) + place(calf, x + 53 * Math.sin(turn), -122 - 53 * Math.cos(turn), knee);
      };
      return {
        body: mirrored([[36, -126, 5], [76, -114, 16], [80, 0, 13]]), half: 80, top: -126,
        inner: mirrored([[32, -114, 5], [61, -104, 12], [64, -20, 9]]), glass: "#fbd6dc", opacity: 0.94, liquid: "#f6a9ae", fill: -96,
        behind: leg(16, 30, 2) + leg(-17, -7, -4)
          + solid(box(37, -143, -122, 4, 2), GOLD, 37) + rect(-37, -136, 74, 2.5, "#8f5a12"),
        front: pair([[82, -118], [62, -98], [62, -22], [82, 0]], "#ffe9ec", "#e58f9c", 0.85) + facet([[-62, -98], [62, -98], [82, -128], [-82, -128]], "#fff1f3", 0.75) + facet([[-82, 0], [82, 0], [62, -22], [-62, -22]], "#d97d8d", 0.6)
          + facet([[-62, -46], [-16, -98], [14, -98], [-62, -22]], "#ffffff", 0.26) + print(-72, [38, 26], "#8a3b4a", 9, 7),
        shine: "M-71 -88V-50",
      };
    },
  },
  // A pink cut diamond in the shape of a grenade, sealed in black.
  "viktor-and-rolf-flowerbomb-edp": {
    sure: false, note: "The pink diamond-cut grenade is confirmed. The black seal, neck cord and cap are from memory.",
    draw: () => ({
      body: mirrored([[28, -178, 3], [62, -152, 4], [84, -100, 4], [74, -44, 4], [44, 0, 4]]), half: 84, top: -178, glass: "#f7a8bf", opacity: 0.98,
      behind: solid(box(20, -196, -174, 2), CRYSTAL, 20) + solid(mirrored([[16, -248, 5], [25, -236, 4], [25, -192, 3]]), BLACK, 25) + rect(-25, -212, 50, 3, BLACK.lit),
      front: facet([[-28, -178], [28, -178], [0, -146]], "#ffe1ea") + pair([[28, -178], [62, -152], [36, -126], [0, -146]], "#fdc7d6", "#ea86a5") + pair([[62, -152], [84, -100], [50, -92], [36, -126]], "#ffe6ed", "#d76a8d")
        + facet([[0, -146], [36, -126], [50, -92], [32, -54], [0, -38], [-32, -54], [-50, -92], [-36, -126]], "#fab9cb")
        + pair([[84, -100], [74, -44], [32, -54], [50, -92]], "#f191ad", "#bd5077") + pair([[74, -44], [44, 0], [16, 0], [32, -54]], "#fcc3d3", "#a94269") + pair([[32, -54], [16, 0], [0, 0], [0, -38]], "#e8809f", "#d1658a")
        + facet([[-36, -126], [0, -146], [0, -120], [-50, -92]], "#ffffff", 0.4) + facet([[50, -92], [32, -54], [0, -38], [22, -74]], "#d76a8d", 0.4),
      over: line("M-23 -184Q-20 -150 -3 -112M23 -184Q20 -150 3 -112", BLACK.base, 3.5) + rect(-23, -189, 46, 8, BLACK.base)
        + shape(polygon([[-18, -118, 8], [4, -122, 9], [22, -111, 9], [23, -88, 9], [9, -73, 9], [-14, -75, 9], [-24, -94, 9]]), BLACK.base)
        + line(circle(0, -97, 14), BLACK.lit, 2.5) + shape(circle(0, -97, 7), "#403647") + line("M-16 -106Q-12 -115 -3 -116", "#a59cad", 3),
      shine: false,
    }),
  },
  "viktor-and-rolf-spicebomb-edt": {
    sure: false, note: "The grenade, black belt with silver print and pin are confirmed. Smoky clear glass is from memory.",
    draw: () => grenade("#c4c5cc", "#7f818d", "#a9a6aa", BLACK, "#dfe3ec", STEEL.base),
  },
  "viktor-and-rolf-spicebomb-extreme-edp": {
    sure: true,
    draw: () => grenade("#3b2a2b", "#170f14", "#4d2f25", paint("#c67a4c"), "#3a1d14", "#c67a4c"),
  },
  // A winner's cup: thick glass bowl, engraved metal band and two swept wings for handles.
  "rabanne-invictus-edt": {
    sure: true,
    draw: () => {
      const wing = (s: 1 | -1) => shape(polygon([[s * 40, -176, 3], [s * 101, -196, 6], [s * 92, -124, 12], [s * 56, -76, 5], [s * 53, -92, 4], [s * 76, -128, 9], [s * 81, -170, 6], [s * 44, -156, 3]]), s < 0 ? "#d6dae4" : "#969db1")
        + line(`M${s * 50} -171L${s * 95} -186L${s * 87} -127L${s * 62} -91`, s < 0 ? "#ffffff" : "#c3c8d6", 3);
      return {
        body: mirrored([[58, -172, 6], [63, -120, 22], [40, -34, 16], [52, -14, 6], [52, 0, 5]]), half: 63, top: -172,
        inner: mirrored([[48, -150, 4], [51, -118, 18], [25, -36, 14]]), glass: "#e4eff5", opacity: 0.94, liquid: "#b5dcea", fill: -142,
        behind: sides(wing) + solid(box(22, -204, -178, 3), STEEL, 22) + solid(box(33, -246, -198, 6, 3), STEEL, 33) + rect(-33, -209, 66, 2.5, STEEL.shade) + solid(box(50, -188, -168, 5), STEEL, 50),
        front: pair([[64, -130], [40, -30], [28, -36], [46, -124]], "#ffffff", "#9db9c8", 0.75) + facet([[-14, -122], [14, -122], [8, -34], [-8, -34]], "#ffffff", 0.3)
          + rect(-70, -16, 140, 16, "#b9ced9") + rect(-70, -18, 140, 3, "#ffffff"),
        over: solid(box(62, -172, -140, 4), STEEL, 62) + rect(-60, -167, 120, 2, "#ffffff") + rect(-60, -147, 120, 2, STEEL.shade) + print(-160, [40], "#474e64", 8) + [-27, -14, -1, 12, 25].map((x) => rect(x, -161, 3, 10, STEEL.base)).join(""),
        shine: false,
      };
    },
  },
  // A lopsided five-point star of cut blue glass with silver at the top point.
  "mugler-angel-edp": {
    sure: false, note: "The uneven faceted star with silver metal is confirmed. The exact lean and collar are from memory.",
    draw: () => {
      const tips = star(0, -112, [[12, -148], [98, -36], [58, 112], [-66, 112], [-99, -52]]);
      const dips = star(0, -112, [[36, -58], [52, 22], [-4, 66], [-50, 14], [-30, -66]]);
      const mid: Point = [-2, -124];
      const lights = ["#8ec8f5", "#5aa5e8", "#7cbcf1", "#cdeaff", "#e4f5ff"], darks = ["#3f83d2", "#2b62b4", "#3a7ccb", "#6fb2ec", "#9bd1f8"];
      return {
        body: polygon(tips.flatMap(([x, y], i) => [[x, y, 5] as const, [dips[i][0], dips[i][1], 3] as const])), half: 98, top: -220, glass: "#6db0ec",
        front: tips.map((tip, i) => facet([tip, dips[(i + 4) % 5], mid], lights[i]) + facet([tip, dips[i], mid], darks[i])).join("")
          + facet([[-2, -154], [24, -132], [16, -104], [-16, -100], [-28, -134]], "#b5def9") + facet([[24, -132], [16, -104], [-16, -100], [-2, -124]], "#5b9fe0"),
        over: solid(polygon([[12, -264, 5], [27, -207, 3], [-15, -211, 3]]), STEEL, 20, 8) + facet([[11, -254], [6, -211], [-9, -212]], "#ffffff", 0.7)
          + shape(polygon([[-19, -211, 2], [29, -206, 2], [31, -196, 2], [-23, -201, 2]]), "#747b93") + line("M-18 -208L28 -203", "#ffffff", 2),
        shine: "M-80 -152L-56 -142",
      };
    },
  },
  // An amethyst talisman gripped by golden claws.
  "mugler-alien-edp": {
    sure: false, note: "The gold-mounted amethyst talisman is confirmed. The exact outline and claws are from memory.",
    draw: () => ({
      body: curved([[24, -206], [52, -192], [74, -158], [82, -112], [76, -64], [56, -22], [36, 0]]), half: 82, top: -206, glass: "#7a2fb0",
      behind: solid(box(19, -224, -200, 2), GOLD, 19) + solid(mirrored([[14, -256, 9], [26, -238, 8], [23, -214, 4]]), GOLD, 25),
      front: facet([[-26, -210], [26, -210], [40, -146], [0, -166], [-40, -146]], "#a75fd6") + pair([[26, -210], [90, -150], [90, -106], [46, -98], [40, -146]], "#b978e4", "#4f1580")
        + facet([[0, -166], [40, -146], [46, -98], [28, -46], [0, -28], [-28, -46], [-46, -98], [-40, -146]], "#8a3cc2") + facet([[0, -166], [-40, -146], [-46, -98], [0, -106]], "#c48bec")
        + facet([[0, -106], [46, -98], [28, -46], [0, -28]], "#692199") + pair([[90, -106], [70, -20], [28, -46], [46, -98]], "#6d269d", "#3b0d63") + pair([[70, -20], [36, 6], [0, 6], [0, -28], [28, -46]], "#8d43c4", "#51167f"),
      over: shape("M-32 -212H32L46 -198L36 -188H-36L-46 -198Z", "#dba53a") + rect(-32, -210, 64, 3, "#ffe5a0")
        + sides((s) => shape(`M${s * 30} -204Q${s * 58} -194 ${s * 77} -160Q${s * 87} -128 ${s * 84} -98Q${s * 81} -76 ${s * 70} -58Q${s * 74} -98 ${s * 66} -130Q${s * 54} -168 ${s * 24} -188Z`, s < 0 ? "#f0c463" : "#a86d1c") + line(`M${s * 42} -192Q${s * 66} -168 ${s * 76} -118`, s < 0 ? "#fff0c2" : "#dba53a", 3))
        + shape("M-13 -200H13L5 -160L0 -146L-5 -160Z", "#dba53a") + shape("M1 -198H13L5 -160L1 -148Z", "#8f5a12"),
      shine: false,
    }),
  },
  // Thick crystal with a smile inside, and a pearl-gray organza bow for wings.
  "lancome-la-vie-est-belle-edp": {
    sure: false, note: "The crystal smile is confirmed. The ribbon wings and clear cap are from memory.",
    draw: () => ({
      body: mirrored([[26, -166, 5], [70, -156, 19], [74, 0, 12]]), half: 74, top: -166,
      inner: "M-56 -142Q0 -153 56 -142L60 -76Q48 -20 0 -18Q-48 -20 -60 -76Z", glass: "#f9e9ea", opacity: 0.92, liquid: "#f4b3a8", fill: -132,
      behind: solid(box(18, -190, -160, 2), STEEL, 18) + solid(box(28, -250, -186, 4, 2), CRYSTAL, 28) + rect(-15, -238, 30, 46, "#f0cdd0") + rect(-15, -238, 8, 46, "#ffffff", 0.8) + line(box(28, -250, -186, 4, 2), "#8f9bb0", 2),
      front: line("M-60 -76Q-48 -20 0 -18Q48 -20 60 -76", "#ffffff", 5) + shape("M-60 -58Q-44 -8 0 -6Q44 -8 60 -58L74 -40V0H-74V-40Z", "#e8c4c6", 0.55)
        + line("M-34 -62Q0 -34 34 -62", "#fff3f0", 5) + print(-116, [36, 22], "#8d5a60", 5, 6) + pair([[74, -150], [60, -138], [62, -80], [74, -60]], "#ffffff", "#dba9ae", 0.7),
      over: sides((s) => shape(`M0 -177Q${s * 34} -212 ${s * 84} -204Q${s * 78} -184 ${s * 88} -164Q${s * 40} -152 0 -171Z`, s < 0 ? "#c9c4cd" : "#a29ba9", 0.94)
        + shape(`M0 -175Q${s * 40} -196 ${s * 84} -204Q${s * 80} -194 ${s * 79} -186Q${s * 38} -186 0 -173Z`, "#efecf1", s < 0 ? 0.9 : 0.6) + line(`M${s * 8} -170Q${s * 44} -170 ${s * 82} -172`, "#7f7788", 2))
        + shape(polygon([[-10, -184, 4], [10, -184, 4], [11, -163, 4], [-11, -163, 4]]), "#8d8596") + line("M-3 -182V-165", "#efecf1", 3),
      shine: "M-49 -120V-84",
    }),
  },
  // An upside-down crystal pyramid of peach-gold, black ring, diamond-cut cap.
  "lancome-tresor-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[34, -160, 5], [92, -146, 10], [44, 0, 7]]), half: 92, top: -160,
      inner: mirrored([[30, -148, 4], [73, -137, 7], [34, -22, 5]]), glass: "#fdeedd", opacity: 0.94, liquid: "#f0ac6c", fill: -128,
      behind: solid(box(19, -182, -156, 2), BLACK, 19) + facet([[-32, -250], [32, -250], [46, -232], [22, -180], [-22, -180], [-46, -232]], "#eadfd6")
        + facet([[-32, -250], [32, -250], [20, -232], [-20, -232]], "#ffffff") + pair([[32, -250], [46, -232], [20, -232]], "#fff7ee", "#c9b3a4") + pair([[46, -232], [22, -180], [10, -180], [20, -232]], "#d8c5b7", "#9d8577")
        + facet([[-20, -232], [20, -232], [10, -180], [-10, -180]], "#f6e6d8") + facet([[-20, -232], [0, -232], [-4, -180], [-10, -180]], "#ffffff", 0.7) + solid(box(26, -183, -174, 2), BLACK, 26),
      front: pair([[94, -148], [68, -132], [32, -18], [46, 0]], "#fffaf2", "#cf8c5a", 0.75) + facet([[-68, -132], [68, -132], [94, -152], [30, -164], [-30, -164], [-94, -152]], "#fff6ea", 0.65)
        + facet([[-46, 0], [46, 0], [32, -20], [-32, -20]], "#d98f56", 0.65) + facet([[-66, -128], [-24, -128], [-14, -20], [-32, -20]], "#ffffff", 0.24) + facet([[24, -128], [66, -128], [32, -20], [14, -20]], "#c87639", 0.28)
        + print(-104, [32, 19], "#5b3018", 6, 6),
      shine: "M-73 -128L-60 -88",
    }),
  },
  // A winged, fluted basin on a small foot, with a sapphire fan for a stopper.
  "guerlain-shalimar-edp": {
    sure: true,
    draw: () => {
      const fan = "M-13 -186L-47 -232Q-42 -249 -27 -254Q-13 -264 0 -264Q13 -264 27 -254Q42 -249 47 -232L13 -186Z";
      return {
        body: curved([[20, -170], [30, -161], [62, -157], [88, -138], [90, -110], [74, -78], [48, -46], [27, -24], [30, -13], [46, -7], [47, 0]]), half: 90, top: -170,
        inner: curved([[15, -160], [30, -151], [58, -146], [77, -132], [79, -111], [64, -83], [41, -55], [18, -36]]), glass: "#fdf0dc", opacity: 0.95, liquid: "#e59a34", fill: -138,
        behind: solid(box(16, -188, -166, 2), GOLD, 16) + shape(fan, "#1f49a8")
          + clipped(fan, facet([[0, -186], [-60, -240], [-27, -270]], "#5b8ae6") + facet([[0, -186], [-14, -270], [4, -270]], "#4a78d8") + facet([[0, -186], [60, -240], [27, -270]], "#122d74") + facet([[13, -186], [60, -230], [47, -186]], "#0c2160") + [-33, -14, 4, 22].map((x) => line(`M0 -182L${x * 1.3} -270`, "#a9c6ff", 2)).join(""))
          + line("M-38 -234Q0 -258 38 -234", "#a9c6ff", 2.5) + solid(box(22, -190, -181, 3), GOLD, 22),
        front: sides((s) => [0.2, 0.42, 0.64, 0.84].map((k) => line(`M${n(s * 12 + s * 30 * k)} -162Q${n(s * 104 * k)} -120 ${n(s * 24 * k)} -28`, s < 0 ? "#fff3d8" : "#a4611a", 3, 0.75)).join(""))
          + shape("M46 -160Q94 -150 94 -112Q80 -74 27 -24Q66 -84 66 -124Q64 -146 46 -160Z", "#a4611a", 0.32) + rect(-60, -9, 120, 9, "#f3d9b0") + rect(-30, -26, 60, 5, "#ffffff", 0.7),
        over: line("M-18 -168Q-12 -146 0 -138Q12 -146 18 -168", "#8f5a12", 2.5) + shape(polygon([[-25, -140, 9], [25, -140, 9], [18, -112, 8], [0, -102, 6], [-18, -112, 8]]), "#8f5a12") + shape(polygon([[-22, -137, 8], [22, -137, 8], [16, -114, 7], [0, -106, 5], [-16, -114, 7]]), "#1f49a8") + print(-130, [14, 9], "#ffe5a0", 4, 4),
        shine: "M-76 -128Q-74 -112 -66 -100",
      };
    },
  },
  // Scrolled shoulders and a hollow upside-down heart for a stopper.
  "guerlain-mitsouko-edp": {
    sure: true,
    draw: () => {
      const heart = "M0 -262C8 -254 38 -232 38 -211C38 -193 14 -187 5 -198L10 -184H-10L-5 -198C-14 -187 -38 -193 -38 -211C-38 -232 -8 -254 0 -262Z";
      const hollow = "M0 -243C6 -236 23 -224 23 -211C23 -202 9 -202 0 -212C-9 -202 -23 -202 -23 -211C-23 -224 -6 -236 0 -243Z";
      return {
        body: "M17 -172Q24 -158 38 -160Q48 -176 65 -166Q78 -154 68 -138Q64 -132 66 -120L74 -12Q74 0 62 0H-62Q-74 0 -74 -12L-66 -120Q-64 -132 -68 -138Q-78 -154 -65 -166Q-48 -176 -38 -160Q-24 -158 -17 -172Z", half: 74, top: -172,
        inner: mirrored([[14, -150, 4], [50, -138, 13], [60, -20, 9]]), glass: "#f7efe0", opacity: 0.95, liquid: "#dc9a3f", fill: -128,
        behind: shape(`${heart}${hollow}`, "#e9eef4").replace("<path", "<path fill-rule=\"evenodd\"") + line(heart, "#a9b4c6", 2.5) + line(hollow, "#8d9ab0", 2.5) + line("M-29 -212Q-27 -228 -9 -243", "#ffffff", 5) + shape("M38 -211C38 -193 14 -187 5 -198L4 -204Q28 -198 30 -218Q34 -222 34 -224Q38 -216 38 -211Z", "#a9b4c6")
          + solid(box(14, -188, -166, 2), CRYSTAL, 14),
        front: sides((s) => line(`M${s * 36} -154Q${s * 46} -170 ${s * 60} -161Q${s * 68} -152 ${s * 60} -144Q${s * 50} -141 ${s * 50} -150Q${s * 53} -155 ${s * 58} -152`, s < 0 ? "#c5a878" : "#9d7a45", 3))
          + pair([[66, -124], [55, -120], [60, -20], [76, 0]], "#ffffff", "#c99a58", 0.6) + facet([[-60, -20], [60, -20], [74, 0], [-74, 0]], "#ffffff", 0.45)
          + Array.from({ length: 16 }, (_, i) => place(facet([[-4, -23], [4, -23], [0, -35]], "#c08626"), 0, -74, i * 22.5)).join("") + shape(circle(0, -74, 27), "#c08626") + shape(circle(0, -74, 23), PAPER) + print(-82, [16, 11, 6], "#5b3018", 4.5, 4),
        over: rect(-18, -176, 36, 7, "#dba53a") + rect(-18, -174, 36, 2, "#8f5a12"),
        shine: "M-46 -112V-74",
      };
    },
  },
  // A square, bevelled block of pale green under a dark engine-turned cap.
  "guerlain-vetiver-edt": {
    sure: false, note: "The square faceted bottle with an engraved matte cap is confirmed. Sources disagree on the cap (wood or black metal), and the juice and label colors are from memory.",
    draw: () => ({
      body: mirrored([[62, -170, 6], [74, -156, 4], [74, 0, 5]]), half: 74, top: -170,
      inner: mirrored([[52, -148, 2], [52, -24, 2]]), glass: "#eef3e4", opacity: 0.95, liquid: "#cdd886", fill: -138,
      behind: solid(box(20, -186, -166, 1), STEEL, 20) + solid(box(37, -240, -182, 3, 2), paint(mix(WOOD.shade, INK, 0.45)), 37)
        + clipped(box(37, -240, -190, 3, 0), Array.from({ length: 9 }, (_, i) => line(`M${-72 + i * 18} -190l50 -50M${72 - i * 18} -190l-50 -50`, "#8d6a55", 1.8, 0.75)).join("")) + rect(-37, -190, 74, 3, "#a98771"),
      front: pair([[76, -160], [52, -148], [52, -24], [76, 0]], "#ffffff", "#a9b588", 0.8) + facet([[-52, -148], [52, -148], [64, -172], [-64, -172]], "#ffffff", 0.75) + facet([[-52, -24], [52, -24], [76, 0], [-76, 0]], "#b7c493", 0.8)
        + line("M-52 -148H52V-24H-52Z", "#8f9d68", 1.8) + rect(-34, -112, 68, 58, "#2f5a3b") + line("M-29 -107H29V-59H-29Z", "#d9c178", 1.8) + shape(oval(0, -95, 5, 5), "#d9c178") + print(-83, [21, 13], "#f3ead0", 5, 5),
      shine: "M-43 -138V-120",
    }),
  },
};
