/** Empties the browser-test database. The folder name is fixed, so it can never empty another one. */
import { rmSync } from "node:fs";

process.env.DATABASE_DIR = "data/e2e";
rmSync("data/e2e", { recursive: true, force: true });

const { closeDb, getClient, getDb } = await import("@/db/client");
const { runMigrations, seedCatalog } = await import("@/db/setup");
await runMigrations(getClient());
await seedCatalog(getDb());
await closeDb();
