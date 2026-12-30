import { notFound, permanentRedirect } from "next/navigation";
import { getDb } from "@/db/client";
import { matchupSlug, parseMatchupSlug } from "@/domain/matchup";
import { findFragrance } from "@/server/fragrances";
import { PREVIEW_SIZE, previewImage } from "@/server/images";

export const size = PREVIEW_SIZE;
export const contentType = "image/png";
export const alt = "Two fragrances side by side";

/** No result in the picture, because apps keep old copies long after the votes change. */
export default async function Image({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const slugs = parseMatchupSlug(pair) ?? notFound();
  // One picture per pair, whichever way round it was typed.
  if (matchupSlug(...slugs) !== pair) permanentRedirect(`/matchups/${matchupSlug(...slugs)}/opengraph-image`);
  const [a, b] = await Promise.all(slugs.map((slug) => findFragrance(getDb(), slug, null)));
  if (!a || !b) notFound();
  return previewImage({ title: `${a.name} or ${b.name}?`, note: "Which do you like more?", bottles: [a.slug, b.slug] });
}
