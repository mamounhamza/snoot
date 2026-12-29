import { notFound } from "next/navigation";
import { getDb } from "@/db/client";
import { findFragrance } from "@/server/fragrances";
import { PREVIEW_SIZE, previewImage } from "@/server/images";

export const size = PREVIEW_SIZE;
export const contentType = "image/png";
export const alt = "A fragrance and its brand";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const fragrance = (await findFragrance(getDb(), (await params).slug, null)) ?? notFound();
  return previewImage({ title: fragrance.name, note: fragrance.brand, bottles: [fragrance.slug] });
}
