import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { profile, user } from "@/db/schema";
import type { PublicEntry } from "@/domain/compareLists";
import { listCollection } from "./collection";
import { UserError } from "./errors";
import type { Db } from "./lists";

export const handleInput = z.string().trim().toLowerCase()
  .min(3, "Use at least 3 characters.").max(24, "Use 24 characters or fewer.")
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use letters, numbers and single dashes.");

export interface OwnProfile { handle: string; isPublic: boolean }

export async function readOwnProfile(db: Db, userId: string): Promise<OwnProfile | null> {
  const [own] = await db.select({ handle: profile.handle, isPublic: profile.isPublic })
    .from(profile).where(eq(profile.userId, userId));
  return own ?? null;
}

export async function publishProfile(db: Db, userId: string, input: unknown): Promise<OwnProfile> {
  const handle = handleInput.parse(input);
  const [taken] = await db.select({ userId: profile.userId }).from(profile)
    .where(and(eq(profile.handle, handle), ne(profile.userId, userId)));
  if (taken) throw new UserError("That link name is taken. Try another.");
  const [saved] = await db.insert(profile).values({ userId, handle, isPublic: true })
    .onConflictDoUpdate({ target: profile.userId, set: { handle, isPublic: true } })
    .returning({ handle: profile.handle, isPublic: profile.isPublic });
  return saved;
}

export async function hideProfile(db: Db, userId: string) {
  await db.update(profile).set({ isPublic: false }).where(eq(profile.userId, userId));
}

export interface PublicProfile { handle: string; name: string; entries: PublicEntry[] }

/**
 * Builds the public view field by field instead of removing private ones, so a new
 * private column can't leak by being forgotten here. Private and missing profiles
 * both return null, so nobody can tell them apart.
 */
export async function readPublicProfile(db: Db, handle: string): Promise<PublicProfile | null> {
  const [found] = await db.select({ userId: profile.userId, handle: profile.handle, name: user.name })
    .from(profile).innerJoin(user, eq(user.id, profile.userId))
    .where(and(eq(profile.handle, handle), eq(profile.isPublic, true)));
  if (!found) return null;

  const entries = (await listCollection(db, found.userId))
    .filter((entry) => entry.rank !== null && entry.inCatalog)
    .sort((a, b) => a.rank! - b.rank!)
    .map(({ slug, name, brand, concentration, reaction, score }, index) => ({
      slug, name, brand, concentration, reaction: reaction!, score: score!, rank: index + 1,
    }));
  return { handle: found.handle, name: found.name, entries };
}
