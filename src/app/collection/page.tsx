import type { Metadata } from "next";
import Link from "next/link";
import { CollectionView } from "@/components/CollectionView";
import { GuestImport } from "@/components/GuestImport";
import { EmptyShelf, Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { currentRanking } from "@/server/ranking";
import { requireUser } from "@/server/session";
import { loadShelf } from "@/server/shelf";

export const metadata: Metadata = { title: "Your collection" };

export default async function CollectionPage() {
  const user = await requireUser();
  const [{ entries }, ranking] = await Promise.all([loadShelf(getDb(), user.id), currentRanking(getDb(), user.id)]);

  if (entries.length === 0) {
    return (
      <Page title="Your collection">
        <GuestImport>
          <EmptyShelf title="Your shelf is empty">
            <p>Start with the one you reach for most.</p>
            <Link href="/add" className="btn btn-main">Add your first fragrance</Link>
            <Link href="/add/paste" className="link">Or paste a whole list</Link>
          </EmptyShelf>
        </GuestImport>
      </Page>
    );
  }

  const ranked = entries.filter((entry) => entry.rank !== null).length;
  return (
    <CollectionView entries={entries} unfinishedSlug={ranking?.status === "active" ? ranking.slug : null}>
      <header className="flex flex-wrap items-end justify-between gap-x-6 md:items-start">
        <div>
          <h1 className="text-5xl md:text-7xl">Your collection</h1>
          <p className="mt-2 text-lg">{ranked} ranked, {entries.length} in total</p>
        </div>
        <div className="flex flex-wrap gap-x-5">
          <Link href="/wishlist" className="link">Wishlist</Link>
          <Link href="/lists" className="link">Lists</Link>
          <Link href="/layers" className="link">Layer</Link>
          {ranked > 0 && <Link href="/share" className="link">Share top {Math.min(5, ranked)}</Link>}
          <Link href="/taste" className="link">Your taste</Link>
        </div>
      </header>
    </CollectionView>
  );
}
