import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Swatch } from "@/components/Bottle";
import { EmptyShelf } from "@/components/Page";
import { Podium, PODIUM_SIZE } from "@/components/Podium";
import { FollowButton } from "@/components/friends/FollowButton";
import { ListCard } from "@/components/lists/ListCard";
import { REACTION_COLOR } from "@/components/reactionColor";
import { ScentName, type Scent } from "@/components/ScentName";
import { getDb } from "@/db/client";
import { GUESS_MINIMUM, MATCH_MINIMUM } from "@/domain/match";
import { formatScore } from "@/domain/ranking";
import { readBetween } from "@/server/friends";
import { readOwnProfile, readPublicProfile } from "@/server/profiles";
import { listPublicLists } from "@/server/scentLists";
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
  const [between, lists] = await Promise.all([
    user && own?.isPublic && !isMine ? readBetween(getDb(), user.id, profile.handle) : null,
    listPublicLists(getDb(), profile.handle),
  ]);
  const canGuess = !isMine && profile.entries.length >= GUESS_MINIMUM;

  const heading = (
    <header className="flex flex-wrap items-end justify-between gap-x-6 md:items-start gap-y-4">
      <div className="min-w-0">
        <h1 className="text-5xl md:text-7xl">{profile.name}’s fragrances</h1>
        <p className="mt-2 text-lg">
          {profile.entries.length} ranked
          {between?.match.percent != null && <>. <strong className="font-semibold">{between.match.percent}% taste match</strong> with you</>}
          {between?.followsYou && ". Follows you"}
        </p>
      </div>
      {isMine ? <Link href="/settings" className="link">Change who sees this</Link>
        : own?.isPublic && between ? (
          <div className="flex flex-wrap gap-2">
            <FollowButton handle={profile.handle} name={profile.name} follows={between.follows} followsYou={between.followsYou} />
            <Link href={`/u/${own.handle}/with/${profile.handle}`} className="btn btn-line">Compare with mine</Link>
          </div>
        )
        : user ? <Link href="/settings" className="btn btn-line">Turn on your page to follow</Link>
        : <Link href="/try" className="btn btn-main">Rank yours</Link>}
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

      <div className={`${inside} grid gap-14 pt-14 md:gap-20 md:pt-20`}>
        {canGuess && (
          <section aria-labelledby="guess" className="rounded-[28px] bg-[#ffd84a] px-5 py-8 md:px-10 md:py-12">
            <h2 id="guess" className="text-5xl md:text-7xl">Know {profile.name}’s nose?</h2>
            <p className="mt-3 text-lg">See two scents, guess which one won. Five rounds.</p>
            <Link href={`/u/${profile.handle}/guess`} className="btn btn-main mt-5">Guess the picks</Link>
          </section>
        )}
        {between && between.match.percent === null && (
          <p className="text-lg text-soft">You two have {between.match.inCommon} ranked in common. At {MATCH_MINIMUM} you’ll see how well your tastes match.</p>
        )}
        {between && between.tryNext.length > 0 && (
          <section aria-labelledby="try-next">
            <h2 id="try-next" className="text-4xl md:text-6xl">{profile.name} loves, you haven’t tried</h2>
            <ScentRow scents={between.tryNext} notes={between.tryNext.map(({ score }) => `${formatScore(score)} from ${profile.name}`)} />
          </section>
        )}
        {lists.length > 0 && (
          <section aria-labelledby="lists">
            <h2 id="lists" className="mb-6 text-4xl md:text-6xl">Lists</h2>
            <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">{lists.map((list) => <li key={list.id}><ListCard list={list} /></li>)}</ul>
          </section>
        )}
        {profile.wishlist && profile.wishlist.length > 0 && (
          <section aria-labelledby="wishlist">
            <h2 id="wishlist" className="text-4xl md:text-6xl">Wishlist</h2>
            {!isMine && <p className="mt-2 text-lg text-soft">Handy before a birthday.</p>}
            <ScentRow scents={profile.wishlist} />
          </section>
        )}
        {profile.wears && profile.wears.length > 0 && (
          <section aria-labelledby="wears">
            <h2 id="wears" className="text-4xl md:text-6xl">Worn lately</h2>
            <ScentRow scents={profile.wears} notes={profile.wears.map(({ wornOn }) => new Date(`${wornOn}T00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" }))} />
          </section>
        )}
      </div>
    </div>
  );
}

function ScentRow({ scents, notes }: { scents: Scent[]; notes?: string[] }) {
  return (
    <ul className="mt-5 grid gap-x-8 border-t border-line md:grid-cols-2">
      {scents.map((scent, index) => (
        <li key={`${scent.slug}-${notes?.[index]}`} className="border-b border-line">
          <Link href={`/fragrances/${scent.slug}`} prefetch={false} className="flex min-h-22 items-center gap-4 py-2 hover:bg-mist">
            <Swatch slug={scent.slug} size={68} />
            <span className="min-w-0 flex-1"><ScentName scent={scent} />{notes && <span className="block text-sm font-semibold">{notes[index]}</span>}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
