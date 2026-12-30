import type { MetadataRoute } from "next";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { listHouses } from "@/domain/houses";
import { matchupSlug } from "@/domain/matchup";
import { listDupes } from "@/server/dupes";
import { listFragrances } from "@/server/fragrances";
import { decidedMatchups } from "@/server/votes";

// Made on request, so the build doesn't need a database.
export const dynamic = "force-dynamic";

/** Lists only matchups with a public result and scents with a known dupe. The others ask not to be indexed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [fragrances, matchups, dupes] = await Promise.all([listFragrances(getDb(), null), decidedMatchups(getDb()), listDupes(getDb())]);
  return [
    "/find", "/welcome", "/dupes", "/ask", "/fragrances", "/houses", "/matchups", "/privacy", "/terms",
    ...new Set(dupes.map(({ original }) => `/dupes/${original.slug}`)),
    ...fragrances.map(({ slug }) => `/fragrances/${slug}`),
    ...listHouses(fragrances).map(({ slug }) => `/houses/${slug}`),
    ...matchups.map(({ a, b }) => `/matchups/${matchupSlug(a.slug, b.slug)}`),
  ].map((path) => ({ url: `${app.url}${path}` }));
}
