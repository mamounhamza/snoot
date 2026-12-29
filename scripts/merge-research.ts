/**
 * Turns the research files into the seed data the app loads, and refuses anything malformed.
 *   tsx scripts/merge-research.ts <folder with the research JSON>
 * Also writes the small color table the browser uses to draw bottles.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { baseCatalog } from "@/db/seed/catalog";
import { CLOSENESS } from "@/domain/dupes";
import { CONCENTRATIONS, SEGMENTS } from "@/domain/labels";
import { slugify } from "@/domain/matchup";
import { groupOf, isNote, NOTE_GROUP_NAMES, type Note, type NoteGroup } from "@/domain/notes";

const folder = process.argv[2];
const read = (name: string) => {
  const file = path.join(folder, name);
  if (!existsSync(file)) { console.warn(`Missing ${name}`); return null; }
  return JSON.parse(readFileSync(file, "utf8"));
};

const layer = z.array(z.string().refine(isNote)).max(5).transform((notes) => [...new Set(notes)] as Note[]);
const record = z.object({
  slug: z.string(), top: layer, heart: layer, base: layer,
  priceUsd: z.number().int().positive().nullable(), sizeMl: z.number().positive().nullable(), source: z.url(),
});
const extra = record.extend({
  name: z.string(), brand: z.string(), segment: z.enum(SEGMENTS), concentration: z.enum(CONCENTRATIONS), inCatalog: z.boolean(),
});
const dupe = z.object({
  original: z.string(), dupe: z.string(), closeness: z.enum(CLOSENESS), difference: z.string().max(200).nullable(), sources: z.array(z.url()).min(1).max(3),
});

/** A second, skeptical look at each pair. It can fix a price or a label, or throw the pair out. */
const price = z.tuple([z.number().positive().nullable(), z.number().positive().nullable()]).nullable();
const verdict = z.object({
  original: z.string(), dupe: z.string(), verdict: z.enum(["keep", "change", "drop"]), closeness: z.enum(CLOSENESS),
  originalPrice: price, dupePrice: price, sources: z.array(z.url()).max(3),
});

const notes = new Map<string, z.infer<typeof record>>();
const additions = new Map<string, z.infer<typeof extra>>();
const pairs = new Map<string, z.infer<typeof dupe>>();
const known = new Set(baseCatalog.map((entry) => entry.slug));
const problems: string[] = [];

