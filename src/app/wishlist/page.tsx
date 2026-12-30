import type { Metadata } from "next";
import Link from "next/link";
import { WantList } from "@/components/WantList";
import { getDb } from "@/db/client";
import { readOwnProfile } from "@/server/profiles";
import { requireUser } from "@/server/session";
import { loadShelf } from "@/server/shelf";

export const metadata: Metadata = { title: "Your wishlist" };

export default async function WishlistPage() {
  const user = await requireUser();
  const [{ wants }, page] = await Promise.all([loadShelf(getDb(), user.id), readOwnProfile(getDb(), user.id)]);
  const shared = page?.isPublic && page.showWishlist;
  return (
    <WantList rows={wants}>
      {wants.length > 0 && (
        <p className="mt-4 text-soft">
          {shared ? <>Friends can see this on <Link href={`/u/${page.handle}#wishlist`} className="link">your page</Link>.</>
            : <>Only you can see this. <Link href="/settings#public" className="link">Show it to friends</Link></>}
        </p>
      )}
    </WantList>
  );
}
