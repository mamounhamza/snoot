import { and, count, desc, eq, gte, inArray, isNotNull, ne, sql } from "drizzle-orm";
import { collectionItem, follow, fragrance, goodNose, passedScent, profile, user, wear } from "@/db/schema";
import type { Scent } from "@/components/ScentName";
import { lovedByThem, tasteMatch, type Match, type Tally } from "@/domain/match";
import { scoreAt, type Reaction } from "@/domain/ranking";
import { UserError } from "./errors";
import { requireFragrance } from "./fragrances";
import { limitAction } from "./limits";
import type { Db } from "./lists";
import { handleInput } from "./profiles";

/**
 * Everything between people. One rule covers all of it: both sides need a public page. Turning the
 * page off hides someone from every list here at once, and turning it on again brings them back.
 */
export interface Person { id: string; handle: string; name: string }

const personColumns = { id: user.id, handle: profile.handle, name: user.name };

async function ownPage(db: Db, userId: string): Promise<Person> {
  const [own] = await db.select(personColumns).from(profile).innerJoin(user, eq(user.id, profile.userId))
    .where(and(eq(profile.userId, userId), eq(profile.isPublic, true)));
  if (!own) throw new UserError("Turn on your public page first, so people can see who follows them.");
  return own;
}

async function personAt(db: Db, handle: string): Promise<Person> {
  const [found] = await db.select(personColumns).from(profile).innerJoin(user, eq(user.id, profile.userId))
    .where(and(eq(profile.handle, handle), eq(profile.isPublic, true)));
  // The same answer for a private page and a missing one, so neither can be told apart.
  if (!found) throw new UserError("Nobody has a public page with that name.");
  return found;
}

