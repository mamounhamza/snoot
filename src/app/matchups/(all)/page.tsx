import type { Metadata } from "next";
import Link from "next/link";
import { MatchupDeck } from "@/components/MatchupDeck";
import { MatchupPicker } from "@/components/MatchupPicker";
import { MatchupRow } from "@/components/MatchupRow";
import { EmptyShelf, Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { isOwned } from "@/domain/labels";
import { buildDeck } from "@/domain/matchup";
import { listCollection } from "@/server/collection";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { currentUser } from "@/server/session";
import { decidedMatchups, votedPairs } from "@/server/votes";

export const metadata: Metadata = {
  title: "Fragrance matchups",
  description: "Two fragrances, one choice. See which one owners prefer.",
  alternates: { canonical: "/matchups" },
};

export default async function MatchupsPage() {
  const user = await currentUser();
  const [decided, scents] = await Promise.all([decidedMatchups(getDb(), undefined, 12), listFragrances(getDb(), null)]);
  const results = (
    <>
      {decided.length > 0
        ? <ul className="divide-y divide-line border-y border-line">{decided.map((matchup) => <MatchupRow key={`${matchup.a.slug}-${matchup.b.slug}`} {...matchup} />)}</ul>
        : !user && <p className="rounded-[28px] bg-mist px-6 py-8 text-lg">No matchup has 20 votes yet.</p>}
      <section aria-labelledby="any-two" className="mt-16">
        <h2 id="any-two" className="mb-6 text-4xl md:text-5xl">Compare any two</h2>
        <MatchupPicker scents={scents.map(toScent)} />
      </section>
    </>
  );
  const rule = "A result appears once 20 people who say they own both have voted.";
  if (!user) return <Page title="Matchups" intro={rule}>{results}</Page>;
  return (
    <>
      <h1 className="sr-only">Matchups</h1>
      <YourDeck userId={user.id} />
      <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-10 md:px-8">
        {decided.length > 0 && <h2 className="text-5xl md:text-6xl">What owners say</h2>}
        <p className="mb-8 mt-3 text-lg text-soft">{rule}</p>
        {results}
      </div>
    </>
  );
}

async function YourDeck({ userId }: { userId: string }) {
  const [collection, voted] = await Promise.all([listCollection(getDb(), userId), votedPairs(getDb(), userId)]);
  const owned = collection.filter((entry) => isOwned(entry.label) && entry.inCatalog);
  const deck = buildDeck(owned, voted).map(([a, b]) => ({ a: pickScent(a), b: pickScent(b) }));
  if (deck.length > 0) return <MatchupDeck deck={deck} />;
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-6">
      {owned.length < 2 ? (
        <EmptyShelf title="Matchups need two you own">
          <p>Label at least two fragrances as a bottle, decant or sample to start voting.</p>
          <Link href="/add" className="btn btn-main">Add a fragrance</Link>
        </EmptyShelf>
      ) : (
        <EmptyShelf title="No close calls left">
          <p>You’ve settled every pair you own. A new fragrance brings new ones.</p>
          <Link href="/add" className="btn btn-main">Add a fragrance</Link>
        </EmptyShelf>
      )}
    </div>
  );
}

function pickScent({ slug, name, brand, concentration }: { slug: string; name: string; brand: string; concentration: string | null }) {
  return { slug, name, brand, concentration };
}
