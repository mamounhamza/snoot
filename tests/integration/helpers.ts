import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { Pool } from "pg";
import { openServer, type Database } from "@/db/client";
import * as schema from "@/db/schema";
import { runMigrations, seedCatalog } from "@/db/setup";
import type { Label } from "@/domain/labels";
import type { Choice, Reaction } from "@/domain/ranking";
import { setLabel } from "@/server/collection";
import { readGroups } from "@/server/lists";
import { answerRanking, startRanking } from "@/server/ranking";

/**
 * A fresh in-memory database, never the one the app uses. With TEST_DATABASE_URL set, it's a new,
 * temporary database on that Postgres server instead, because that's what the live site runs on.
 */
export async function createTestDb() {
  const { db, client, close } = process.env.TEST_DATABASE_URL ? await temporaryDatabase(process.env.TEST_DATABASE_URL) : inMemory();
  await runMigrations(client);
  await seedCatalog(db);
  return { db, close };
}

function inMemory() {
  const client = new PGlite();
  return { client, db: drizzle(client, { schema }) as unknown as Database, close: () => client.close() };
}

async function temporaryDatabase(server: string) {
  const name = `test_${crypto.randomUUID().replaceAll("-", "")}`;
  const admin = new Pool({ connectionString: server, max: 1 });
  await admin.query(`create database ${name}`);
  const url = new URL(server);
  url.pathname = `/${name}`;
  const { db, client } = openServer(url.href);
  return {
    db, client,
    close: async () => {
      await client.end();
      await admin.query(`drop database ${name}`);
      await admin.end();
    },
  };
}

let counter = 0;
export async function createUser(db: Database, name = "Test person"): Promise<string> {
  const id = `user_${++counter}`;
  await db.insert(schema.user).values({ id, name, email: `${id}@test.invalid` });
  return id;
}

export const idOf = (slug: string) => `cat_${slug}`;

/** Adds and ranks in one go. Without choices, every comparison goes to the one already listed. */
export async function rank(db: Database, userId: string, slug: string, reaction: Reaction = "loved", choices: Choice[] = [], label: Label = "full_bottle") {
  await setLabel(db, userId, slug, label);
  let state = await startRanking(db, userId, slug, reaction);
  while (state.status === "active") {
    const step = state.choices.length;
    state = await answerRanking(db, userId, { slug, step, choice: choices[step] ?? "opponent" });
  }
  return state;
}

export async function order(db: Database, userId: string, reaction: Reaction = "loved") {
  return (await readGroups(db, userId))[reaction].map((id) => id.replace("cat_", ""));
}
