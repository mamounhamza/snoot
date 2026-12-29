import type { Metadata } from "next";
import Link from "next/link";
import { CollectionView } from "@/components/CollectionView";
import { GuestImport } from "@/components/GuestImport";
import { EmptyShelf, Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { listCollection } from "@/server/collection";
import { currentRanking } from "@/server/ranking";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Your collection" };

export default async function CollectionPage() {
  const user = await requireUser();
  const [entries, ranking] = await Promise.all([listCollection(getDb(), user.id), currentRanking(getDb(), user.id)]);

  if (entries.length === 0) {
    return (
      <Page title="Your collection">
        <GuestImport>
          <EmptyShelf title="Your shelf is empty">
            <p>Start with the one you reach for most.</p>
            <Link href="/add" className="btn btn-lamp">Add your first fragrance</Link>
          </EmptyShelf>
        </GuestImport>
      </Page>
    );
  }

  const unfinished = ranking?.status === "active" ? entries.find((entry) => entry.slug === ranking.slug) : undefined;
  const ranked = entries.filter((entry) => entry.rank !== null).length;
  return (
    <Page wide title="Your collection"
      intro={`${ranked} ranked, ${entries.length} in total`}
      action={
        <div className="flex gap-5">
          {ranked > 0 && <Link href="/share" className="link">Share top {Math.min(5, ranked)}</Link>}
          <Link href="/taste" className="link">Your taste</Link>
        </div>
      }>
      {unfinished && (
        <Link href={`/rank/${unfinished.slug}`} className="mb-6 flex min-h-14 items-center justify-between gap-4 border-l-4 border-lamp bg-alcove px-4 py-2">
          <span>You were ranking {unfinished.name}</span>
          <span className="font-semibold text-lamp">Continue</span>
        </Link>
      )}
      <CollectionView entries={entries} />
    </Page>
  );
}
