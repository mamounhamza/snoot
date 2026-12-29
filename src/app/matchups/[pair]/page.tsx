import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { OnPaper } from "@/components/fragrance/OnPaper";
import { MatchupVote } from "@/components/MatchupVote";
import { getDb } from "@/db/client";
import { isOwned } from "@/domain/labels";
import { matchupSlug, parseMatchupSlug, type MatchupResult } from "@/domain/matchup";
import { fieldPair } from "@/domain/palette";
import { findItem } from "@/server/collection";
import { findFragrance } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { currentUser } from "@/server/session";
import { findVote, publicResult } from "@/server/votes";

/** Shared by the page and its metadata, so both use the same numbers. */
const loadMatchup = cache(async (pair: string) => {
  const slugs = parseMatchupSlug(pair);
  if (!slugs) notFound();
  const [a, b] = await Promise.all(slugs.map((slug) => findFragrance(getDb(), slug, null)));
  if (!a || !b) notFound();
  // One address per pair, so search engines don't see the same page twice.
  const canonical = matchupSlug(a.slug, b.slug);
  if (canonical !== pair) permanentRedirect(`/matchups/${canonical}`);
  return { a, b, canonical, result: await publicResult(getDb(), a.id, b.id) };
});

export async function generateMetadata({ params }: PageProps<"/matchups/[pair]">): Promise<Metadata> {
  const { a, b, canonical, result } = await loadMatchup((await params).pair);
  const title = `${a.brand} ${a.name} vs ${b.brand} ${b.name}`;
  const description = result.status === "ready"
    ? `${result.percentA}% of owners say ${a.name}, ${result.percentB}% say ${b.name}. Based on ${result.total} votes.`
    : `${a.name} or ${b.name}? Vote if you own both.`;
  return {
    title, description,
    alternates: { canonical: `/matchups/${canonical}` },
    openGraph: { title, description, url: `/matchups/${canonical}` },
    robots: { index: result.status === "ready", follow: true },
  };
}

export default async function MatchupPage({ params }: PageProps<"/matchups/[pair]">) {
  const { a, b, result } = await loadMatchup((await params).pair);
  const user = await currentUser();
  const [itemA, itemB, winnerId] = user
    ? await Promise.all([findItem(getDb(), user.id, a.id), findItem(getDb(), user.id, b.id), findVote(getDb(), user.id, a.id, b.id)])
    : [null, null, null];
  const missing = [[a, itemA] as const, [b, itemB] as const].filter(([, item]) => !item || !isOwned(item.label)).map(([scent]) => toScent(scent));

  return (
    <div className="pb-16">
      <h1 className="sr-only">{a.brand} {a.name} vs {b.brand} {b.name}</h1>
      <MatchupVote key={user?.id ?? "guest"} a={toScent(a)} b={toScent(b)} signedIn={user !== null} missing={missing}
        startVote={winnerId === a.id ? "left" : winnerId === b.id ? "right" : null} />
      <section aria-labelledby="owners" className="mt-14">
        <h2 id="owners" className="mx-auto max-w-6xl px-4 text-5xl md:px-8 md:text-7xl">What owners say</h2>
        <Result a={a} b={b} result={result} />
      </section>
      <OnPaper a={a} b={b} />
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap gap-x-8 px-4 md:px-8">
        <Link href={`/fragrances/${a.slug}`} className="link">About {a.name}</Link>
        <Link href={`/fragrances/${b.slug}`} className="link">About {b.name}</Link>
      </div>
    </div>
  );
}

interface Named { slug: string; name: string }

function Result({ a, b, result }: { a: Named; b: Named; result: MatchupResult }) {
  if (result.status === "waiting") {
    return (
      <p className="mx-auto mt-4 max-w-6xl px-4 text-lg md:px-8">
        Not enough votes yet. <span className="text-soft">Results appear at {result.needed} votes from people who say they own both.</span>
      </p>
    );
  }
  const [fieldA, fieldB] = fieldPair(a.slug, b.slug);
  return (
    <>
      {/* Each field is as big as its share of the votes: taller on a phone, wider on a desktop. */}
      <div className="mt-6 flex h-[34rem] flex-col md:h-[30rem] md:flex-row">
        <Share scent={a} percent={result.percentA} field={fieldA} />
        <Share scent={b} percent={result.percentB} field={fieldB} />
      </div>
      <p className="mx-auto mt-4 max-w-6xl px-4 text-soft md:px-8">{result.total} votes from people who say they own both.</p>
    </>
  );
}

function Share({ scent, percent, field }: { scent: Named; percent: number; field: string }) {
  return (
    // The smallest size keeps the number readable when a side has almost no votes.
    <div className="min-h-16 min-w-0 [container-type:size] md:min-h-0 md:min-w-40" style={{ background: field, flex: `${percent} 1 0` }}>
      <div className="relative flex h-full flex-wrap content-end items-end justify-between gap-x-4 gap-y-3 overflow-clip md:flex-nowrap px-4 py-3 md:flex-col md:items-start md:justify-end md:px-8 md:py-6">
        <p className="font-display leading-[0.8] tracking-[-0.05em]! text-[clamp(2.25rem,min(46cqmin,32cqi),14rem)]">{percent}%</p>
        <p className="text-lg font-semibold leading-tight md:text-2xl">{scent.name}</p>
      </div>
    </div>
  );
}
