import { getTableColumns, sql } from "drizzle-orm";
import { drizzle as drizzleServer } from "drizzle-orm/node-postgres";
import { migrate as migrateServer } from "drizzle-orm/node-postgres/migrator";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import type { PGlite } from "@electric-sql/pglite";
import { Pool } from "pg";
import type { Database } from "./client";
import { catalog, seedDupes } from "./seed/catalog";
import { dupe, fragrance } from "./schema";

export async function runMigrations(client: PGlite | Pool) {
  const folder = { migrationsFolder: "drizzle" };
  if (client instanceof Pool) await migrateServer(drizzleServer(client), folder);
  else await migrate(drizzle(client), folder);
}

/** One statement per scent took seconds for a catalog this size. */
const BATCH = 250;

/** Safe to run again: existing entries are updated by slug, so ids and votes survive. */
export async function seedCatalog(db: Database) {
  const rows = catalog.map(({ reviewNote, ...entry }) => ({ id: `cat_${entry.slug}`, ...entry, needsReview: reviewNote !== null, status: "approved" as const }));
  const columns = getTableColumns(fragrance);
  // "excluded" is Postgres's name for the row that could not be inserted because its slug exists.
  const update = Object.fromEntries((Object.keys(rows[0]) as (keyof (typeof rows)[number])[])
    .filter((key) => key !== "id" && key !== "slug")
    .map((key) => [key, sql.raw(`excluded."${columns[key].name}"`)]));
  for (let start = 0; start < rows.length; start += BATCH) {
    await db.insert(fragrance).values(rows.slice(start, start + BATCH)).onConflictDoUpdate({ target: fragrance.slug, set: update });
  }

  // Replaced as a whole, so a pair removed from the seed also leaves the site.
  await db.transaction(async (tx) => {
    await tx.delete(dupe);
    await tx.insert(dupe).values(seedDupes.map(({ original, dupe: copy, ...rest }) => ({ originalId: `cat_${original}`, dupeId: `cat_${copy}`, ...rest })));
  });
}
