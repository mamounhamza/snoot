import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Swatch } from "@/components/Bottle";
import { EmptyShelf } from "@/components/Page";
import { Podium, PODIUM_SIZE } from "@/components/Podium";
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

  const heading = (
    <header className="flex flex-wrap items-end justify-between gap-x-6 md:items-start gap-y-4">
      <div className="min-w-0">
        <h1 className="text-5xl md:text-7xl">{profile.name}’s fragrances</h1>
        <p className="mt-2 text-lg">{profile.entries.length} ranked</p>
      </div>
      {isMine ? <Link href="/settings" className="link">Change who sees this</Link>
        : own?.isPublic ? <Link href={`/u/${own.handle}/with/${profile.handle}`} className="btn btn-line">Compare with mine</Link>
        : !user ? <Link href="/try" className="btn btn-main">Rank yours</Link> : null}
    </header>
  );
  const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";
  const podium = profile.entries.length >= PODIUM_SIZE ? profile.entries.slice(0, PODIUM_SIZE) : [];
  const rest = profile.entries.slice(podium.length);

  return (
    <div className="pb-20">
      {podium.length > 0
        ? <Podium entries={podium} base="/fragrances">{heading}</Podium>
        : <div className={`${inside} pb-8 pt-6 md:pt-10`}>{heading}</div>}
      {profile.entries.length === 0 && <div className={inside}><EmptyShelf title="Nothing ranked yet"><p>Check back later.</p></EmptyShelf></div>}
      {rest.length > 0 && (
        <div className={`${inside} pt-8 md:pt-14`}>
          <ol className="divide-y divide-line border-y border-line">
            {rest.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/fragrances/${entry.slug}`} prefetch={false} className="flex min-h-24 items-center gap-3 py-3 hover:bg-mist md:gap-5">
                  <span className="w-7 text-right font-display text-xl text-soft"><span className="sr-only">Number </span>{entry.rank}</span>
                  <Swatch slug={entry.slug} size={76} />
                  <span className="min-w-0 flex-1"><ScentName scent={entry} /></span>
                  <span className={`pr-2 font-display text-4xl md:text-5xl ${REACTION_COLOR[entry.reaction]}`}><span className="sr-only">Score </span>{formatScore(entry.score)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
