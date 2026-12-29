import { BLACK, box, type Drawings, GOLD, INK, line, mirrored, PAPER, paint, polygon, print, rect, ribs, shape, solid, STEEL } from "./kit";

/** Three examples that set the standard for the rest. */
export const sample: Drawings = {
  // A plain clear slab, a thin label and a black square cap.
  "chanel-no-5-edp": {
    sure: true,
    draw: () => ({
      body: mirrored([[66, -168, 13], [70, 0, 9]]), half: 70, top: -168,
      inner: mirrored([[56, -158, 9], [59, -20, 6]]), glass: "#ffffff", liquid: "#e8b04a", fill: -146,
      behind: solid(box(15, -186, -164, 2), GOLD, 15) + solid(box(31, -232, -182, 5, 2), BLACK, 31),
      front: rect(-34, -112, 68, 52, PAPER) + line("M-34 -112H34V-60H-34Z", INK, 1.5) + print(-98, [20, 13], INK, 5, 6),
    }),
  },
  // A gold bar with rounded corners, ribbed faces and a black stamp in the corner.
  "rabanne-1-million-edt": {
    sure: true,
    draw: () => ({
      body: box(88, -150, 0, 12), half: 88, top: -150, glass: "#e0a62f",
      behind: solid(box(20, -168, -146, 2), GOLD, 20) + solid(box(24, -186, -160, 3), paint("#c98a1d"), 24),
      front: rect(-76, -138, 152, 126, "#f3c455") + line("M-76 -138H76V-12H-76Z", "#8f5a12", 2) + ribs(76, -100, -50, 9, "#c98a1d", 0.35)
        + rect(-50, -90, 100, 30, "#f3c455") + print(-84, [44, 26], "#8f5a12", 8, 6),
      shine: "M-66 -128V-70",
    }),
  },
  // A blue slab with a raised metal medallion and a matching cap.
  "versace-eros-edt": {
    sure: true,
    draw: () => ({
      body: mirrored([[62, -176, 16], [72, -150, 12], [72, 0, 12]]), half: 72, top: -176,
      inner: mirrored([[53, -166, 10], [62, -146, 8], [62, -18, 8]]), glass: "#35c4c6", opacity: 0.94, liquid: "#12a3b4", fill: -160,
      behind: solid(box(18, -190, -170, 2), GOLD, 18) + solid(box(30, -236, -186, 6, 2), paint("#1fb0bb"), 30)
        + shape("M-10 -211a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z", "#dba53a"),
      front: shape("M-38 -94a38 38 0 1 0 76 0a38 38 0 1 0 -76 0Z", "#0d7f91") + shape("M-31 -94a31 31 0 1 0 62 0a31 31 0 1 0 -62 0Z", "#46d3d3")
        + shape(polygon([[-12, -112, 8], [12, -112, 8], [15, -90, 6], [0, -72, 6], [-15, -90, 6]]), "#0d7f91") + print(-40, [30, 18], STEEL.lit, 4, 4),
    }),
  },
};
