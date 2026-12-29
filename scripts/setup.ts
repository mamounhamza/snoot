/** First-time setup, safe to run again: creates .env, updates the tables and loads the catalog. */
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { closeDb, DATABASE_DIR, getClient, getDb } from "@/db/client";
import { runMigrations, seedCatalog } from "@/db/setup";

if (!existsSync(".env")) {
  const example = readFileSync(".env.example", "utf8");
  writeFileSync(".env", example.replace(/^BETTER_AUTH_SECRET=.*$/m, `BETTER_AUTH_SECRET=${randomBytes(32).toString("base64url")}`), { mode: 0o600 });
  console.log("Created .env with a new secret.");
}
await runMigrations(getClient());
await seedCatalog(getDb());
await closeDb();
console.log(`Database ready in ${DATABASE_DIR}`);
