import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Bottle } from "@/components/Bottle";
import { EmptyShelf, Page } from "@/components/Page";
import { REACTION_COLOR } from "@/components/reactionColor";
import { ScentName } from "@/components/ScentName";
import { getDb } from "@/db/client";
import { formatScore } from "@/domain/ranking";
import { readOwnProfile, readPublicProfile } from "@/server/profiles";
import { currentUser } from "@/server/session";

const loadProfile = cache(async (handle: string) => (await readPublicProfile(getDb(), handle)) ?? notFound());

export async function generateMetadata({ params }: PageProps<"/u/[handle]">): Promise<Metadata> {
  const profile = await loadProfile((await params).handle);
  const title = `${profile.name}’s fragrances`;
  const description = `${profile.entries.length} fragrances, ranked one choice at a time.`;
  // Shared by link, not offered to search engines.
  return { title, description, openGraph: { title, description }, robots: { index: false } };
}

export default async function ProfilePage({ params }: PageProps<"/u/[handle]">) {
  const profile = await loadProfile((await params).handle);
  const user = await currentUser();
  const own = user && (await readOwnProfile(getDb(), user.id));
  const isMine = own?.handle === profile.handle;

  return (
    <Page title={`${profile.name}’s fragrances`} intro={`${profile.entries.length} ranked`}
      action={isMine ? <Link href="/settings" className="link">Change who sees this</Link>
        : own?.isPublic ? <Link href={`/u/${own.handle}/with/${profile.handle}`} className="btn btn-line">Compare with mine</Link>
        : !user ? <Link href="/try" className="btn btn-lamp">Rank yours</Link> : null}>
      {profile.entries.length === 0 ? <EmptyShelf title="Nothing ranked yet"><p>Check back later.</p></EmptyShelf> : (
        <ol className="divide-y divide-plank border-y border-plank">
          {profile.entries.map((entry) => (
            <li key={entry.slug}>
              <Link href={`/fragrances/${entry.slug}`} prefetch={false} className="flex min-h-22 items-center gap-3 py-2 hover:bg-alcove">
                <span className="w-7 text-right font-display text-lg font-semibold text-smoke">{entry.rank}</span>
                <Bottle slug={entry.slug} height={68} />
                <span className="min-w-0 flex-1"><ScentName scent={entry} /></span>
                <span className={`pr-2 font-display text-3xl font-semibold ${REACTION_COLOR[entry.reaction]}`}><span className="sr-only">Score </span>{formatScore(entry.score)}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </Page>
  );
}
