import { box, CRYSTAL, type Drawings, GOLD, INK, line, mirrored, PAPER, paint, polygon, print, rect, shape, solid } from "./kit";

/** Three examples that set the standard for the rest. */
export const sample: Drawings = {
  // A plain clear slab, a white square label and a flat stopper cut like an emerald.
  "chanel-no-5-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[70, -172, 12], [73, -160, 6], [73, 0, 5]]), half: 73, top: -172,
      inner: mirrored([[64, -156, 6], [64, -11, 4]]), glass: "#ffffff", liquid: "#e8b04a", fill: -152,
      behind: solid(box(17, -200, -168, 2), GOLD, 17) + rect(-17, -190, 34, 3, GOLD.shade) + solid(box(20, -207, -198, 3), CRYSTAL, 20)
        + shape(polygon([[-38, -257, 4], [38, -257, 4], [48, -243, 4], [48, -220, 4], [36, -205, 5], [-36, -205, 5], [-48, -220, 4], [-48, -243, 4]]), CRYSTAL.base)
        + shape("M-36 -257H36L28 -246H-28Z", CRYSTAL.lit) + shape("M36 -257L48 -243V-220L28 -214V-246Z", CRYSTAL.shade) + shape("M-48 -243L-28 -246V-214L-48 -220Z", CRYSTAL.lit, 0.7) + shape("M-48 -220L-28 -214H28L48 -220L36 -205H-36Z", CRYSTAL.shade, 0.7)
        + line("M-28 -246H28V-214H-28Z", CRYSTAL.shade, 1.5),
      front: rect(-35, -138, 70, 70, PAPER) + print(-124, [11], INK, 4) + print(-110, [27, 12], INK, 7, 5) + print(-80, [22], INK, 2.5),
    }),
  },
  // A gold ingot standing upright: a stamped face, a black glass side and a button hole near the top.
  "rabanne-1-million-edt": {
    sure: true,
    draw: () => ({
      body: polygon([[-52, -262, 11], [26, -262, 11], [52, -252, 9], [52, -6, 7], [28, 0, 8], [-52, 0, 11]]), half: 52, top: -262, glass: "#e0a62f",
      front: rect(26, -262, 26, 262, "#c98a1d") + rect(32, -204, 20, 204, "#241a14") + rect(32, -204, 3, 204, "#5a4630")
        + shape(polygon([[-52, -262, 11], [28, -262, 11], [28, 0, 11], [-52, 0, 11]]), "#f3c455") + line("M-48 -248V-12M24 -248V-12", "#8f5a12", 1.5, 0.5)
        + shape("M-15 -236a4 4 0 1 1 6 0L-10 -226H-14Z", "#2a1a10")
        + rect(-20, -186, 16, 6, "#8f5a12", 0.75) + rect(-15, -186, 6, 28, "#8f5a12", 0.75) + rect(-22, -160, 20, 5, "#8f5a12", 0.75) + print(-146, [30], "#8f5a12", 9, 5, -12) + line("M-12 -130V-100M-22 -122Q-12 -112 -2 -122M-20 -106Q-12 -98 -4 -106", "#c98a1d", 3)
        + print(-44, [24, 14], "#c98a1d", 4, 6, -12),
      shine: "M-42 -240V-196",
    }),
  },
  // A square slab of teal glass pressed with a Greek key, under a tall blue cap capped in gold.
  "versace-eros-edt": {
    sure: true,
    draw: () => {
      const key = (x: number, y: number) => `M${x} ${y + 15}V${y}H${x + 16}V${y + 11}H${x + 6}V${y + 6}H${x + 11}`;
      const keys = [-74, -53, -32, -11, 10, 31, 52].map((x) => key(x, -146) + key(x, -24)).join("") + [-122, -98, -74, -50].map((y) => key(-74, y) + key(52, y)).join("");
      return {
        body: box(80, -156, 0, 7), half: 80, top: -156, glass: "#1a8a9d",
        behind: solid(box(26, -166, -152, 2), GOLD, 26) + shape("M-20 -240Q0 -254 20 -240Z", GOLD.base) + line("M-14 -244Q0 -251 14 -244", GOLD.lit, 2) + solid(box(29, -240, -163, 4, 2), paint("#1c86a8"), 29) + rect(-29, -241, 58, 4, GOLD.base) + rect(-29, -166, 58, 4, GOLD.base),
        front: shape("M-80 -156H20L-80 -40Z", "#ffffff", 0.12) + rect(-80, -10, 160, 10, INK, 0.25) + line(keys, INK, 2.5, 0.4)
          + shape("M-35 -84a35 35 0 1 0 70 0a35 35 0 1 0 -70 0Z", INK, 0.2) + line("M-31 -84a31 31 0 1 0 62 0a31 31 0 1 0 -62 0Z", "#ffffff", 2, 0.35)
          + shape(polygon([[-13, -102, 8], [13, -102, 8], [15, -82, 6], [0, -62, 7], [-15, -82, 6]]), "#ffffff", 0.3) + line("M-13 -100Q-25 -102 -23 -88Q-29 -80 -20 -72M13 -100Q25 -102 23 -88Q29 -80 20 -72M-8 -106Q-12 -114 -2 -112M8 -106Q12 -114 2 -112", "#ffffff", 3, 0.3)
          + print(-42, [30, 17], GOLD.lit, 5, 4),
        shine: false,
      };
    },
  },
};
