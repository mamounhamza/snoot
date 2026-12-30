import type { Metadata } from "next";
import Link from "next/link";
import { AddFriend } from "@/components/friends/AddFriend";
import { FollowButton } from "@/components/friends/FollowButton";
import { PageOff } from "@/components/friends/PageOff";
import { RemoveFollower } from "@/components/friends/RemoveFollower";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { MATCH_MINIMUM, type Match } from "@/domain/match";
import { matchAll, readCircle } from "@/server/friends";
import { readOwnProfile } from "@/server/profiles";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "People you follow" };

export default async function PeoplePage() {
  const user = await requireUser();
  const own = await readOwnProfile(getDb(), user.id);
  const heading = <h1 className="mx-auto mb-8 w-full max-w-6xl px-4 text-6xl md:px-8 md:text-8xl">Your people</h1>;
  if (!own?.isPublic) return <>{heading}<PageOff /></>;

  const { following, followers } = await readCircle(getDb(), user.id);
  const matches = await matchAll(getDb(), user.id, following);
  // The closest noses first, then the ones without a number yet.
  const sorted = [...following].sort((a, b) => (matches.get(b.id)!.percent ?? -1) - (matches.get(a.id)!.percent ?? -1));
  const follows = new Set(following.map(({ id }) => id));
  return (
    <>
      {heading}
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 md:grid-cols-[3fr_2fr] md:gap-16 md:px-8">
        <div className="grid content-start gap-14">
          <section aria-labelledby="following">
            <h2 id="following" className="text-4xl">Following</h2>
            {sorted.length === 0 ? <p className="mt-3 text-lg text-soft">Nobody yet.</p> : (
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {sorted.map((person) => (
                  <li key={person.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div className="min-w-0">
                      <Link href={`/u/${person.handle}`} className="text-lg font-semibold underline decoration-[1.5px] underline-offset-4 wrap-anywhere">{person.name}</Link>
                      <p className="text-soft">{matchText(matches.get(person.id)!)}</p>
                    </div>
                    <FollowButton handle={person.handle} name={person.name} follows />
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section aria-labelledby="followers">
            <h2 id="followers" className="text-4xl">Followers</h2>
            {followers.length === 0 ? <p className="mt-3 text-lg text-soft">Nobody yet. Send someone your link.</p> : (
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {followers.map((person) => (
                  <li key={person.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <Link href={`/u/${person.handle}`} className="text-lg font-semibold underline decoration-[1.5px] underline-offset-4 wrap-anywhere">{person.name}</Link>
                    <div className="flex flex-wrap items-center gap-3">
                      {follows.has(person.id) ? <span className="text-leaf">Friends</span> : <FollowButton handle={person.handle} name={person.name} follows={false} followsYou />}
                      <RemoveFollower handle={person.handle} name={person.name} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
        <section aria-labelledby="add-friend" className="md:order-last">
          <h2 id="add-friend" className="mb-4 text-4xl">Add a friend</h2>
          <AddFriend address={`${app.url}/u/${own.handle}`} />
        </section>
      </div>
    </>
  );
}

function matchText({ percent, inCommon }: Match): string {
  if (percent !== null) return `${percent}% taste match`;
  const missing = MATCH_MINIMUM - inCommon;
  return `Rank ${missing} more of the same ${missing === 1 ? "scent" : "scents"} to see your match`;
}
