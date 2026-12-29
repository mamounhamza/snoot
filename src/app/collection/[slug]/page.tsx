import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Bottle } from "@/components/Bottle";
import { WearToday } from "@/components/WearToday";
import { ItemEditor } from "@/components/ItemEditor";
import { getDb } from "@/db/client";
import { canBeRanked } from "@/domain/labels";
import { formatScore, REACTION_TEXT } from "@/domain/ranking";
import { findItem, listCollection } from "@/server/collection";
import { findFragrance } from "@/server/fragrances";
import { requireUser } from "@/server/session";
import { listWears } from "@/server/wears";

export const metadata: Metadata = { title: "Your fragrance" };

export default async function ItemPage({ params }: PageProps<"/collection/[slug]">) {
  const user = await requireUser();
  const { slug } = await params;
  const fragrance = await findFragrance(getDb(), slug, user.id);
  if (!fragrance) notFound();
  const item = await findItem(getDb(), user.id, fragrance.id);
  if (!item) redirect(`/rank/${slug}`);
  const entry = (await listCollection(getDb(), user.id)).find((candidate) => candidate.slug === slug)!;

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6">
      <div className="flex items-end justify-center gap-8 px-2">
        <span className={entry.rank === 1 ? "lit" : ""}><Bottle slug={slug} height={190} /></span>
        {entry.score !== null && (
          <p className="pb-6">
            <span className="block font-display text-6xl font-semibold text-lamp">{formatScore(entry.score)}</span>
            <span className="text-smoke">Number {entry.rank}. {REACTION_TEXT[entry.reaction!]}.</span>
          </p>
        )}
      </div>
      <div className="plank" aria-hidden="true" />
      <h1 className="mt-7 text-4xl">{fragrance.name}</h1>
      <p className="mt-2 text-smoke">{fragrance.brand}{fragrance.concentration && `, ${fragrance.concentration}`}</p>
      {fragrance.status === "approved"
        ? <Link href={`/fragrances/${slug}`} className="link">What owners say</Link>
        : <p className="mt-3 text-patina">Waiting for review. Only you can see this fragrance.</p>}
      {canBeRanked(item.label) && (
        <div className="mt-5">
          <WearToday slug={slug} days={(await listWears(getDb(), user.id)).filter((wear) => wear.fragranceId === fragrance.id).map((wear) => wear.wornOn)} />
        </div>
      )}
      <ItemEditor key={item.label} slug={slug} name={fragrance.name} label={item.label} ranked={entry.rank !== null}
        details={{
          notes: item.notes ?? "",
          price: item.pricePaidCents === null ? "" : (item.pricePaidCents / 100).toFixed(2).replace(/\.00$/, ""),
          seasons: item.seasons,
          occasions: item.occasions,
        }} />
    </div>
  );
}
