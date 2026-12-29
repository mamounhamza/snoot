import { GROUP_COLORS, groupsOf } from "@/domain/palette";

/**
 * A font size that makes a name as big as its box allows. Its longest word must fit on a
 * line, and the whole name in about `lines` lines. The parent needs the class "@container",
 * because the size is a share of that box's width (cqi).
 */
export function fitName(name: string, max: string, lines = 3): string {
  return `clamp(1.25rem, ${(100 / lineWidth(name, lines)).toFixed(1)}cqi, ${max})`;
}

/** How wide a line is, in font sizes, when the name fills its box. */
function lineWidth(name: string, lines: number): number {
  const widestWord = Math.max(...name.split(/[\s-]+/).map(widthOf));
  // A quarter of a line is spare room, since words rarely break where a line is exactly full.
  return Math.max(widestWord * 1.04, (widthOf(name) / lines) * 1.25);
}

/** How many lines the name takes at the size `fitName` picks. */
export function linesOf(name: string, lines = 3): number {
  const room = lineWidth(name, lines);
  let count = 1;
  let used = 0;
  for (const word of name.split(/\s+/)) {
    const width = widthOf(word);
    if (used > 0 && used + 0.33 + width > room) { count++; used = width; }
    else used += (used > 0 ? 0.33 : 0) + width;
  }
  return count;
}

/** Roughly how wide a text is in our bold Bodoni, in font sizes. Measured once in a browser. */
function widthOf(text: string): number {
  return [...text].reduce((width, letter) => {
    if (/[ '’.,ijlt]/.test(letter)) return width + 0.33;
    if (/[frszI]/.test(letter)) return width + 0.46;
    if (/[mMW&]/.test(letter)) return width + 1;
    if (/[wA-Z]/.test(letter)) return width + 0.76;
    return width + 0.62;
  }, 0);
}

/** One color per scent, for fields that touch. A scent takes its second color if the first would hide the seam. */
export function touchingFields(slugs: string[]): string[] {
  const fields: string[] = [];
  for (const slug of slugs) {
    const own = groupsOf(slug).map((group) => GROUP_COLORS[group].field);
    const spare = Object.values(GROUP_COLORS).map(({ field }) => field);
    fields.push([...own, ...spare].find((field) => field !== fields.at(-1))!);
  }
  return fields;
}
