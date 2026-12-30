import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { profile, user } from "@/db/schema";
import type { PublicEntry } from "@/domain/compareLists";
import { listCollection } from "./collection";
import type { Scent } from "@/components/ScentName";
import { UserError } from "./errors";
import type { Db } from "./lists";
import { listWears } from "./wears";

export const handleInput = z.string().trim().toLowerCase()
  .min(3, "Use at least 3 characters.").max(24, "Use 24 characters or fewer.")
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use letters, numbers and single dashes.");

export interface OwnProfile { handle: string; isPublic: boolean; showWishlist: boolean; showWears: boolean }

const ownColumns = { handle: profile.handle, isPublic: profile.isPublic, showWishlist: profile.showWishlist, showWears: profile.showWears };

export async function readOwnProfile(db: Db, userId: string): Promise<OwnProfile | null> {
  const [own] = await db.select(ownColumns).from(profile).where(eq(profile.userId, userId));
  return own ?? null;
}

export async function publishProfile(db: Db, userId: string, input: unknown): Promise<OwnProfile> {
  const handle = handleInput.parse(input);
  const [taken] = await db.select({ userId: profile.userId }).from(profile)
    .where(and(eq(profile.handle, handle), ne(profile.userId, userId)));
  if (taken) throw new UserError("That link name is taken. Try another.");
  const [saved] = await db.insert(profile).values({ userId, handle, isPublic: true })
    .onConflictDoUpdate({ target: profile.userId, set: { handle, isPublic: true } })
    .returning(ownColumns);
  return saved;
}

export async function hideProfile(db: Db, userId: string) {
  await db.update(profile).set({ isPublic: false }).where(eq(profile.userId, userId));
}

const sharingInput = z.object({ showWishlist: z.boolean(), showWears: z.boolean() });

/** The two extras someone can add to their public page. */
export async function saveSharing(db: Db, userId: string, input: unknown) {
  await db.update(profile).set(sharingInput.parse(input)).where(eq(profile.userId, userId));
}

export interface PublicProfile {
  handle: string;
  name: string;
  entries: PublicEntry[];
  /** Null when the owner doesn't share it, which is different from an empty one. */
  wishlist: Scent[] | null;
  wears: (Scent & { wornOn: string })[] | null;
}

const WEARS_SHOWN = 8;

/**
 * Builds the public view field by field instead of removing private ones, so a new
 * private column can't leak by being forgotten here. Private and missing profiles
 * both return null, so nobody can tell them apart.
 */
export async function readPublicProfile(db: Db, handle: string): Promise<PublicProfile | null> {
  const [found] = await db.select({ userId: profile.userId, handle: profile.handle, name: user.name, showWishlist: profile.showWishlist, showWears: profile.showWears })
    .from(profile).innerJoin(user, eq(user.id, profile.userId))
    .where(and(eq(profile.handle, handle), eq(profile.isPublic, true)));
  if (!found) return null;

  const collection = await listCollection(db, found.userId);
  const entries = collection
    .filter((entry) => entry.rank !== null && entry.inCatalog)
    .sort((a, b) => a.rank! - b.rank!)
    .map(({ slug, name, brand, concentration, reaction, score }, index) => ({
      slug, name, brand, concentration, reaction: reaction!, score: score!, rank: index + 1,
    }));
  const wishlist = found.showWishlist
    ? collection.filter((entry) => entry.label === "want" && entry.inCatalog).map(({ slug, name, brand, concentration }) => ({ slug, name, brand, concentration }))
    : null;
  const shown = new Map(collection.filter((entry) => entry.inCatalog).map(({ fragranceId, slug, name, brand, concentration }) => [fragranceId, { slug, name, brand, concentration }]));
  const wears = found.showWears
    ? (await listWears(db, found.userId)).flatMap(({ fragranceId, wornOn }) => (shown.has(fragranceId) ? [{ ...shown.get(fragranceId)!, wornOn }] : [])).slice(0, WEARS_SHOWN)
    : null;
  return { handle: found.handle, name: found.name, entries, wishlist, wears };
}
