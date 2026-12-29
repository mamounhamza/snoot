import { notFound } from "next/navigation";
import { getDb } from "@/db/client";
import { listDupes } from "@/server/dupes";
import { findFragrance } from "@/server/fragrances";
import { PREVIEW_SIZE, previewImage } from "@/server/images";

export const size = PREVIEW_SIZE;
export const contentType = "image/png";
export const alt = "A fragrance next to its dupe";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const db = getDb();
  const scent = (await findFragrance(db, (await params).slug, null)) ?? notFound();
  const pairs = await listDupes(db);
  const pair = pairs.find(({ original }) => original.id === scent.id) ?? pairs.find(({ dupe }) => dupe.id === scent.id);
  if (!pair) return previewImage({ title: scent.name, note: "No known dupe yet", bottles: [scent.slug] });
  return previewImage({
    title: `${pair.original.name} or ${pair.dupe.name}?`,
    note: pair.saving === null ? `${pair.original.brand} and ${pair.dupe.brand}` : `The dupe is about ${pair.saving}% less per ml`,
    bottles: [pair.original.slug, pair.dupe.slug],
  });
}
