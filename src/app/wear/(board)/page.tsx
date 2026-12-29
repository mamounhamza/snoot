import type { Metadata } from "next";
import Link from "next/link";
import { EmptyShelf, Page } from "@/components/Page";
import { WearBoard } from "@/components/WearBoard";
import { getDb } from "@/db/client";
import { canBeRanked } from "@/domain/labels";
import { listCollection } from "@/server/collection";
import { requireUser } from "@/server/session";
import { listWears } from "@/server/wears";

export const metadata: Metadata = { title: "What to wear" };

export default async function WearPage() {
  const user = await requireUser();
  const [entries, wears] = await Promise.all([listCollection(getDb(), user.id), listWears(getDb(), user.id)]);
  const wearable = entries.filter((entry) => canBeRanked(entry.label));
  return (
    <Page title="What should I wear?" wide>
      {wearable.length > 0 ? <WearBoard entries={wearable} wears={wears} /> : (
        <EmptyShelf title="Nothing to wear yet">
          <p>Add what you own, and this page picks one for the day.</p>
          <Link href="/add" className="btn btn-main">Add a fragrance</Link>
        </EmptyShelf>
      )}
    </Page>
  );
}
