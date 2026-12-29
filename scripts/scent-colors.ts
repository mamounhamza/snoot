/** Works out each scent's color from its notes, and writes the small table the browser uses. */
import { writeFileSync } from "node:fs";
import { catalog } from "@/db/seed/catalog";
import { groupOf, NOTE_GROUP_NAMES, type NoteGroup, type NotePyramid } from "@/domain/notes";

// Woods, musk and amber are in nearly everything, so a plain count would paint the whole catalog brown.
// Dividing by how common each group is lets the unusual side of a scent choose its color.
const LAYER = { top: 1, heart: 1.3, base: 1 } as const;
const strength = (row: NotePyramid) => {
  const points = Object.fromEntries(NOTE_GROUP_NAMES.map((group) => [group, 0])) as Record<NoteGroup, number>;
  for (const place of ["top", "heart", "base"] as const) for (const note of row[place]) points[groupOf(note)] += LAYER[place];
  const total = Object.values(points).reduce((sum, value) => sum + value, 0) || 1;
  for (const group of NOTE_GROUP_NAMES) points[group] /= total;
  return points;
};
const all = catalog.map(({ slug, notes }) => ({ slug, points: strength(notes) }));
const average = Object.fromEntries(NOTE_GROUP_NAMES.map((group) => [group, all.reduce((sum, { points }) => sum + points[group], 0) / all.length])) as Record<NoteGroup, number>;
const table = all.filter(({ points }) => Object.values(points).some(Boolean)).map(({ slug, points }) => {
  const order = [...NOTE_GROUP_NAMES].sort((a, b) => points[b] / average[b] ** 0.8 - points[a] / average[a] ** 0.8);
  return [slug, [order[0], points[order[1]] ? order[1] : order[0]]] as const;
}).sort(([a], [b]) => (a < b ? -1 : 1));
writeFileSync("src/domain/scentGroups.generated.ts", `// Written by scripts/scent-colors.ts from the notes. Don't edit by hand.
import type { NoteGroup } from "./notes";

/** The two sides of each scent that set it apart, strongest first. */
export const SCENT_GROUPS: Record<string, [NoteGroup, NoteGroup]> = {
${table.map(([slug, [first, second]]) => `  "${slug}": ["${first}", "${second}"],`).join("\n")}
};
`);
console.log(Object.entries(Object.groupBy(table, ([, [first]]) => first)).map(([group, rows]) => `${group} ${rows!.length}`).join(", "));
