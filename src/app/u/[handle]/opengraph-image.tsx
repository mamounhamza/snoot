import { notFound } from "next/navigation";
import { getDb } from "@/db/client";
import { PREVIEW_SIZE, previewImage } from "@/server/images";
import { readPublicProfile } from "@/server/profiles";

export const size = PREVIEW_SIZE;
export const contentType = "image/png";
export const alt = "A ranked fragrance list";

export default async function Image({ params }: { params: Promise<{ handle: string }> }) {
  const profile = (await readPublicProfile(getDb(), (await params).handle)) ?? notFound();
  return previewImage({
    title: `${profile.name}'s fragrances`,
    note: `${profile.entries.length} ranked`,
    bottles: profile.entries.slice(0, 3).map((entry) => entry.slug),
    // Never cached, so turning the public page off takes effect at once.
    isPrivate: true,
  });
}
