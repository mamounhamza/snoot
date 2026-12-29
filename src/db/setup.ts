import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import type { PGlite } from "@electric-sql/pglite";
import type { Database } from "./client";
import { catalog, seedDupes } from "./seed/catalog";
import { dupe, fragrance } from "./schema";

export async function runMigrations(client: PGlite) {
  await migrate(drizzle(client), { migrationsFolder: "drizzle" });
}

/** Safe to run again: existing entries are updated by slug, so ids and votes survive. */
export async function seedCatalog(db: Database) {
  for (const { reviewNote, ...entry } of catalog) {
    const values = { ...entry, needsReview: reviewNote !== null, status: "approved" as const };
    await db.insert(fragrance)
      .values({ id: `cat_${entry.slug}`, ...values })
      .onConflictDoUpdate({ target: fragrance.slug, set: values });
  }

  // Replaced as a whole, so a pair removed from the seed also leaves the site.
  await db.transaction(async (tx) => {
    await tx.delete(dupe);
    for (const { original, dupe: copy, ...rest } of seedDupes) {
      await tx.insert(dupe).values({ originalId: `cat_${original}`, dupeId: `cat_${copy}`, ...rest });
    }
  });
}
