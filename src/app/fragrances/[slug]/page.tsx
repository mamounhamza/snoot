import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Bottle } from "@/components/Bottle";
import { MatchupRow } from "@/components/MatchupRow";
import { affiliateLinksFor } from "@/config/affiliates";
import { getDb } from "@/db/client";
import { capitalize, LABEL_TEXT, SEGMENT_TEXT } from "@/domain/labels";
import { findItem } from "@/server/collection";
import { findFragrance, listFragrances } from "@/server/fragrances";
import { currentUser } from "@/server/session";
import { decidedMatchups } from "@/server/votes";

const loadFragrance = cache(async (slug: string) => (await findFragrance(getDb(), slug, null)) ?? notFound());

export async function generateMetadata({ params }: PageProps<"/fragrances/[slug]">): Promise<Metadata> {
  const fragrance = await loadFragrance((await params).slug);
  const title = `${fragrance.brand} ${fragrance.name}${fragrance.concentration ? ` ${fragrance.concentration}` : ""}`;
  const description = `See how owners rank ${fragrance.brand} ${fragrance.name} against other fragrances.`;
  const url = `/fragrances/${fragrance.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

const SUGGESTIONS = 4;

export default async function FragrancePage({ params }: PageProps<"/fragrances/[slug]">) {
  const fragrance = await loadFragrance((await params).slug);
  const user = await currentUser();
  const [item, decided, all] = await Promise.all([
    user && findItem(getDb(), user.id, fragrance.id),
    decidedMatchups(getDb(), fragrance.id, 10),
    listFragrances(getDb(), null),
  ]);
  const decidedSlugs = new Set(decided.flatMap(({ a, b }) => [a.slug, b.slug]));
  const similar = all
    .filter((other) => other.id !== fragrance.id && !decidedSlugs.has(other.slug) && other.families.some((family) => fragrance.families.includes(family)))
    .slice(0, SUGGESTIONS);
  const shops = affiliateLinksFor(fragrance.slug);
  const facts = [
    ["Strength", fragrance.concentration],
    ["House", fragrance.segment && SEGMENT_TEXT[fragrance.segment]],
    ["Scent family", fragrance.families.map(capitalize).join(", ")],
    ["Often worn in", fragrance.seasons.map(capitalize).join(", ")],
  ].filter(([, value]) => value);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6">
      <div className="text-center"><Bottle slug={fragrance.slug} height={230} className="mx-auto" /></div>
      <div className="plank" aria-hidden="true" />
      <h1 className="mt-8 text-4xl sm:text-5xl">{fragrance.name}</h1>
      <p className="mt-2 text-lg text-smoke">{fragrance.brand}</p>
      <div className="mt-6">
        {item
          ? <Link href={`/collection/${fragrance.slug}`} className="btn btn-line">{LABEL_TEXT[item.label]}, open in your collection</Link>
          : <Link href={user ? `/rank/${fragrance.slug}` : "/try"} className="btn btn-lamp">{user ? "Add to my collection" : "Start ranking"}</Link>}
      </div>
      <dl className="mt-8 border-t border-plank">
        {facts.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-6 border-b border-plank py-3"><dt className="text-smoke">{term}</dt><dd className="text-right">{value}</dd></div>
        ))}
      </dl>
      {fragrance.needsReview && <p className="mt-3 text-sm text-smoke">We’re still checking some of these details.</p>}
      {shops.length > 0 && (
        <section aria-labelledby="shops" className="mt-10">
          <h2 id="shops" className="mb-3 text-2xl">Where to buy</h2>
          <ul className="grid gap-2">
            {shops.map((shop) => (
              <li key={shop.url} className="flex flex-wrap items-center gap-x-3">
                <a href={shop.url} rel="sponsored nofollow noopener" target="_blank" className="link">{shop.retailer}</a>
                <span className="text-sm text-smoke">We may earn a commission</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="matchups" className="mt-12">
        <h2 id="matchups" className="mb-3 text-2xl">Matchups</h2>
        {decided.length === 0 && <p className="mb-4 text-smoke">Not enough votes yet for a result.</p>}
        <ul className="divide-y divide-plank border-y border-plank">
          {decided.map((matchup) => <MatchupRow key={`${matchup.a.slug}-${matchup.b.slug}`} {...matchup} />)}
          {similar.map((other) => <MatchupRow key={other.slug} a={fragrance} b={other} result={null} />)}
        </ul>
        <Link href="/matchups" className="link mt-2">Compare it with another</Link>
      </section>
    </div>
  );
}
