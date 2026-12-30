/** Empties the browser-test database. The folder name is fixed, so it can never empty another one. */
import { rmSync } from "node:fs";

process.env.DATABASE_DIR = "data/e2e";
// Always the local folder, even when a database server is set up.
process.env.DATABASE_URL = "";
rmSync("data/e2e", { recursive: true, force: true });
rmSync("data/e2e-mail", { recursive: true, force: true });

const { closeDb, getClient, getDb } = await import("@/db/client");
const { runMigrations, seedCatalog } = await import("@/db/setup");
await runMigrations(getClient());
await seedCatalog(getDb());
await closeDb();
