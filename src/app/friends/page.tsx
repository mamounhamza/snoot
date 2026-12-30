import type { Metadata } from "next";
import Link from "next/link";
import { Bottle, Swatch } from "@/components/Bottle";
import { fitName } from "@/components/fit";
import { AddFriend } from "@/components/friends/AddFriend";
import { GoodNose } from "@/components/friends/GoodNose";
import { PageOff } from "@/components/friends/PageOff";
import { PassedAnswers } from "@/components/friends/PassedScent";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { ago } from "@/domain/match";
import { fieldRow } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import { readFeed, readNoses, readPassed, wornLately, type FeedEvent, type Person } from "@/server/friends";
import { readOwnProfile } from "@/server/profiles";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Friends" };

const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";

export default async function FriendsPage() {
  const user = await requireUser();
  const own = await readOwnProfile(getDb(), user.id);
  if (!own?.isPublic) return <><h1 className={`${inside} mb-8 text-6xl md:text-8xl`}>Friends</h1><PageOff /></>;

  const now = new Date();
  const [feed, passed, noses, worn] = await Promise.all([
    readFeed(getDb(), user.id), readPassed(getDb(), user.id), readNoses(getDb(), user.id), wornLately(getDb(), user.id, now.toISOString().slice(0, 10)),
  ]);
  const fields = fieldRow(feed.map(({ scent }) => scent.slug));

  return (
    <>
      <h1 className={`${inside} mb-8 text-6xl md:text-8xl`}>Friends</h1>

      {passed.length > 0 && (
        <section aria-labelledby="passed" className={`${inside} mb-12`}>
          <h2 id="passed" className="mb-4 text-3xl md:text-4xl">Passed to you</h2>
          <ul className="divide-y divide-line border-y border-line">
            {passed.map(({ person, scent }) => (
              <li key={`${person.id}-${scent.slug}`} className="flex flex-wrap items-center gap-4 py-4">
                <Swatch slug={scent.slug} size={76} />
                <p className="min-w-0 flex-1 basis-48">
                  <Link href={`/fragrances/${scent.slug}`} className="text-lg font-semibold underline-offset-4 hover:underline">{scent.name}</Link>
                  <span className="block text-soft">{scent.brand}, from <PersonLink person={person} /></span>
                </p>
                <PassedAnswers handle={person.handle} slug={scent.slug} scent={scent.name} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {noses.length > 0 && (
        <section aria-labelledby="noses" className={`${inside} mb-12`}>
          <h2 id="noses" className="mb-3 text-3xl md:text-4xl">Good nose, they said</h2>
          <ul className="grid gap-1 text-lg">
            {noses.map(({ person, scent, at }) => <li key={`${person.id}-${scent.slug}`}><PersonLink person={person} /> liked where you put {scent.name}, <span className="text-soft">{ago(at, now)}</span></li>)}
          </ul>
        </section>
      )}

      {worn.length > 0 && (
        <section aria-labelledby="worn" className={`${inside} mb-12`}>
          <h2 id="worn" className="mb-4 text-3xl md:text-4xl">Wearing lately</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-4">
            {worn.map(({ person, scent, wornOn }) => (
              <li key={person.id} className="flex items-center gap-3">
                <Swatch slug={scent.slug} size={64} />
                <p className="leading-tight"><PersonLink person={person} /><span className="block">{scent.name}</span><span className="block text-sm text-soft">{new Date(`${wornOn}T00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" })}</span></p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {feed.length > 0 ? (
        <section aria-labelledby="latest">
          <h2 id="latest" className={`${inside} mb-4 text-3xl md:text-4xl`}>Latest</h2>
          <ul className="grid md:grid-cols-2">
            {feed.map((event, index) => <Event key={`${event.kind}-${event.person.id}-${event.scent.slug}`} event={event} field={fields[index]} now={now} />)}
          </ul>
        </section>
      ) : (
        <div className={inside}>
          <p className="mb-8 max-w-prose text-xl">Nothing here yet. Follow someone, and what they rank shows up here.</p>
          <AddFriend address={`${app.url}/u/${own.handle}`} />
        </div>
      )}
    </>
  );
}

function PersonLink({ person }: { person: Person }) {
  return <Link href={`/u/${person.handle}`} className="inline-block py-1 font-semibold underline decoration-[1.5px] underline-offset-4 hover:decoration-[3px]">{person.name}</Link>;
}

/** One poster per event, in the color of the scent. */
function Event({ event, field, now }: { event: FeedEvent; field: string; now: Date }) {
  const { person, scent } = event;
  return (
    <li className="flex min-h-72 justify-between gap-2 overflow-hidden pl-4 pt-5 md:min-h-80 md:pl-8" style={{ background: field }}>
      <div className="@container flex min-w-0 flex-1 flex-col items-start pb-5">
        <p><PersonLink person={person} /> {event.kind === "ranked" ? "ranked" : "wants"}</p>
        <Link href={`/fragrances/${scent.slug}`} prefetch={false} className="mt-1 block max-w-full font-display leading-[0.95] wrap-anywhere" style={{ fontSize: fitName(scent.name, "3rem") }}>{scent.name}</Link>
        <p className="mt-1.5 text-sm">{scent.brand}. {ago(event.at, now)}</p>
        <div className="mt-auto pt-4">
          {event.kind === "ranked" && (
            <>
              <p className="mb-3 font-display text-6xl leading-[0.85] md:text-7xl"><span className="sr-only">Score </span>{formatScore(event.score)}</p>
              <GoodNose handle={person.handle} name={person.name} slug={scent.slug} scent={scent.name} given={event.liked} count={event.noses} />
            </>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="flex flex-none items-end"><Bottle slug={scent.slug} height={280} className="h-52 w-auto md:h-64" /></div>
    </li>
  );
}