/** Takes a link name or the whole link, because the link is what people send each other. */
export function handleFrom(input: unknown): string {
  const text = typeof input === "string" ? input.trim() : "";
  return handleInput.parse(/\/u\/([^/?#\s]+)/.exec(text)?.[1] ?? text.replace(/^@/, ""));
}

const MAX_FOLLOWING = 500;

export async function followPerson(db: Db, userId: string, input: unknown): Promise<string> {
  await limitAction(db, userId, "social");
  await ownPage(db, userId);
  const person = await personAt(db, handleFrom(input));
  if (person.id === userId) throw new UserError("That’s you. Add a friend instead.");
  const [{ following }] = await db.select({ following: count() }).from(follow).where(eq(follow.userId, userId));
  if (following >= MAX_FOLLOWING) throw new UserError(`You can follow up to ${MAX_FOLLOWING} people.`);
  await db.insert(follow).values({ userId, followedId: person.id }).onConflictDoNothing();
  return person.handle;
}

export async function unfollowPerson(db: Db, userId: string, handle: unknown) {
  const [person] = await db.select({ id: profile.userId }).from(profile).where(eq(profile.handle, handleFrom(handle)));
  if (person) await db.delete(follow).where(and(eq(follow.userId, userId), eq(follow.followedId, person.id)));
}

/** Makes someone stop following you. They can still open your page by its link while it's on. */
export async function removeFollower(db: Db, userId: string, handle: unknown) {
  const [person] = await db.select({ id: profile.userId }).from(profile).where(eq(profile.handle, handleFrom(handle)));
  if (person) await db.delete(follow).where(and(eq(follow.userId, person.id), eq(follow.followedId, userId)));
}

/** Who this person follows and who follows them, public pages only. */
export async function readCircle(db: Db, userId: string): Promise<{ following: Person[]; followers: Person[] }> {
  const [following, followers] = await Promise.all([
    db.select(personColumns).from(follow).innerJoin(user, eq(user.id, follow.followedId)).innerJoin(profile, eq(profile.userId, follow.followedId))
      .where(and(eq(follow.userId, userId), eq(profile.isPublic, true))).orderBy(desc(follow.createdAt)),
    db.select(personColumns).from(follow).innerJoin(user, eq(user.id, follow.userId)).innerJoin(profile, eq(profile.userId, follow.userId))
      .where(and(eq(follow.followedId, userId), eq(profile.isPublic, true))).orderBy(desc(follow.createdAt)),
  ]);
  return { following, followers };
}

/** Friends follow each other. Without a page of your own you have none. */
export async function listFriends(db: Db, userId: string): Promise<Person[]> {
  const { following, followers } = await readCircle(db, userId);
  const back = new Set(followers.map(({ id }) => id));
  return following.filter(({ id }) => back.has(id));
}

export interface Placed extends Scent { userId: string; fragranceId: string; reaction: Reaction; score: number; rankedAt: Date }

/** What these people ranked, newest first. Scores count unapproved scents too, exactly like on their own list, but never show them. */
async function placedBy(db: Db, people: readonly string[], options: { fragranceId?: string; limit?: number } = {}): Promise<Placed[]> {
  if (people.length === 0) return [];
  const ranked = db.select({
    userId: collectionItem.userId, fragranceId: collectionItem.fragranceId, reaction: collectionItem.reaction,
    position: collectionItem.position, rankedAt: sql<string>`coalesce(${collectionItem.rankedAt}, ${collectionItem.createdAt})`.as("placed_at"),
    size: sql<number>`count(*) over (partition by ${collectionItem.userId}, ${collectionItem.reaction})`.mapWith(Number).as("group_size"),
  }).from(collectionItem).where(and(inArray(collectionItem.userId, [...people]), isNotNull(collectionItem.position))).as("ranked");
  const query = db.select({
    userId: ranked.userId, fragranceId: ranked.fragranceId, reaction: ranked.reaction, position: ranked.position, size: ranked.size, rankedAt: ranked.rankedAt,
    slug: fragrance.slug, name: fragrance.name, brand: fragrance.brand, concentration: fragrance.concentration,
  }).from(ranked).innerJoin(fragrance, eq(fragrance.id, ranked.fragranceId))
    .where(and(eq(fragrance.status, "approved"), options.fragranceId ? eq(ranked.fragranceId, options.fragranceId) : undefined))
    .orderBy(desc(ranked.rankedAt), fragrance.slug);
  const rows = await (options.limit ? query.limit(options.limit) : query);
  return rows.map(({ position, size, reaction, rankedAt, ...row }) => ({
    ...row, reaction: reaction!, score: scoreAt(reaction!, position!, size), rankedAt: new Date(rankedAt),
  }));
}

const FEED_SIZE = 40;

export type FeedEvent =
  | { kind: "ranked"; person: Person; scent: Scent; score: number; at: Date; noses: number; liked: boolean }
  | { kind: "wished"; person: Person; scent: Scent; at: Date };

export async function readFeed(db: Db, userId: string): Promise<FeedEvent[]> {
  const { following } = await readCircle(db, userId);
  const people = new Map(following.map((person) => [person.id, person]));
  const ids = [...people.keys()];
  if (ids.length === 0) return [];

  const [ranked, wished] = await Promise.all([
    placedBy(db, ids, { limit: FEED_SIZE }),
    db.select({ userId: collectionItem.userId, at: collectionItem.createdAt, slug: fragrance.slug, name: fragrance.name, brand: fragrance.brand, concentration: fragrance.concentration })
      .from(collectionItem).innerJoin(fragrance, eq(fragrance.id, collectionItem.fragranceId)).innerJoin(profile, eq(profile.userId, collectionItem.userId))
      .where(and(inArray(collectionItem.userId, ids), eq(collectionItem.label, "want"), eq(profile.showWishlist, true), eq(fragrance.status, "approved")))
      .orderBy(desc(collectionItem.createdAt)).limit(FEED_SIZE),
  ]);
  const noses = ranked.length === 0 ? [] : await db.select({ from: goodNose.userId, to: goodNose.rankedById, fragranceId: goodNose.fragranceId })
    .from(goodNose).where(and(inArray(goodNose.rankedById, ids), inArray(goodNose.fragranceId, ranked.map((row) => row.fragranceId))));

  const events: FeedEvent[] = [
    ...ranked.map(({ userId: by, fragranceId, slug, name, brand, concentration, score, rankedAt }): FeedEvent => {
      const given = noses.filter((nose) => nose.to === by && nose.fragranceId === fragranceId);
      return {
        kind: "ranked", person: people.get(by)!, scent: { slug, name, brand, concentration }, score, at: rankedAt,
        noses: given.length, liked: given.some(({ from }) => from === userId),
      };
    }),
    ...wished.map(({ userId: by, at, ...scent }): FeedEvent => ({ kind: "wished", person: people.get(by)!, scent, at })),
  ];
  return events.sort((a, b) => b.at.getTime() - a.at.getTime()).slice(0, FEED_SIZE);
}

/** The latest wear of each person who shares their wear log, within the last week. */
export async function wornLately(db: Db, userId: string, today: string): Promise<{ person: Person; scent: Scent; wornOn: string }[]> {
  const { following } = await readCircle(db, userId);
  if (following.length === 0) return [];
  const since = new Date(Date.parse(today) - 6 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const rows = await db.selectDistinctOn([wear.userId], { userId: wear.userId, wornOn: wear.wornOn, slug: fragrance.slug, name: fragrance.name, brand: fragrance.brand, concentration: fragrance.concentration })
    .from(wear).innerJoin(fragrance, eq(fragrance.id, wear.fragranceId)).innerJoin(profile, eq(profile.userId, wear.userId))
    .where(and(inArray(wear.userId, following.map(({ id }) => id)), eq(profile.showWears, true), eq(fragrance.status, "approved"), gte(wear.wornOn, since)))
    .orderBy(wear.userId, desc(wear.wornOn));
  const people = new Map(following.map((person) => [person.id, person]));
  return rows.map(({ userId: by, wornOn, ...scent }) => ({ person: people.get(by)!, scent, wornOn })).sort((a, b) => b.wornOn.localeCompare(a.wornOn));
}

/** Likes one ranking, or takes the like back. */
export async function giveGoodNose(db: Db, userId: string, handle: string, slug: string, given: boolean) {
  await limitAction(db, userId, "social");
  await ownPage(db, userId);
  const person = await personAt(db, handleFrom(handle));
  const scent = await requireFragrance(db, slug, null);
  if (!given) {
    await db.delete(goodNose).where(and(eq(goodNose.userId, userId), eq(goodNose.rankedById, person.id), eq(goodNose.fragranceId, scent.id)));
    return;
  }
  if (person.id === userId) throw new UserError("You can’t say that to yourself.");
  const [followed] = await db.select({ id: follow.followedId }).from(follow).where(and(eq(follow.userId, userId), eq(follow.followedId, person.id)));
  if (!followed) throw new UserError("Follow them first.");
  if ((await placedBy(db, [person.id], { fragranceId: scent.id })).length === 0) throw new UserError("They took that one off their list.");
  await db.insert(goodNose).values({ userId, rankedById: person.id, fragranceId: scent.id }).onConflictDoNothing();
}

const MAX_WAITING = 20;

export async function passScentOn(db: Db, userId: string, handle: string, slug: string) {
  await limitAction(db, userId, "pass");
  await ownPage(db, userId);
  const person = await personAt(db, handleFrom(handle));
  if (!(await listFriends(db, userId)).some(({ id }) => id === person.id)) throw new UserError("You can pass scents to people who follow you back.");
  const scent = await requireFragrance(db, slug, null);
  const [{ waiting }] = await db.select({ waiting: count() }).from(passedScent).where(and(eq(passedScent.userId, userId), eq(passedScent.toId, person.id)));
  if (waiting >= MAX_WAITING) throw new UserError(`${person.name} has ${MAX_WAITING} from you waiting already.`);
  await db.insert(passedScent).values({ userId, toId: person.id, fragranceId: scent.id }).onConflictDoNothing();
}

/** The receiver's button. Saving to the wishlist and "not for me" both end here. */
export async function clearPassed(db: Db, userId: string, handle: string, slug: string) {
  const [from] = await db.select({ id: profile.userId }).from(profile).where(eq(profile.handle, handleFrom(handle)));
  const [scent] = await db.select({ id: fragrance.id }).from(fragrance).where(eq(fragrance.slug, slug));
  if (from && scent) await db.delete(passedScent).where(and(eq(passedScent.toId, userId), eq(passedScent.userId, from.id), eq(passedScent.fragranceId, scent.id)));
}

export async function readPassed(db: Db, userId: string): Promise<{ person: Person; scent: Scent }[]> {
  const friends = new Map((await listFriends(db, userId)).map((person) => [person.id, person]));
  if (friends.size === 0) return [];
  const rows = await db.select({ from: passedScent.userId, slug: fragrance.slug, name: fragrance.name, brand: fragrance.brand, concentration: fragrance.concentration })
    .from(passedScent).innerJoin(fragrance, eq(fragrance.id, passedScent.fragranceId))
    .where(and(eq(passedScent.toId, userId), inArray(passedScent.userId, [...friends.keys()]), eq(fragrance.status, "approved")))
    .orderBy(desc(passedScent.createdAt)).limit(MAX_WAITING);
  return rows.map(({ from, ...scent }) => ({ person: friends.get(from)!, scent }));
}

/** Who liked your rankings lately. */
export async function readNoses(db: Db, userId: string): Promise<{ person: Person; scent: Scent; at: Date }[]> {
  const rows = await db.select({ ...personColumns, at: goodNose.createdAt, slug: fragrance.slug, scentName: fragrance.name, brand: fragrance.brand, concentration: fragrance.concentration })
    .from(goodNose).innerJoin(user, eq(user.id, goodNose.userId)).innerJoin(profile, eq(profile.userId, goodNose.userId))
    .innerJoin(fragrance, eq(fragrance.id, goodNose.fragranceId))
    .where(and(eq(goodNose.rankedById, userId), eq(profile.isPublic, true), eq(fragrance.status, "approved")))
    .orderBy(desc(goodNose.createdAt)).limit(5);
  return rows.map(({ id, handle, name, at, slug, scentName, brand, concentration }) => ({ person: { id, handle, name }, scent: { slug, name: scentName, brand, concentration }, at }));
}

/** What the people you follow gave one scent, best first. */
export async function friendScores(db: Db, userId: string, fragranceId: string): Promise<{ person: Person; score: number }[]> {
  const { following } = await readCircle(db, userId);
  const people = new Map(following.map((person) => [person.id, person]));
  return (await placedBy(db, [...people.keys()], { fragranceId }))
    .map(({ userId: by, score }) => ({ person: people.get(by)!, score })).sort((a, b) => b.score - a.score);
}

export interface BoardRow extends Tally { person: Person; you: boolean }

/** You and everyone you follow, counted. Nobody else can see your place unless they follow you too. */
export async function readBoard(db: Db, userId: string, now = new Date()): Promise<BoardRow[]> {
  const [{ following }, [me]] = await Promise.all([
    readCircle(db, userId),
    db.select({ id: user.id, name: user.name, handle: sql<string>`coalesce(${profile.handle}, '')` }).from(user).leftJoin(profile, eq(profile.userId, user.id)).where(eq(user.id, userId)),
  ]);
  const people = [me, ...following];
  const placed = await placedBy(db, people.map(({ id }) => id));
  const monthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  return people.map((person) => {
    const own = placed.filter((row) => row.userId === person.id);
    return {
      person, you: person.id === userId, ranked: own.length,
      thisMonth: own.filter(({ rankedAt }) => rankedAt.getTime() >= monthStart).length,
      houses: new Set(own.map(({ brand }) => brand)).size,
    };
  });
}

export async function matchAll(db: Db, userId: string, people: readonly Person[]): Promise<Map<string, Match>> {
  const placed = await placedBy(db, [userId, ...people.map(({ id }) => id)]);
  const mine = placed.filter((row) => row.userId === userId);
  return new Map(people.map(({ id }) => [id, tasteMatch(mine, placed.filter((row) => row.userId === id))]));
}

/** Everything the profile page of someone else needs about the two of you. */
export async function readBetween(db: Db, userId: string, handle: string) {
  const [person] = await db.select(personColumns).from(profile).innerJoin(user, eq(user.id, profile.userId)).where(and(eq(profile.handle, handle), eq(profile.isPublic, true), ne(profile.userId, userId)));
  if (!person) return null;
  const [{ following, followers }, placed, shelf] = await Promise.all([
    readCircle(db, userId),
    placedBy(db, [userId, person.id]),
    db.select({ slug: fragrance.slug }).from(collectionItem).innerJoin(fragrance, eq(fragrance.id, collectionItem.fragranceId)).where(eq(collectionItem.userId, userId)),
  ]);
  const [mine, theirs] = [userId, person.id].map((id) => placed.filter((row) => row.userId === id));
  return {
    follows: following.some(({ id }) => id === person.id),
    followsYou: followers.some(({ id }) => id === person.id),
    match: tasteMatch(mine, theirs),
    tryNext: lovedByThem(theirs, new Set(shelf.map(({ slug }) => slug)), 4),
  };
}
