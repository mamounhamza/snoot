import { count, eq } from "drizzle-orm";
import { z } from "zod";
import { GUEST_LIMIT } from "@/config/app";
import type { Database } from "@/db/client";
import { collectionItem } from "@/db/schema";
import { canBeRanked, LABELS } from "@/domain/labels";
import { REACTIONS } from "@/domain/ranking";
import { requireFragrance } from "./fragrances";
import { lockList, saveGroup } from "./lists";
import { saveVote } from "./votes";

const slug = z.string().min(1).max(200);

/** What the browser kept for a visitor. It comes from the visitor's device, so none of it is trusted. */
export const guestList = z.object({
  items: z.array(z.object({
    slug,
    label: z.enum(LABELS).refine(canBeRanked),
    reaction: z.enum(REACTIONS),
  })).min(1).max(GUEST_LIMIT),
  votes: z.array(z.object({ winner: slug, loser: slug })).max(GUEST_LIMIT),
}).refine(({ items, votes }) => {
  const slugs = new Set(items.map((item) => item.slug));
  return slugs.size === items.length &&
    votes.every(({ winner, loser }) => winner !== loser && slugs.has(winner) && slugs.has(loser));
}, "The saved list doesn't add up.");

/** Fills a new account from the guest try-out. Does nothing if the account already has a list. */
export async function importGuestList(db: Database, userId: string, input: unknown): Promise<boolean> {
  const { items, votes } = guestList.parse(input);
  return db.transaction(async (tx) => {
    await lockList(tx, userId);
    const [{ existing }] = await tx.select({ existing: count() }).from(collectionItem).where(eq(collectionItem.userId, userId));
    if (existing > 0) return false;

    const ids = new Map<string, string>();
    for (const item of items) {
      const scent = await requireFragrance(tx, item.slug, null);
      ids.set(item.slug, scent.id);
      await tx.insert(collectionItem).values({ id: crypto.randomUUID(), userId, fragranceId: scent.id, label: item.label });
    }
    for (const reaction of REACTIONS) {
      await saveGroup(tx, userId, reaction, items.filter((item) => item.reaction === reaction).map((item) => ids.get(item.slug)!));
    }
    for (const { winner, loser } of votes) {
      await saveVote(tx, userId, { winnerId: ids.get(winner)!, loserId: ids.get(loser)! });
    }
    return true;
  });
}
