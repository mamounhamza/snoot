/** Writes DATA_REVIEW.md from the seed catalog, so the two can't disagree. */
import { writeFileSync } from "node:fs";
import { catalog } from "@/db/seed/catalog";
import { drawings } from "@/domain/bottles";
import facts from "@/domain/bottles/facts.json" with { type: "json" };

const uncertain = catalog.filter((entry) => entry.reviewNote);

const names = new Map(catalog.map((entry) => [entry.slug, `${entry.brand} ${entry.name}`]));
const noNotes = catalog.filter(({ notes }) => notes.top.length + notes.heart.length + notes.base.length === 0);
const unchecked = catalog.filter((entry) => !entry.sourceUrl);
const guessedDrawings = Object.entries(drawings).filter(([, drawing]) => !drawing.sure);
const guessedFacts = Object.entries(facts).filter(([, bottle]) => !bottle.sure);

writeFileSync("DATA_REVIEW.md", `# Data to review

The catalog has ${catalog.length} entries. None were copied from a site, and **none were checked against a brand's own page**.

- **${catalog.length - unchecked.length} have notes or a price found through web searches**, each with a link to where. Those came from search result summaries, perfume databases and shops, and prices are rough. Most flankers (\`flankersA.json\` to \`flankersC.json\`) rest on a single site.
- **${unchecked.length} come from general knowledge only.** They have no price and no source link, and the app says their notes are unchecked.
- **${noNotes.length} have no notes**, because nobody was sure enough to write them down.

After checking an entry, fix it in \`src/db/seed/catalog.ts\`, \`popular.json\`, \`private.json\` or the \`flankers\` files, clear its review note, then run \`npm run data:colors\`, \`npm run data:review\` and \`npm run setup\`.

## Needs review (${uncertain.length})

| Fragrance | Concentration | What to check | Slug |
|---|---|---|---|
${uncertain.map((entry) => `| ${entry.brand} ${entry.name} | ${entry.concentration} | ${entry.reviewNote} | \`${entry.slug}\` |`).join("\n")}

## Bottles drawn from a guess (${guessedDrawings.length + guessedFacts.length})

Every bottle is a drawing. For the ones below, some part of the bottle (often the cap) could be wrong. Compare them with the real thing before a public launch.

### Drawn one by one

${guessedDrawings.map(([slug, drawing]) => `- ${names.get(slug)}${drawing.note ? `: ${drawing.note}` : ""}`).join("\n")}

### Built from a few facts

${guessedFacts.map(([slug]) => names.get(slug)).join(", ") || "None."}

## No notes (${noNotes.length})

${noNotes.map((entry) => `${entry.brand} ${entry.name}`).join(", ") || "None."}

## Also worth knowing

- Seasons are common opinion, not facts from the brands. The app labels them "often worn in".
- Occasions are blank for the whole catalog. People add their own.
- Brands rename and reformulate fragrances, so concentrations can go out of date.
`);
console.log(`DATA_REVIEW.md lists ${uncertain.length} of ${catalog.length} entries.`);
