import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { MatchupVote } from "@/components/MatchupVote";
import { getDb } from "@/db/client";
import { isOwned } from "@/domain/labels";
import { matchupSlug, parseMatchupSlug, type MatchupResult } from "@/domain/matchup";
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
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6">
      <h1 className="mb-4 text-center font-body! text-base font-normal! tracking-normal text-smoke">{a.brand} {a.name} vs {b.brand} {b.name}</h1>
      <MatchupVote key={user?.id ?? "guest"} a={toScent(a)} b={toScent(b)} signedIn={user !== null} missing={missing}
        startVote={winnerId === a.id ? "left" : winnerId === b.id ? "right" : null} />
      <section aria-labelledby="owners" className="mt-10 border-t border-plank pt-8">
        <h2 id="owners" className="text-2xl">What owners say</h2>
        <Result a={a.name} b={b.name} result={result} />
      </section>
      <div className="mt-8 flex flex-wrap gap-x-8">
        <Link href={`/fragrances/${a.slug}`} className="link">About {a.name}</Link>
        <Link href={`/fragrances/${b.slug}`} className="link">About {b.name}</Link>
      </div>
    </div>
  );
}

function Result({ a, b, result }: { a: string; b: string; result: MatchupResult }) {
  if (result.status === "waiting") {
    return <p className="mt-3">Not enough votes yet. <span className="text-smoke">Results appear at {result.needed} votes from people who say they own both.</span></p>;
  }
  return (
    <div className="mt-4">
      <div className="flex justify-between gap-6 font-display text-5xl font-semibold">
        <p className={result.percentA >= result.percentB ? "text-lamp" : ""}>{result.percentA}%<span className="block font-body text-base font-normal text-linen">{a}</span></p>
        <p className={`text-right ${result.percentB >= result.percentA ? "text-lamp" : ""}`}>{result.percentB}%<span className="block font-body text-base font-normal text-linen">{b}</span></p>
      </div>
      <div aria-hidden="true" className="mt-4 flex h-3 gap-1">
        <span style={{ width: `${result.percentA}%` }} className={result.percentA >= result.percentB ? "bg-lamp" : "bg-edge"} />
        <span className={`flex-1 ${result.percentB >= result.percentA ? "bg-lamp" : "bg-edge"}`} />
      </div>
      <p className="mt-4 text-smoke">{result.total} votes from people who say they own both.</p>
    </div>
  );
}
