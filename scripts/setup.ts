/**
 * First-time setup, safe to run again: creates .env, updates the tables and loads the catalog.
 *   npm run setup        the local database
 *   npm run setup:live   the live one, whose address is in .env.live
 */
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { closeDb, DATABASE_DIR, getClient, getDb } from "@/db/client";
import { runMigrations, seedCatalog } from "@/db/setup";

const live = process.argv.includes("--live");
if (live && !process.env.DATABASE_URL) {
  console.error("Put DATABASE_URL=<the address from your database host> in a file named .env.live, then run this again.");
  process.exit(1);
}

if (!live && !existsSync(".env")) {
  const example = readFileSync(".env.example", "utf8");
  writeFileSync(".env", example.replace(/^BETTER_AUTH_SECRET=.*$/m, `BETTER_AUTH_SECRET=${randomBytes(32).toString("base64url")}`), { mode: 0o600 });
  console.log("Created .env with a new secret.");
}
await runMigrations(getClient());
await seedCatalog(getDb());
await closeDb();
// Never the address itself, because it holds the password.
console.log(`Database ready ${process.env.DATABASE_URL ? `on ${new URL(process.env.DATABASE_URL).hostname}` : `in ${DATABASE_DIR}`}`);
