import { hash } from "./hash";
import { NOTE_GROUP_NAMES, type NoteGroup } from "./notes";
import { SCENT_GROUPS } from "./scentGroups.generated";

/**
 * Every fragrance gets its color from what it smells of: citrus is yellow, florals are pink.
 * "field" fills whole screens behind dark text. "light" and "deep" are the liquid in the bottle.
 */
export const GROUP_COLORS: Record<NoteGroup, { field: string; light: string; deep: string }> = {
  citrus: { field: "#ffd84a", light: "#ffe98a", deep: "#ee9f00" },
  fruity: { field: "#ff9180", light: "#ffb9a8", deep: "#e23c2c" },
  floral: { field: "#ffb0d2", light: "#ffcfe3", deep: "#de4a8f" },
  green: { field: "#8fd6a4", light: "#c4ecc9", deep: "#1f8f5a" },
  spicy: { field: "#ff8052", light: "#ffae80", deep: "#c93510" },
  sweet: { field: "#f8cc97", light: "#ffe4bd", deep: "#c4701b" },
  woody: { field: "#d3ac87", light: "#e5c8a7", deep: "#74431f" },
  warm: { field: "#eda63a", light: "#ffcd70", deep: "#9f420c" },
  fresh: { field: "#9bd0f5", light: "#cdeafc", deep: "#2672be" },
};

export const GROUP_TEXT: Record<NoteGroup, string> = {
  citrus: "Citrus", fruity: "Fruit", floral: "Flowers", green: "Green and herbal", spicy: "Spice",
  sweet: "Sweet", woody: "Woods", warm: "Warm and smoky", fresh: "Fresh and musky",
};

/** Submissions have no notes yet, so their name picks a color for them. */
export function groupsOf(slug: string): [NoteGroup, NoteGroup] {
  const known = SCENT_GROUPS[slug];
  if (known) return known;
  const seed = hash(slug);
  return [NOTE_GROUP_NAMES[seed % 9], NOTE_GROUP_NAMES[(seed >>> 8) % 9]];
}

export function fieldOf(slug: string): string {
  return GROUP_COLORS[groupsOf(slug)[0]].field;
}

/** Two colors that always differ, so the line between two choices is never lost. */
export function fieldPair(left: string, right: string): [string, string] {
  const first = groupsOf(left)[0];
  const second = groupsOf(right).find((group) => group !== first) ?? NOTE_GROUP_NAMES.find((group) => group !== first)!;
  return [GROUP_COLORS[first].field, GROUP_COLORS[second].field];
}

/** Colors for a row of scents. Where two neighbors would match, the later one shows its second side, or any other color. */
export function fieldRow(slugs: string[]): string[] {
  const row: string[] = [];
  for (const slug of slugs) {
    const choices = [...groupsOf(slug), ...NOTE_GROUP_NAMES].map((group) => GROUP_COLORS[group].field);
    row.push(choices.find((color) => color !== row.at(-1))!);
  }
  return row;
}
