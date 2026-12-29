import { and, count, desc, eq, inArray, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { Database } from "@/db/client";
import { collectionItem, fragrance, matchupVote } from "@/db/schema";
import { MIN_PUBLIC_VOTES } from "@/config/app";
import { isOwned, OWNED_LABELS } from "@/domain/labels";
import { matchupResult, pairKey, sortPair, type MatchupResult } from "@/domain/matchup";
import { contradicts, findInGroups, moveAbove, REACTIONS, type DirectChoice, type Reaction } from "@/domain/ranking";
import { findItem } from "./collection";
import { UserError } from "./errors";
import { requireFragrance } from "./fragrances";
import { limitAction } from "./limits";
import { lockList, readGroups, saveGroup, type Db } from "./lists";

function pairIs(userId: string, a: string, b: string) {
  const [lowId, highId] = sortPair(a, b);
  return and(eq(matchupVote.userId, userId), eq(matchupVote.lowId, lowId), eq(matchupVote.highId, highId));
}

export async function findVote(db: Db, userId: string, a: string, b: string): Promise<string | null> {
  const [vote] = await db.select({ winnerId: matchupVote.winnerId }).from(matchupVote).where(pairIs(userId, a, b));
  return vote?.winnerId ?? null;
}

export async function saveVote(db: Db, userId: string, { winnerId, loserId }: DirectChoice) {
  const [lowId, highId] = sortPair(winnerId, loserId);
  await db.insert(matchupVote).values({ userId, lowId, highId, winnerId })
    .onConflictDoUpdate({
      target: [matchupVote.userId, matchupVote.lowId, matchupVote.highId],
      set: { winnerId, votedAt: new Date() },
    });
}

export async function deleteVote(db: Db, userId: string, a: string, b: string) {
  await db.delete(matchupVote).where(pairIs(userId, a, b));
}

const lowItem = alias(collectionItem, "low_item");
const highItem = alias(collectionItem, "high_item");

/**
 * The one place that decides which votes count. Joining to both shelves on every read
 * means a vote stops counting the moment either label changes, with nothing to keep in sync.
 */
function eligibleVotes(db: Db) {
  return db.select({
    lowId: matchupVote.lowId,
    highId: matchupVote.highId,
    lowVotes: count(sql`case when ${matchupVote.winnerId} = ${matchupVote.lowId} then 1 end`).as("low_votes"),
    total: count().as("total"),
  })
    .from(matchupVote)
    .innerJoin(lowItem, and(
      eq(lowItem.userId, matchupVote.userId), eq(lowItem.fragranceId, matchupVote.lowId), inArray(lowItem.label, [...OWNED_LABELS]),
    ))
    .innerJoin(highItem, and(
      eq(highItem.userId, matchupVote.userId), eq(highItem.fragranceId, matchupVote.highId), inArray(highItem.label, [...OWNED_LABELS]),
    ))
    .groupBy(matchupVote.lowId, matchupVote.highId)
    .$dynamic();
}

export async function publicResult(db: Db, idA: string, idB: string): Promise<MatchupResult> {
  const [lowId, highId] = sortPair(idA, idB);
  const [row] = await eligibleVotes(db).where(and(eq(matchupVote.lowId, lowId), eq(matchupVote.highId, highId)));
  if (!row) return matchupResult(0, 0);
  const votesA = idA === lowId ? row.lowVotes : row.total - row.lowVotes;
  return matchupResult(votesA, row.total - votesA);
}

export interface RankingOffer { winner: string; loser: string; joins: Reaction | null }

/** A vote from a matchup page. It never touches the list; it only reports when the two disagree. */
export async function voteOnMatchup(db: Database, userId: string, winnerSlug: string, loserSlug: string): Promise<RankingOffer | null> {
  if (winnerSlug === loserSlug) throw new UserError("Pick two different fragrances.");
  await limitAction(db, userId, "vote");
  return db.transaction(async (tx) => {
    await lockList(tx, userId);
    const winner = await requireFragrance(tx, winnerSlug, userId);
    const loser = await requireFragrance(tx, loserSlug, userId);
    for (const scent of [winner, loser]) {
      const item = await findItem(tx, userId, scent.id);
      if (!item || !isOwned(item.label)) throw new UserError(`Only owners vote. Add ${scent.name} as a bottle, decant or sample first.`);
    }
    const choice = { winnerId: winner.id, loserId: loser.id };
    await saveVote(tx, userId, choice);
    const groups = await readGroups(tx, userId);
    if (!contradicts(groups, choice)) return null;
    const from = findInGroups(groups, winner.id)!.reaction;
    const to = findInGroups(groups, loser.id)!.reaction;
    return { winner: winner.name, loser: loser.name, joins: from === to ? null : to };
  });
}

/** The person accepted the offer: make the list agree with the vote they already cast. */
export async function applyVoteToRanking(db: Database, userId: string, slugA: string, slugB: string) {
  await db.transaction(async (tx) => {
    await lockList(tx, userId);
    const a = await requireFragrance(tx, slugA, userId);
    const b = await requireFragrance(tx, slugB, userId);
    const winnerId = await findVote(tx, userId, a.id, b.id);
    if (!winnerId) throw new UserError("Vote on this matchup first.");
    const next = moveAbove(await readGroups(tx, userId), { winnerId, loserId: winnerId === a.id ? b.id : a.id });
    for (const reaction of REACTIONS) await saveGroup(tx, userId, reaction, next[reaction]);
  });
}

/** Matchups with a public result, most votes first. */
export async function decidedMatchups(db: Db, fragranceId?: string, limit = 1000) {
  const low = alias(fragrance, "low");
  const high = alias(fragrance, "high");
  const decided = eligibleVotes(db)
    .where(fragranceId ? or(eq(matchupVote.lowId, fragranceId), eq(matchupVote.highId, fragranceId)) : undefined)
    .having(sql`count(*) >= ${MIN_PUBLIC_VOTES}`)
    .as("decided");
  const rows = await db.select({
    a: { slug: low.slug, name: low.name, brand: low.brand },
    b: { slug: high.slug, name: high.name, brand: high.brand },
    lowVotes: decided.lowVotes,
    total: decided.total,
  })
    .from(decided)
    .innerJoin(low, and(eq(low.id, decided.lowId), eq(low.status, "approved")))
    .innerJoin(high, and(eq(high.id, decided.highId), eq(high.status, "approved")))
    .orderBy(desc(decided.total))
    .limit(limit);
  return rows.map(({ a, b, lowVotes, total }) => ({ a, b, result: matchupResult(lowVotes, total - lowVotes) }));
}

export async function votedPairs(db: Db, userId: string): Promise<Set<string>> {
  const rows = await db.select({ lowId: matchupVote.lowId, highId: matchupVote.highId })
    .from(matchupVote).where(eq(matchupVote.userId, userId));
  return new Set(rows.map((row) => pairKey(row.lowId, row.highId)));
}