for (const name of ["notes-designer-a.json", "notes-designer-b.json", "notes-niche.json"]) {
  for (const row of read(name) ?? []) {
    const parsed = record.safeParse(row);
    if (parsed.success) notes.set(parsed.data.slug, parsed.data);
    else problems.push(`${name} ${row.slug}: ${parsed.error.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`).join("; ")}`);
  }
}
for (const name of ["dupes-a.json", "dupes-b.json"]) {
  const file = read(name);
  for (const row of file?.fragrances ?? []) {
    const parsed = extra.safeParse(row);
    if (!parsed.success) { problems.push(`${name} ${row.slug}: ${parsed.error.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`).join("; ")}`); continue; }
    const { slug } = parsed.data;
    if (!notes.has(slug)) notes.set(slug, parsed.data);
    if (known.has(slug) || additions.has(slug)) continue;
    const short = { "Eau de Cologne": "edc", "Eau de Toilette": "edt", "Eau de Parfum": "edp", Parfum: "parfum", "Extrait de Parfum": "extrait", "Perfume Oil": "oil" }[parsed.data.concentration];
    const right = `${slugify(`${parsed.data.brand} ${parsed.data.name}`)}-${short}`;
    if (right !== slug) problems.push(`${name}: slug ${slug} should be ${right}`);
    additions.set(slug, parsed.data);
  }
  for (const row of file?.dupes ?? []) {
    const parsed = dupe.safeParse(row);
    if (!parsed.success) { problems.push(`${name} ${row.original} > ${row.dupe}: ${parsed.error.issues[0].message}`); continue; }
    const key = `${parsed.data.original}>${parsed.data.dupe}`;
    if (!pairs.has(key)) pairs.set(key, parsed.data);
  }
}
const judged = new Map<string, z.infer<typeof verdict>>();
for (const name of ["verdict-1.json", "verdict-2.json", "verdict-3.json"]) {
  for (const row of read(name) ?? []) {
    const parsed = verdict.safeParse(row);
    if (parsed.success) judged.set(`${parsed.data.original}>${parsed.data.dupe}`, parsed.data);
    else problems.push(`${name} ${row.original} > ${row.dupe}: ${parsed.error.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`).join("; ")}`);
  }
}
for (const [key, check] of judged) {
  const pair = pairs.get(key);
  if (!pair) { problems.push(`Verdict for unknown pair ${key}`); continue; }
  if (check.verdict === "drop") { pairs.delete(key); continue; }
  pair.closeness = check.closeness;
  if (check.sources.length > 0) pair.sources = check.sources;
  for (const [slug, checked] of [[check.original, check.originalPrice], [check.dupe, check.dupePrice]] as const) {
    const row = notes.get(slug);
    if (row && checked && checked[0] && checked[1]) Object.assign(row, { priceUsd: Math.round(checked[0]), sizeMl: checked[1] });
  }
}
// A scent that was only added as half of a rejected pair has no reason to stay.
const paired = new Set([...pairs.values()].flatMap(({ original, dupe: copy }) => [original, copy]));
for (const slug of additions.keys()) if (!paired.has(slug)) { additions.delete(slug); notes.delete(slug); }
for (const { original, dupe: copy } of pairs.values()) {
  for (const slug of [original, copy]) if (!known.has(slug) && !additions.has(slug)) problems.push(`Dupe uses unknown ${slug}`);
}
for (const slug of notes.keys()) if (!known.has(slug) && !additions.has(slug)) problems.push(`Notes for unknown ${slug}`);

const sorted = <T,>(map: Map<string, T>) => [...map].sort(([a], [b]) => (a < b ? -1 : 1)).map(([, value]) => value);
const lines = (rows: unknown[]) => `[\n${rows.map((row) => JSON.stringify(row)).join(",\n")}\n]\n`;
writeFileSync("src/db/seed/notes.json", lines(sorted(notes).map(({ slug, top, heart, base, priceUsd, sizeMl, source }) => ({ slug, top, heart, base, priceUsd: sizeMl ? priceUsd : null, sizeMl: priceUsd ? sizeMl : null, source }))));
writeFileSync("src/db/seed/additions.json", lines(sorted(additions).map(({ slug, name, brand, segment, concentration }) => ({ slug, name, brand, segment, concentration }))));
writeFileSync("src/db/seed/dupes.json", lines(sorted(pairs)));

// Woods, musk and amber are in nearly everything, so a plain count would paint the whole catalog brown.
// Dividing by how common each group is lets the unusual side of a scent choose its color.
const LAYER = { top: 1, heart: 1.3, base: 1 } as const;
const strength = (row: { top: Note[]; heart: Note[]; base: Note[] }) => {
  const points = Object.fromEntries(NOTE_GROUP_NAMES.map((group) => [group, 0])) as Record<NoteGroup, number>;
  for (const place of ["top", "heart", "base"] as const) for (const note of row[place]) points[groupOf(note)] += LAYER[place];
  const total = Object.values(points).reduce((sum, value) => sum + value, 0) || 1;
  for (const group of NOTE_GROUP_NAMES) points[group] /= total;
  return points;
};
const all = [...notes.values()].map((row) => ({ slug: row.slug, points: strength(row) }));
const average = Object.fromEntries(NOTE_GROUP_NAMES.map((group) => [group, all.reduce((sum, { points }) => sum + points[group], 0) / all.length])) as Record<NoteGroup, number>;
const table = all.filter(({ points }) => Object.values(points).some(Boolean)).map(({ slug, points }) => {
  const order = [...NOTE_GROUP_NAMES].sort((a, b) => points[b] / average[b] ** 0.8 - points[a] / average[a] ** 0.8);
  return [slug, [order[0], points[order[1]] ? order[1] : order[0]]] as const;
}).sort(([a], [b]) => (a < b ? -1 : 1));
writeFileSync("src/domain/scentGroups.generated.ts", `// Written by scripts/merge-research.ts from the notes. Don't edit by hand.
import type { NoteGroup } from "./notes";

/** The two sides of each scent that set it apart, strongest first. */
export const SCENT_GROUPS: Record<string, [NoteGroup, NoteGroup]> = {
${table.map(([slug, [first, second]]) => `  "${slug}": ["${first}", "${second}"],`).join("\n")}
};
`);

const missing = baseCatalog.filter((entry) => !notes.has(entry.slug)).map((entry) => entry.slug);
console.log(`${notes.size} notes, ${additions.size} new fragrances, ${pairs.size} dupes. No notes for ${missing.length}: ${missing.join(", ")}`);
console.log(Object.entries(Object.groupBy(table, ([, [first]]) => first)).map(([group, rows]) => `${group} ${rows!.length}`).join(", "));
if (problems.length) { console.error(problems.join("\n")); process.exitCode = 1; }
