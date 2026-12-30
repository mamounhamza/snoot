import { closeSync, mkdirSync, openSync, readFileSync, rmSync, writeSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzleServer } from "drizzle-orm/node-postgres";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/pglite";
import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";
import { hideValuesInErrors } from "./safeErrors";
import * as schema from "./schema";

hideValuesInErrors();

/**
 * The rest of the app depends on this general Postgres type. With DATABASE_URL set, a Postgres
 * server is behind it. Without it, PGlite keeps everything in a local folder.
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

interface Open { db: Database; client: PGlite | Pool }

// Stored on globalThis because hot reload re-runs this file, and a second connection would break PGlite.
const shared = globalThis as typeof globalThis & { sharedDatabase?: Open };

/** Each copy of the site keeps few connections and drops idle ones, because a host may run many copies. */
export function openServer(url: string): { db: Database; client: Pool } {
  const client = new Pool({ connectionString: url, max: 5, idleTimeoutMillis: 5_000, connectionTimeoutMillis: 15_000 });
  // An idle connection that the server closes is normal. Without a listener it would stop the whole app.
  const report = (error: Error) => console.error(`Database connection closed: ${error.message}`);
  client.on("error", report);
  // The pool only listens to idle connections, so one that drops during a transaction needs its own listener.
  client.on("connect", (connection) => connection.on("error", report));
  // Vercel pauses a copy of the site between visits. This closes idle connections before that happens.
  if (process.env.VERCEL) attachDatabasePool(client);
  return { client, db: drizzleServer(client, { schema }) as unknown as Database };
}

function openFolder(): Open {
  // On Vercel files don't last, so accounts would vanish without anyone noticing.
  if (process.env.VERCEL) throw new Error("Set DATABASE_URL to the address of a Postgres server.");
  lockFolder(DATABASE_DIR);
  const client = new PGlite(DATABASE_DIR);
  return { client, db: drizzle(client, { schema }) as unknown as Database };
}

function open(): Open {
  shared.sharedDatabase ??= process.env.DATABASE_URL ? openServer(process.env.DATABASE_URL) : openFolder();
  return shared.sharedDatabase;
}

/** Opened on first use, never on import, so `next build` doesn't need a database. */
export function getDb(): Database {
  return open().db;
}

export async function closeDb() {
  const { client } = shared.sharedDatabase ?? {};
  if (!client) return;
  shared.sharedDatabase = undefined;
  if (client instanceof Pool) return client.end();
  await client.close();
  rmSync(lockPath(DATABASE_DIR), { force: true });
}

export function getClient(): PGlite | Pool {
  return open().client;
}
