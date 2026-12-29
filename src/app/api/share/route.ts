import type { NextRequest } from "next/server";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { listCollection } from "@/server/collection";
import { topListImage } from "@/server/images";
import { readOwnProfile } from "@/server/profiles";
import { currentUser } from "@/server/session";

/** Always draws the signed-in person's own list, so there is no id to guess. */
export async function GET(request: NextRequest) {
  const user = await currentUser();
  if (!user) return new Response("Sign in first.", { status: 401 });
  const top = (await listCollection(getDb(), user.id))
    .filter((entry) => entry.rank !== null).sort((a, b) => a.rank! - b.rank!).slice(0, 5)
    .map(({ slug, name, brand, score }) => ({ slug, name, brand, score: score! }));
  if (top.length === 0) return new Response("Rank a fragrance first.", { status: 404 });
  const profile = await readOwnProfile(getDb(), user.id);
  const link = profile?.isPublic ? `${new URL(app.url).host}/u/${profile.handle}` : null;
  return topListImage(user.name, top, request.nextUrl.searchParams.get("format") === "square" ? "square" : "story", link);
}
