import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Bottle } from "@/components/Bottle";
import { LayersWell } from "@/components/LayersWell";
import { WearToday } from "@/components/WearToday";
import { ItemEditor } from "@/components/ItemEditor";
import { WearCost } from "@/components/WearCost";
import { getDb } from "@/db/client";
import { canBeRanked, wasBought } from "@/domain/labels";
import { fieldOf } from "@/domain/palette";
import { formatScore, REACTION_TEXT } from "@/domain/ranking";
import { findItem, listCollection } from "@/server/collection";
import { findFragrance } from "@/server/fragrances";
import { layersOnShelf } from "@/server/layers";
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

  const [wears, layering] = await Promise.all([listWears(getDb(), user.id), layersOnShelf(getDb(), user.id, fragrance)]);
  const days = wears.filter((wear) => wear.fragranceId === fragrance.id).map((wear) => wear.wornOn);

  return (
    <div className="pb-20">
      <header style={{ background: fieldOf(slug) }}>
        <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-6 md:min-h-[540px] md:flex-row md:items-end md:justify-between md:gap-8 md:px-8">
          <div className="min-w-0 md:pb-12">
            {entry.score !== null && (
              <p className="font-display text-[clamp(8rem,42vw,11rem)] leading-[0.85] md:text-[clamp(11rem,19vw,16rem)]">
                <span className="sr-only">Score </span>{formatScore(entry.score)}
              </p>
            )}
            <h1 className={`mt-4 ${entry.score === null ? "text-[clamp(2.5rem,14vw,3.75rem)] md:text-8xl" : "text-5xl md:text-6xl"}`}>{fragrance.name}</h1>
            <p className="mt-2">{fragrance.brand}{fragrance.concentration && `, ${fragrance.concentration}`}</p>
            {entry.reaction && <p className="mt-1 font-semibold">Number {entry.rank}. {REACTION_TEXT[entry.reaction]}.</p>}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              {canBeRanked(item.label) && <WearToday slug={slug} days={days} />}
              {fragrance.status === "approved"
                ? <Link href={`/fragrances/${slug}`} className="link">What owners say</Link>
                : <p>Waiting for review. Only you can see this fragrance.</p>}
            </div>
          </div>
          <span className="rise pointer-events-none mt-2 block self-end md:mt-0 md:flex-none"><Bottle eager slug={slug} height={500} className="h-[340px] w-auto md:h-[clamp(360px,38vw,500px)]" /></span>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-6xl gap-x-12 px-4 md:px-8 lg:grid-cols-[1fr_23rem]">
        <div className="mt-8 md:mt-14 lg:order-last"><LayersWell name={fragrance.name} {...layering} /></div>
        <div className="min-w-0">
        {wasBought(item.label) && <WearCost pricePaidCents={item.pricePaidCents} wears={days.length} usedUp={item.label === "used_up"} />}
        <ItemEditor key={item.label} slug={slug} name={fragrance.name} label={item.label} ranked={entry.rank !== null}
          details={{
            notes: item.notes ?? "",
            price: item.pricePaidCents === null ? "" : (item.pricePaidCents / 100).toFixed(2).replace(/\.00$/, ""),
            seasons: item.seasons,
            occasions: item.occasions,
          }} />
        </div>
      </div>
    </div>
  );
}
