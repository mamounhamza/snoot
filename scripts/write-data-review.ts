/** Writes DATA_REVIEW.md from the seed catalog, so the two can't disagree. */
import { writeFileSync } from "node:fs";
import { catalog } from "@/db/seed/catalog";

const uncertain = catalog.filter((entry) => entry.reviewNote);
const blank = catalog.filter((entry) => entry.families.length === 0 && !entry.reviewNote);

writeFileSync("DATA_REVIEW.md", `# Data to review

The ${catalog.length} catalog entries were written from general knowledge. None were copied from a site, and **none were checked against a brand's own page**. The entries below are the ones I was least sure about.

After checking an entry, fix it in \`src/db/seed/catalog.ts\`, remove its \`review\` note, then run \`npm run data:review\` and \`npm run setup\`.

## Needs review (${uncertain.length})

| Fragrance | Concentration | What to check | Slug |
|---|---|---|---|
${uncertain.map((entry) => `| ${entry.brand} ${entry.name} | ${entry.concentration} | ${entry.reviewNote} | \`${entry.slug}\` |`).join("\n")}

## Scent family left blank on purpose (${blank.length})

I wasn't confident enough to pick a family for these, so the app shows none.

${blank.map((entry) => `- ${entry.brand} ${entry.name}`).join("\n")}

## Also worth knowing

- Seasons are common opinion, not facts from the brands. The app labels them "often worn in".
- Occasions are blank for the whole catalog. People add their own.
- Brands rename and reformulate fragrances, so concentrations can go out of date.
`);
console.log(`DATA_REVIEW.md lists ${uncertain.length} of ${catalog.length} entries.`);
