import { and, eq } from "drizzle-orm";
import type { Database } from "@/db/client";
import { collectionItem, fragrance, rankingSession, type UndoRecord } from "@/db/schema";
import { canBeRanked } from "@/domain/labels";
import {
  CHOICES, findInGroups, insertAt, REACTIONS, replay, votesFrom, without, type Choice, type Reaction,
} from "@/domain/ranking";
import { findItem } from "./collection";
import { UserError } from "./errors";
import { requireFragrance } from "./fragrances";
import { clearPlace, lockList, readGroups, saveGroup, type Db } from "./lists";
import { deleteVote, findVote, saveVote } from "./votes";

type Session = typeof rankingSession.$inferSelect;

export interface RankingState {
  slug: string;
  reaction: Reaction;
  group: string[];
  choices: Choice[];
  status: "active" | "placed";
}

async function readSession(db: Db, userId: string): Promise<Session | null> {
  const [found] = await db.select().from(rankingSession).where(eq(rankingSession.userId, userId));
  return found ?? null;
}

async function toState(db: Db, session: Session): Promise<RankingState> {
  const [scent] = await db.select({ slug: fragrance.slug }).from(fragrance).where(eq(fragrance.id, session.fragranceId));
  const { reaction, group, choices, status } = session;
  return { slug: scent.slug, reaction, group, choices, status };
}

/** What the person was last ranking, so they can pick it up again after closing the page. */
export async function currentRanking(db: Db, userId: string): Promise<RankingState | null> {
  const session = await readSession(db, userId);
  return session && toState(db, session);
}

/** The new fragrance's own group, without itself. When re-ranking, it's still on the list. */
async function groupWithout(db: Db, userId: string, reaction: Reaction, fragranceId: string) {
  return without((await readGroups(db, userId))[reaction], fragranceId);
}

/**
 * Starts ranking or re-ranking. A re-ranked item keeps its old place until the new
 * one is found, so closing the page halfway never loses anything.
 */
export async function startRanking(db: Database, userId: string, slug: string, reaction: Reaction): Promise<RankingState> {
  if (!REACTIONS.includes(reaction)) throw new UserError("Pick how you felt about it first.");
  return db.transaction(async (tx) => {
    await lockList(tx, userId);
    const scent = await requireFragrance(tx, slug, userId);
    const item = await findItem(tx, userId, scent.id);
    if (!item) throw new UserError("Add this fragrance to your collection first.");
    if (!canBeRanked(item.label)) throw new UserError("Try it first, then rank it.");

    const session: Session = {
      userId,
      fragranceId: scent.id,
      reaction,
      group: await groupWithout(tx, userId, reaction, scent.id),
      choices: [],
      status: "active",
      undo: null,
    };
    await tx.insert(rankingSession).values(session)
      .onConflictDoUpdate({ target: rankingSession.userId, set: session });
    return toState(tx, await finishIfPlaced(tx, session));
  });
}

/**
 * `step` is how many answers the page had when the person tapped. A double tap or a
 * second tab sends an old step, which is ignored instead of answering the next question.
 */
export async function answerRanking(
  db: Database, userId: string, answer: { slug: string; step: number; choice: Choice },
): Promise<RankingState> {
  if (!CHOICES.includes(answer.choice)) throw new UserError("Pick one of the two.");
  return db.transaction(async (tx) => {
    await lockList(tx, userId);
    let session = await readSession(tx, userId);
    if (!session || (await toState(tx, session)).slug !== answer.slug) {
      throw new UserError("This ranking was replaced by a newer one. Start it again.");
    }
    if (session.status === "placed" || session.choices.length !== answer.step) return toState(tx, session);

    const group = await groupWithout(tx, userId, session.reaction, session.fragranceId);
    const listChanged = group.join() !== session.group.join();
    // Old answers describe positions that have moved, so asking again is the only safe option.
    session = listChanged
      ? { ...session, group, choices: [] }
      : { ...session, choices: [...session.choices, answer.choice] };
    await tx.update(rankingSession).set(session).where(eq(rankingSession.userId, userId));
    return toState(tx, await finishIfPlaced(tx, session));
  });
}

