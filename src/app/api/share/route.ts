import type { NextRequest } from "next/server";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { parseYear } from "@/domain/wear";
import { listCollection } from "@/server/collection";
import { UserError } from "@/server/errors";
import { topListImage, yearImage } from "@/server/images";
import { limitAction } from "@/server/limits";
import { readOwnProfile } from "@/server/profiles";
import { currentUser } from "@/server/session";
import { readYear } from "@/server/wears";

/** Always draws the signed-in person's own list, so there is no id to guess. */
export async function GET(request: NextRequest) {
  const user = await currentUser();
  if (!user) return new Response("Sign in first.", { status: 401 });
  try {
    await limitAction(getDb(), user.id, "share");
  } catch (error) {
    if (error instanceof UserError) return new Response(error.message, { status: 429 });
    throw error;
  }
  const format = request.nextUrl.searchParams.get("format") === "square" ? "square" : "story";

  const yearText = request.nextUrl.searchParams.get("year");
  if (yearText !== null) {
    const year = parseYear(yearText, new Date().toISOString().slice(0, 10));
    const recap = year === null ? null : await readYear(getDb(), user.id, year);
    if (!recap?.recap) return new Response("Log 10 days in that year first.", { status: 404 });
    return yearImage(user.name, { year: recap.year, daysLogged: recap.daysLogged, grid: recap.grid, mostWorn: recap.recap.mostWorn }, format);
  }

  const top = (await listCollection(getDb(), user.id))
    .filter((entry) => entry.rank !== null).sort((a, b) => a.rank! - b.rank!).slice(0, 5)
    .map(({ slug, name, brand, score }) => ({ slug, name, brand, score: score! }));
  if (top.length === 0) return new Response("Rank a fragrance first.", { status: 404 });
  const profile = await readOwnProfile(getDb(), user.id);
  const link = profile?.isPublic ? `${new URL(app.url).host}/u/${profile.handle}` : null;
  return topListImage(user.name, top, format, link);
}
