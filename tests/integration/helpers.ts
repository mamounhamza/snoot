import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import type { Database } from "@/db/client";
import * as schema from "@/db/schema";
import { runMigrations, seedCatalog } from "@/db/setup";
import type { Label } from "@/domain/labels";
import type { Choice, Reaction } from "@/domain/ranking";
import { setLabel } from "@/server/collection";
import { readGroups } from "@/server/lists";
import { answerRanking, startRanking } from "@/server/ranking";

/** A fresh in-memory database, never the one the app uses. */
export async function createTestDb() {
  const client = new PGlite();
  await runMigrations(client);
  const db = drizzle(client, { schema }) as unknown as Database;
  await seedCatalog(db);
  return { db, close: () => client.close() };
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
