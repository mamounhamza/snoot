import { closeSync, mkdirSync, openSync, readFileSync, rmSync, writeSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

/**
 * The rest of the app depends on this general Postgres type, not on PGlite.
 * Moving to hosted Postgres means changing only this file.
 */
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

export const DATABASE_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.DATABASE_DIR ?? "data/dev");

const lockPath = (folder: string) => `${folder}.lock`;

/** Two processes writing to one PGlite folder would corrupt it, so the first one leaves a lock. */
function lockFolder(folder: string) {
  mkdirSync(folder, { recursive: true });
  const lockFile = lockPath(folder);
  try {
    const file = openSync(lockFile, "wx");
    writeSync(file, String(process.pid));
    closeSync(file);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    const owner = Number(readFileSync(lockFile, "utf8"));
    if (owner === process.pid) return;
    if (isRunning(owner)) {
      throw new Error(`The database is in use by process ${owner}. Stop the app first, then try again.`);
    }
    // The owner crashed without cleaning up.
    rmSync(lockFile, { force: true });
    lockFolder(folder);
    return;
  }
  process.once("exit", () => rmSync(lockFile, { force: true }));
}

function isRunning(pid: number): boolean {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

// Stored on globalThis because hot reload re-runs this file, and a second connection would break PGlite.
const shared = globalThis as typeof globalThis & { sharedDatabase?: { db: Database; client: PGlite } };

function open() {
  if (!shared.sharedDatabase) {
    lockFolder(DATABASE_DIR);
    const client = new PGlite(DATABASE_DIR);
    shared.sharedDatabase = { client, db: drizzle(client, { schema }) as unknown as Database };
  }
  return shared.sharedDatabase;
}

/** Opened on first use, never on import, so `next build` doesn't need a database. */
export function getDb(): Database {
  return open().db;
}

export async function closeDb() {
  if (!shared.sharedDatabase) return;
  await shared.sharedDatabase.client.close();
  shared.sharedDatabase = undefined;
  rmSync(lockPath(DATABASE_DIR), { force: true });
}

export function getClient(): PGlite {
  return open().client;
}
