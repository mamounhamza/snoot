/**
 * Adds popular scents to the catalog, and refuses anything malformed or already there.
 *   npm run data:popular -- <folder with JSON files>
 * Then run `npm run data:colors`, `npm run data:review` and `npm run setup`.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { catalog } from "@/db/seed/catalog";
import popular from "@/db/seed/popular.json" with { type: "json" };
import facts from "@/domain/bottles/facts.json" with { type: "json" };
import { BODIES, type BottleFacts, CAPS, LABELS } from "@/domain/bottles/described";
import { type Concentration, CONCENTRATIONS, FAMILIES, SEASONS, SEGMENTS } from "@/domain/labels";
import { slugify } from "@/domain/matchup";
import { isNote, type Note } from "@/domain/notes";

const layer = z.array(z.string().refine(isNote)).max(5).transform((notes) => [...new Set(notes)] as Note[]);
const color = z.string().regex(/^#[0-9a-f]{6}$/);
const row = z.object({
  slug: z.string(), name: z.string().min(1).max(80), brand: z.string().min(1).max(60),
  segment: z.enum(SEGMENTS), concentration: z.enum(CONCENTRATIONS),
  top: layer, heart: layer, base: layer,
  families: z.array(z.enum(FAMILIES)).max(2).default([]), seasons: z.array(z.enum(SEASONS)).max(4).default([]),
  unsure: z.string().max(200).nullable().default(null),
  bottle: z.object({
    body: z.enum(BODIES), tall: z.number().min(0.6).max(2.6), glass: color, opaque: z.boolean(), juice: color,
    cap: z.enum(CAPS), capColor: color, label: z.enum(LABELS), labelColor: color, sure: z.boolean(),
  }),
});
type Row = z.infer<typeof row>;

const SHORT: Record<Concentration, string> = { "Eau de Cologne": "edc", "Eau de Toilette": "edt", "Eau de Parfum": "edp", Parfum: "parfum", "Extrait de Parfum": "extrait", "Perfume Oil": "oil" };
const added = new Set(popular.map(({ slug }: { slug: string }) => slug));
const settled = catalog.filter(({ slug }) => !added.has(slug));
const known = new Set(settled.map(({ slug }) => slug));
/** One spelling per house, so "Jo Malone" and "Jo Malone London" can't become two. */
const houses = new Map(settled.map(({ brand }) => [slugify(brand), brand]));
const rows = new Map<string, Row>();
const problems: string[] = [];

const folder = process.argv[2];
for (const file of readdirSync(folder).filter((name) => name.endsWith(".json")).sort()) {
  for (const raw of JSON.parse(readFileSync(path.join(folder, file), "utf8"))) {
    const parsed = row.safeParse(raw);
    const where = `${file} ${raw.slug}`;
    if (!parsed.success) { problems.push(`${where}: ${parsed.error.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`).join("; ")}`); continue; }
    const entry = parsed.data;
    const right = `${slugify(`${entry.brand} ${entry.name}`)}-${SHORT[entry.concentration]}`;
    const house = slugify(entry.brand);
    if (entry.slug !== right) problems.push(`${where}: slug should be ${right}`);
    else if (known.has(right) || rows.has(right)) problems.push(`${where}: already there`);
    else if (houses.has(house) && houses.get(house) !== entry.brand) problems.push(`${where}: house is spelled ${houses.get(house)} elsewhere`);
    else { houses.set(house, entry.brand); rows.set(right, entry); }
  }
}

const sorted = [...rows.values()].sort((a, b) => (a.slug < b.slug ? -1 : 1));
const bottles: Record<string, BottleFacts> = Object.fromEntries(sorted.map(({ slug, bottle }) => [slug, bottle]));
if (sorted.length < popular.length || Object.keys(bottles).length < Object.keys(facts).length) throw new Error(`Only ${sorted.length} rows, fewer than the ${popular.length} we have. Nothing was written.`);

writeFileSync("src/db/seed/popular.json", `[\n${sorted.map(({ slug, name, brand, segment, concentration, families, seasons, unsure, top, heart, base }) =>
  JSON.stringify({ slug, name, brand, segment, concentration, families, seasons, reviewNote: unsure, notes: { top, heart, base } })).join(",\n")}\n]\n`);
writeFileSync("src/domain/bottles/facts.json", `{\n${Object.entries(bottles).map(([slug, bottle]) => `${JSON.stringify(slug)}: ${JSON.stringify(bottle)}`).join(",\n")}\n}\n`);
console.log(`${sorted.length} popular scents, ${sorted.filter(({ top, heart, base }) => top.length + heart.length + base.length === 0).length} without notes, ${sorted.filter(({ bottle }) => !bottle.sure).length} bottles guessed.`);
if (problems.length) { console.error(problems.join("\n")); process.exitCode = 1; }