async function finishIfPlaced(tx: Db, session: Session): Promise<Session> {
  const placement = replay(session.group.length, session.choices);
  if (placement.status !== "placed") return session;
  const { userId, fragranceId, reaction } = session;

  const groups = await readGroups(tx, userId);
  const previousPlace = findInGroups(groups, fragranceId);
  const previousRankedAt = (await findItem(tx, userId, fragranceId))?.rankedAt?.toISOString() ?? null;
  if (previousPlace && previousPlace.reaction !== reaction) {
    await saveGroup(tx, userId, previousPlace.reaction, without(groups[previousPlace.reaction], fragranceId));
  }
  await saveGroup(tx, userId, reaction, insertAt(session.group, fragranceId, placement.index));
  await setRankedAt(tx, userId, fragranceId, new Date());

  // Votes are saved only now, so a canceled ranking leaves no trace.
  const previousVotes: UndoRecord["previousVotes"] = [];
  for (const vote of votesFrom(fragranceId, session.group, session.choices)) {
    const opponentId = vote.winnerId === fragranceId ? vote.loserId : vote.winnerId;
    previousVotes.push({ opponentId, winnerId: await findVote(tx, userId, fragranceId, opponentId) });
    await saveVote(tx, userId, vote);
  }

  const finished: Session = { ...session, status: "placed", undo: { previousPlace, previousRankedAt, previousVotes } };
  await tx.update(rankingSession).set(finished).where(eq(rankingSession.userId, userId));
  return finished;
}

/**
 * Takes back the last answer. If that answer had finished the ranking, the old place
 * and the old votes come back too. Returns null when there was no answer to take back,
 * which means "ask for the first reaction again".
 */
export async function undoRanking(db: Database, userId: string, slug: string): Promise<RankingState | null> {
  return db.transaction(async (tx) => {
    await lockList(tx, userId);
    const session = await readSession(tx, userId);
    if (!session || (await toState(tx, session)).slug !== slug) throw new UserError("There's nothing to undo.");

    if (session.status === "placed") await restore(tx, session);
    if (session.choices.length === 0) {
      await tx.delete(rankingSession).where(eq(rankingSession.userId, userId));
      return null;
    }
    const group = await groupWithout(tx, userId, session.reaction, session.fragranceId);
    const reopened: Session = {
      ...session,
      status: "active",
      undo: null,
      group,
      choices: group.join() === session.group.join() ? session.choices.slice(0, -1) : [],
    };
    await tx.update(rankingSession).set(reopened).where(eq(rankingSession.userId, userId));
    return toState(tx, reopened);
  });
}

async function restore(tx: Db, session: Session) {
  const { userId, fragranceId, undo } = session;
  const groups = await readGroups(tx, userId);
  const place = findInGroups(groups, fragranceId);
  if (place) {
    groups[place.reaction] = without(groups[place.reaction], fragranceId);
    await clearPlace(tx, userId, fragranceId);
    await saveGroup(tx, userId, place.reaction, groups[place.reaction]);
  }
  if (undo?.previousPlace) {
    const { reaction, index } = undo.previousPlace;
    await saveGroup(tx, userId, reaction, insertAt(groups[reaction], fragranceId, index));
    if (undo.previousRankedAt) await setRankedAt(tx, userId, fragranceId, new Date(undo.previousRankedAt));
  }
  const written = new Map(
    votesFrom(fragranceId, session.group, session.choices).map((vote) => [
      vote.winnerId === fragranceId ? vote.loserId : vote.winnerId, vote.winnerId,
    ]),
  );
  for (const { opponentId, winnerId } of undo?.previousVotes ?? []) {
    // A vote changed since then on a matchup page is newer, so it stays.
    if ((await findVote(tx, userId, fragranceId, opponentId)) !== written.get(opponentId)) continue;
    if (winnerId === null) await deleteVote(tx, userId, fragranceId, opponentId);
    else await saveVote(tx, userId, { winnerId, loserId: winnerId === fragranceId ? opponentId : fragranceId });
  }
}

async function setRankedAt(tx: Db, userId: string, fragranceId: string, rankedAt: Date) {
  await tx.update(collectionItem).set({ rankedAt })
    .where(and(eq(collectionItem.userId, userId), eq(collectionItem.fragranceId, fragranceId)));
}

/** Stop without changing the list. */
export async function cancelRanking(db: Db, userId: string) {
  await db.delete(rankingSession)
    .where(and(eq(rankingSession.userId, userId), eq(rankingSession.status, "active")));
}
