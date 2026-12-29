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
  return (
    <>
      {user && <YourDeck userId={user.id} />}
      <Page title={user ? "What owners say" : "Matchups"} intro="A result appears once 20 people who say they own both have voted.">
        {decided.length > 0
          ? <ul className="divide-y divide-plank border-y border-plank">{decided.map((matchup) => <MatchupRow key={`${matchup.a.slug}-${matchup.b.slug}`} {...matchup} />)}</ul>
          : <p className="border-y border-plank py-6">No matchup has 20 votes yet.</p>}
        <section aria-labelledby="any-two" className="mt-12">
          <h2 id="any-two" className="mb-4 text-2xl">Compare any two</h2>
          <MatchupPicker scents={scents.map(toScent)} />
        </section>
      </Page>
    </>
  );
}

async function YourDeck({ userId }: { userId: string }) {
  const [collection, voted] = await Promise.all([listCollection(getDb(), userId), votedPairs(getDb(), userId)]);
  const owned = collection.filter((entry) => isOwned(entry.label) && entry.inCatalog);
  const deck = buildDeck(owned, voted).map(([a, b]) => ({ a: pickScent(a), b: pickScent(b) }));
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-6">
      <h1 className="sr-only">Matchups</h1>
      {deck.length > 0 ? <MatchupDeck deck={deck} /> : owned.length < 2 ? (
        <EmptyShelf title="Matchups need two you own">
          <p>Label at least two fragrances as a bottle, decant or sample to start voting.</p>
          <Link href="/add" className="btn btn-lamp">Add a fragrance</Link>
        </EmptyShelf>
      ) : (
        <EmptyShelf title="You’ve voted on every pair">
          <p>Each new fragrance you own brings new matchups.</p>
          <Link href="/add" className="btn btn-lamp">Add a fragrance</Link>
        </EmptyShelf>
      )}
    </div>
  );
}

function pickScent({ slug, name, brand, concentration }: { slug: string; name: string; brand: string; concentration: string | null }) {
  return { slug, name, brand, concentration };
}
