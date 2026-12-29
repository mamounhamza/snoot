import type { Metadata } from "next";
import Link from "next/link";
import { EmptyShelf, Page } from "@/components/Page";
import { ShareImages } from "@/components/ShareImages";
import { getDb } from "@/db/client";
import { listCollection } from "@/server/collection";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Share your top five" };

export default async function SharePage() {
  const user = await requireUser();
  const ranked = (await listCollection(getDb(), user.id)).filter((entry) => entry.rank !== null).length;
  if (ranked === 0) {
    return (
      <Page title="Share your top five">
        <EmptyShelf title="Rank something first">
          <p>Your best ones will show up here as an image you can post.</p>
          <Link href="/add" className="btn btn-main">Add a fragrance</Link>
        </EmptyShelf>
      </Page>
    );
  }
  return (
    <Page wide title="Share your top five" intro={ranked < 5 ? `You’ve ranked ${ranked} so far. Rank ${5 - ranked} more to fill the poster.` : "Made in the colors of your own scents. Two sizes, ready to post."}>
      <ShareImages />
    </Page>
  );
}
