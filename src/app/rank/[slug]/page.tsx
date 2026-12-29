import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RankFlow } from "@/components/RankFlow";
import { getDb } from "@/db/client";
import { listCollection } from "@/server/collection";
import { findFragrance } from "@/server/fragrances";
import { currentRanking } from "@/server/ranking";
import { toScent } from "@/server/scent";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Rank a fragrance" };

export default async function RankPage({ params, searchParams }: PageProps<"/rank/[slug]">) {
  const user = await requireUser();
  const { slug } = await params;
  const { again } = await searchParams;
  const fragrance = await findFragrance(getDb(), slug, user.id);
  if (!fragrance) notFound();

  const [collection, last] = await Promise.all([listCollection(getDb(), user.id), currentRanking(getDb(), user.id)]);
  // "Rank it again" on the item just ranked should ask again, not show the old result.
  const resume = last?.slug === slug && (last.status === "active" || !again) ? last : null;
  const list = collection.map(({ fragranceId, slug, name, brand, concentration, reaction }) => ({ fragranceId, slug, name, brand, concentration, reaction }));
  const label = collection.find((entry) => entry.slug === slug)?.label ?? null;

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6">
      <RankFlow key={slug} scent={toScent(fragrance)} startLabel={label} list={list} resume={resume} />
    </div>
  );
}
