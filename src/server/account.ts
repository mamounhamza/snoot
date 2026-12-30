import { and, desc, eq, gt, lt, ne } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { collectionItem, follow, fragrance, goodNose, matchupVote, passedScent, profile, scentList, rateLimit, scentListItem, session, user, verification, wear } from "@/db/schema";
import { LABEL_TEXT } from "@/domain/labels";
import { formatScore } from "@/domain/ranking";
import { toCsv } from "@/domain/csv";
import { listCollection } from "./collection";
import type { Db } from "./lists";

export async function exportAccount(db: Db, userId: string) {
  const [owner] = await db.select({ name: user.name, email: user.email, createdAt: user.createdAt }).from(user).where(eq(user.id, userId));
  const [ownProfile] = await db.select({ handle: profile.handle, isPublic: profile.isPublic, showWishlist: profile.showWishlist, showWears: profile.showWears }).from(profile).where(eq(profile.userId, userId));
  const privateFields = new Map(
    (await db.select().from(collectionItem).where(eq(collectionItem.userId, userId))).map((item) => [item.fragranceId, item]),
  );

  const low = alias(fragrance, "low");
  const high = alias(fragrance, "high");
  const votes = await db.select({ a: low.slug, b: high.slug, winnerId: matchupVote.winnerId, lowId: matchupVote.lowId, votedAt: matchupVote.votedAt })
    .from(matchupVote)
    .innerJoin(low, eq(low.id, matchupVote.lowId))
    .innerJoin(high, eq(high.id, matchupVote.highId))
    .where(eq(matchupVote.userId, userId));

  // People are named by their link, never by email, and only while their page is on.
  const reachable = eq(profile.isPublic, true);

  return {
    account: owner,
    profile: ownProfile ?? null,
    collection: (await listCollection(db, userId)).map((entry) => {
      const item = privateFields.get(entry.fragranceId)!;
      return {
        slug: entry.slug,
        name: entry.name,
        brand: entry.brand,
        concentration: entry.concentration,
        families: entry.families,
        label: entry.label,
        reaction: entry.reaction,
        rank: entry.rank,
        score: entry.score,
        addedAt: entry.addedAt,
        approved: entry.inCatalog,
        // The person's own tags only, not the catalog's.
        mySeasons: item.seasons,
        myOccasions: item.occasions,
        notes: item.notes,
        pricePaid: item.pricePaidCents === null ? null : item.pricePaidCents / 100,
      };
    }),
    // Without the tokens, which would let anyone who finds the file sign in.
    signIns: await db.select({ at: session.createdAt, internetAddress: session.ipAddress, browser: session.userAgent }).from(session).where(eq(session.userId, userId)),
    votes: votes.map(({ a, b, winnerId, lowId, votedAt }) => ({ a, b, winner: winnerId === lowId ? a : b, votedAt })),
    wears: await db.select({ slug: fragrance.slug, wornOn: wear.wornOn }).from(wear)
      .innerJoin(fragrance, eq(fragrance.id, wear.fragranceId)).where(eq(wear.userId, userId)),
    following: await db.select({ handle: profile.handle, since: follow.createdAt }).from(follow)
      .innerJoin(profile, eq(profile.userId, follow.followedId)).where(and(eq(follow.userId, userId), reachable)),
    goodNoses: await db.select({ to: profile.handle, slug: fragrance.slug, at: goodNose.createdAt }).from(goodNose)
      .innerJoin(profile, eq(profile.userId, goodNose.rankedById)).innerJoin(fragrance, eq(fragrance.id, goodNose.fragranceId)).where(and(eq(goodNose.userId, userId), reachable)),
    passedOn: await db.select({ to: profile.handle, slug: fragrance.slug, at: passedScent.createdAt }).from(passedScent)
      .innerJoin(profile, eq(profile.userId, passedScent.toId)).innerJoin(fragrance, eq(fragrance.id, passedScent.fragranceId)).where(and(eq(passedScent.userId, userId), reachable)),
    lists: await db.select({ list: scentList.title, isPublic: scentList.isPublic, slug: fragrance.slug }).from(scentList)
      .leftJoin(scentListItem, eq(scentListItem.listId, scentList.id)).leftJoin(fragrance, eq(fragrance.id, scentListItem.fragranceId)).where(eq(scentList.userId, userId)),
    submissions: await db.select({ brand: fragrance.brand, name: fragrance.name, concentration: fragrance.concentration, status: fragrance.status })
      .from(fragrance).where(eq(fragrance.submittedBy, userId)),
  };
}

export async function exportCsv(db: Db, userId: string): Promise<string> {
  const { collection } = await exportAccount(db, userId);
  return toCsv(
    ["rank", "score", "brand", "name", "concentration", "label", "reaction", "seasons", "occasions", "price_paid", "notes", "added_at"],
    collection.map((item) => [
      item.rank, item.score === null ? null : formatScore(item.score), item.brand, item.name, item.concentration,
      LABEL_TEXT[item.label], item.reaction, item.mySeasons.join(" "), item.myOccasions.join(" "), item.pricePaid, item.notes, item.addedAt,
    ]),
  );
}

/**
 * Runs just before the user row is deleted. The database deletes everything else that
 * belongs to them, but submissions only point to their sender, so unapproved ones go here.
 */
export async function deleteUnapprovedSubmissions(db: Db, userId: string) {
  await db.delete(fragrance).where(and(eq(fragrance.submittedBy, userId), ne(fragrance.status, "approved")));
}

/** Runs at every sign-in. Old sign-ins, links and counts hold internet addresses, so they shouldn't stay forever. */
export async function sweepExpired(db: Db, now = new Date()) {
  await db.delete(session).where(lt(session.expiresAt, now));
  await db.delete(verification).where(lt(verification.expiresAt, now));
  await db.delete(rateLimit).where(lt(rateLimit.lastRequest, now.getTime() - 24 * 60 * 60 * 1000));
}

/** Where someone is signed in, newest first. Never includes the tokens. */
export async function listDevices(db: Db, userId: string, currentId: string) {
  const rows = await db.select({ id: session.id, userAgent: session.userAgent, since: session.createdAt }).from(session)
    .where(and(eq(session.userId, userId), gt(session.expiresAt, new Date()))).orderBy(desc(session.createdAt));
  return rows.map(({ id, userAgent, since }) => ({ name: deviceName(userAgent), since, here: id === currentId }));
}

export function deviceName(userAgent: string | null): string {
  const first = (names: [RegExp, string][]) => names.find(([pattern]) => pattern.test(userAgent ?? ""))?.[1];
  const browser = first([[/Edg/, "Edge"], [/OPR/, "Opera"], [/Firefox|FxiOS/, "Firefox"], [/Chrome|CriOS/, "Chrome"], [/Safari/, "Safari"]]);
  const system = first([[/iPhone/, "iPhone"], [/iPad/, "iPad"], [/Android/, "Android"], [/Windows/, "Windows"], [/Mac OS/, "Mac"], [/Linux/, "Linux"]]);
  return [browser, system].filter(Boolean).join(" on ") || "Unknown device";
}
