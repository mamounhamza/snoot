import { and, asc, eq, isNotNull, sql } from "drizzle-orm";
import type { Database } from "@/db/client";
import { collectionItem, user } from "@/db/schema";
import { emptyGroups, type RankedGroups, type Reaction } from "@/domain/ranking";

/** Works with both the database and an open transaction. */
export type Db = Database | Parameters<Parameters<Database["transaction"]>[0]>[0];

/**
 * Every change to a list starts here. Locking the person's row makes two open tabs
 * take turns, so they can't both rewrite the same positions.
 */
export async function lockList(tx: Db, userId: string) {
  await tx.select({ id: user.id }).from(user).where(eq(user.id, userId)).for("update");
}

export async function readGroups(db: Db, userId: string): Promise<RankedGroups> {
  const rows = await db
    .select({ id: collectionItem.fragranceId, reaction: collectionItem.reaction })
    .from(collectionItem)
    .where(and(eq(collectionItem.userId, userId), isNotNull(collectionItem.position)))
    .orderBy(asc(collectionItem.position));
  const groups = emptyGroups();
  for (const row of rows) groups[row.reaction!].push(row.id);
  return groups;
}

/** Rewrites the whole group in one statement, so positions are always 0, 1, 2 with no gaps. */
export async function saveGroup(tx: Db, userId: string, reaction: Reaction, ids: string[]) {
  if (ids.length === 0) return;
  const order = sql.join(ids.map((id, position) => sql`(${id}::text, ${position}::int)`), sql`, `);
  await tx.execute(sql`
    update collection_item as item
    set reaction = ${reaction}, position = ordered.position, ranked_at = coalesce(item.ranked_at, now())
    from (values ${order}) as ordered(fragrance_id, position)
    where item.user_id = ${userId} and item.fragrance_id = ordered.fragrance_id`);
}

export async function clearPlace(tx: Db, userId: string, fragranceId: string) {
  await tx.update(collectionItem)
    .set({ reaction: null, position: null, rankedAt: null })
    .where(and(eq(collectionItem.userId, userId), eq(collectionItem.fragranceId, fragranceId)));
}
