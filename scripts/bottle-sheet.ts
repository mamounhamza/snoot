import { writeFileSync } from "node:fs";
import { catalog } from "../src/db/seed/catalog";
import { fieldOf } from "../src/domain/palette";
import { drawPortrait, type Drawings } from "../src/domain/bottles/kit";

/**
 * Puts bottles on one page to look at them side by side.
 * Usage: npx tsx scripts/bottle-sheet.ts <drawings file> <export name> <out.html> [slug ...]
 */
const [file, name, out, ...only] = process.argv.slice(2);
const drawings = ((await import(new URL(file, `file://${process.cwd()}/`).href)) as Record<string, Drawings>)[name];
const slugs = Object.keys(drawings).filter((slug) => !only.length || only.includes(slug));
const known = new Set(catalog.map((item) => item.slug));
for (const slug of slugs) if (!known.has(slug)) console.error(`Not in the catalog: ${slug}`);
writeFileSync(out, `<body style="margin:0;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;font:12px sans-serif">${slugs.map((slug) =>
  `<div style="background:${fieldOf(slug)}"><p style="margin:6px">${slug}${drawings[slug].sure ? "" : " (guess)"}</p><img style="display:block;margin:auto;height:250px" src="data:image/svg+xml,${encodeURIComponent(drawPortrait(drawings[slug].draw()))}"></div>`).join("")}</body>`);
