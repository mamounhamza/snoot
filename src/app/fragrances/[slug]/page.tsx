import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { DupeStrip } from "@/components/dupes/DupeStrip";
import { FragranceHero } from "@/components/fragrance/FragranceHero";
import { NoteBands } from "@/components/fragrance/NoteBands";
import { OnYourShelf } from "@/components/fragrance/OnYourShelf";
import { ScentTile } from "@/components/fragrance/ScentTile";
import { hasUncheckedNotes, joinWords } from "@/components/fragrance/words";
import { YoursAndTheirs } from "@/components/friends/YoursAndTheirs";
import { MatchupRow } from "@/components/MatchupRow";
import { affiliateLinksFor } from "@/config/affiliates";
import { getDb } from "@/db/client";
import { closestByNotes, dupesInWords, isDupeHouse, sharedNotes } from "@/domain/dupes";
import { capitalize, isOwned, LABEL_TEXT, SEGMENT_TEXT } from "@/domain/labels";
import { allNotes } from "@/domain/notes";
import { fieldRow } from "@/domain/palette";
import { aboutPrice, fragranticaSearch, PRICES_CHECKED } from "@/domain/price";
import { closestOnShelf } from "@/domain/shelf";
import { listCollection } from "@/server/collection";
import { listDupes } from "@/server/dupes";
import { findFragrance, listFragrances } from "@/server/fragrances";
import { friendScores, listFriends } from "@/server/friends";
import { listOwnLists } from "@/server/scentLists";
import { toScent } from "@/server/scent";
import { currentUser } from "@/server/session";
import { decidedMatchups } from "@/server/votes";

const loadFragrance = cache(async (slug: string) => (await findFragrance(getDb(), slug, null)) ?? notFound());

export async function generateMetadata({ params }: PageProps<"/fragrances/[slug]">): Promise<Metadata> {
  const fragrance = await loadFragrance((await params).slug);
  const title = `${fragrance.brand} ${fragrance.name}${fragrance.concentration ? ` ${fragrance.concentration}` : ""}`;
  const description = `See how owners rank ${fragrance.brand} ${fragrance.name} against other fragrances.`;
  const url = `/fragrances/${fragrance.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

const SUGGESTIONS = 4;
const NOTES_NAMED = 3;

const siteName = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default async function FragrancePage({ params }: PageProps<"/fragrances/[slug]">) {
  const fragrance = await loadFragrance((await params).slug);
  const user = await currentUser();
  const [collection, decided, all, pairs] = await Promise.all([
    user ? listCollection(getDb(), user.id) : [],
    decidedMatchups(getDb(), fragrance.id, 10),
    listFragrances(getDb(), null),
    listDupes(getDb()),
  ]);
  const [scores, friends, lists] = user
    ? await Promise.all([friendScores(getDb(), user.id, fragrance.id), listFriends(getDb(), user.id), listOwnLists(getDb(), user.id)])
    : [[], [], []];
  const decidedSlugs = new Set(decided.flatMap(({ a, b }) => [a.slug, b.slug]));
  const shops = affiliateLinksFor(fragrance.slug);

  const dupes = pairs.filter((pair) => pair.original.id === fragrance.id);
  const originals = pairs.filter((pair) => pair.dupe.id === fragrance.id);
  // Known pairs have their own section, so the note suggestions leave them out.
  const shownAbove = new Set([fragrance.id, ...dupes.map((pair) => pair.dupe.id), ...originals.map((pair) => pair.original.id)]);
  const related = closestByNotes(fragrance.notes, all.filter((other) => !shownAbove.has(other.id)), all.map((other) => other.notes), SUGGESTIONS);
  const relatedFields = fieldRow(related.map((other) => other.slug));
  // Close note lists make the hardest choices. The rest of the family fills any gaps.
  const family = all.filter((other) => !shownAbove.has(other.id) && !related.includes(other) && other.families.some((name) => fragrance.families.includes(name)));
  const similar = [...related, ...family].filter((other) => !decidedSlugs.has(other.slug)).slice(0, SUGGESTIONS);

  const item = collection.find((entry) => entry.fragranceId === fragrance.id);
  const notesById = new Map(all.map((other) => [other.id, other.notes]));
  // Your own unapproved submissions have no notes, so there is nothing to compare them by.
  const owned = collection.flatMap((entry) => {
    const notes = notesById.get(entry.fragranceId);
    return notes && isOwned(entry.label) ? [{ ...entry, notes }] : [];
  });
  const compared = new Set([...dupes.map((pair) => pair.dupe.id), ...originals.map((pair) => pair.original.id)]);
  const onShelf = closestOnShelf(fragrance.notes, owned, compared, all.map((other) => other.notes));

  const hasNotes = allNotes(fragrance.notes).length > 0;
  const price = aboutPrice(fragrance);
  // Without notes there is nothing to look for, unless you own a scent people compare to it.
  const showShelf = owned.length > 0 && !(item && isOwned(item.label)) && (hasNotes || onShelf.known.length > 0);
  const facts = [
    ["Strength", fragrance.concentration],
    ["House", fragrance.segment && SEGMENT_TEXT[fragrance.segment]],
    ["Scent family", fragrance.families.map(capitalize).join(", ")],
    ["Suits", fragrance.seasons.map(capitalize).join(", ")],
  ].filter(([, value]) => value);

  return (
    <div className="pb-20">
      <FragranceHero scent={toScent(fragrance)}>
        {item
          ? <Link href={`/collection/${fragrance.slug}`} className="btn btn-main">{LABEL_TEXT[item.label]}, open in your collection</Link>
          : <Link href={user ? `/rank/${fragrance.slug}` : "/try"} className="btn btn-main">{user ? "Add to my collection" : "Start ranking"}</Link>}
      </FragranceHero>

      {user && (
        <YoursAndTheirs slug={fragrance.slug} name={fragrance.name} scores={scores} friends={friends}
          wishlist={!item || item.label === "want" ? { wanted: item?.label === "want" } : null}
          lists={lists.map(({ id, title, scents }) => ({ id, title, on: scents.some(({ slug }) => slug === fragrance.slug) }))} />
      )}

      {showShelf && <OnYourShelf notes={fragrance.notes} {...onShelf} />}

      {hasNotes ? (
        <section aria-labelledby="notes" className="pt-12 md:pt-20">
          <div className="mx-auto mb-8 w-full max-w-6xl px-4 md:mb-10 md:px-8">
            <h2 id="notes" className="text-5xl md:text-7xl">What’s in it</h2>
            <p className="mt-3 text-lg text-soft">Tap a note to find more scents that have it.</p>
            {hasUncheckedNotes(fragrance) && <p className="mt-1 max-w-prose text-lg text-soft">These notes are from general knowledge. We haven’t checked them against a listing.</p>}
          </div>
          <NoteBands notes={fragrance.notes} />
        </section>
      ) : (
        <section aria-labelledby="notes" className="mx-auto w-full max-w-6xl px-4 pt-14 md:px-8 md:pt-24">
          <h2 id="notes" className="max-w-4xl text-5xl md:text-8xl">Its notes are still a secret</h2>
          <p className="mt-4 max-w-prose text-lg">At least to us. We haven’t found a note list, so we won’t make one up, and the color on this page is a guess.</p>
        </section>
      )}

      <section aria-labelledby="details" className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-14 md:grid-cols-2 md:gap-16 md:px-8 md:pt-24">
        <div>
          <h2 id="details" className="text-4xl md:text-6xl">{price ?? "No price yet"}</h2>
          <p className="mt-3 text-soft">{price ? `Checked in ${PRICES_CHECKED}. Shops differ, and prices move.` : "We have no price for this one yet, and we’d rather not guess."}</p>
          <ul className="mt-4">
            {fragrance.sourceUrl && (
              <li><a href={fragrance.sourceUrl} rel="nofollow noopener" target="_blank" className="link">Notes from {siteName(fragrance.sourceUrl)}</a></li>
            )}
            {fragrance.priceUrl && fragrance.priceUrl !== fragrance.sourceUrl && (
              <li><a href={fragrance.priceUrl} rel="nofollow noopener" target="_blank" className="link">Price from {siteName(fragrance.priceUrl)}</a></li>
            )}
            <li><a href={fragranticaSearch(fragrance.brand, fragrance.name)} rel="nofollow noopener" target="_blank" className="link">Look it up on Fragrantica</a></li>
          </ul>
          {shops.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-2 text-lg font-semibold">Where to buy</h3>
              <ul className="grid gap-2">
                {shops.map((shop) => (
                  <li key={shop.url} className="flex flex-wrap items-center gap-x-3">
                    <a href={shop.url} rel="sponsored nofollow noopener" target="_blank" className="link">{shop.retailer}</a>
                    <span className="text-sm text-soft">We may earn a commission</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div>
          <dl className="border-t border-line">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-6 border-b border-line py-4"><dt className="text-soft">{term}</dt><dd className="text-right font-semibold">{value}</dd></div>
            ))}
          </dl>
          {fragrance.needsReview && <p className="mt-3 text-sm text-soft">We’re still checking some of these details.</p>}
        </div>
      </section>

      {originals.length > 0 && (
        <section aria-labelledby="originals" className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
          <h2 id="originals" className="text-5xl md:text-7xl">{originals.length === 1 ? "The original" : "The originals"}</h2>
          <p className="mb-6 mt-3 text-lg text-soft">People compare it to {originals.length === 1 ? "this one" : "these"}.</p>
          <DupeStrip pairs={originals} viewing="dupe" />
        </section>
      )}
      {(dupes.length > 0 || !isDupeHouse(fragrance)) && (
        <section aria-labelledby="dupes" className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
          <h2 id="dupes" className="text-5xl md:text-7xl">{dupes.length > 0 ? "The dupes" : "No known dupe"}</h2>
          <p className="mb-6 mt-3 max-w-prose text-lg text-soft">
            {dupes.length > 0 ? `${dupes.length === 1 ? "The " : ""}${dupesInWords(dupes.map(({ dupe }) => dupe), ["scent", "scents"])} people compare to it.`.replace(/^s/, "S") : "We haven’t found one people agree on. We can show you which scents from dupe houses list the closest notes."}
          </p>
          <DupeStrip pairs={dupes} viewing="original" />
          <Link href={`/dupes/${fragrance.slug}`} className="btn btn-line mt-5">{dupes.length > 0 ? "Compare them side by side" : "See the closest by notes"}</Link>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="pt-16 md:pt-24">
          <div className="mx-auto mb-6 w-full max-w-6xl px-4 md:mb-8 md:px-8">
            <h2 id="related" className="text-5xl md:text-7xl">Smells related</h2>
            <p className="mt-3 text-lg text-soft">They share the most notes. That doesn’t make them dupes.</p>
          </div>
          <ul className="grid grid-cols-2 md:grid-cols-4">
            {related.map((other, index) => (
              <li key={other.slug}><ScentTile scent={{ ...toScent(other), priceUsd: other.priceUsd, sizeMl: other.sizeMl }} field={relatedFields[index]} note={`Both have ${joinWords(sharedNotes(fragrance.notes, other.notes).slice(0, NOTES_NAMED))}`} /></li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="matchups" className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <h2 id="matchups" className="text-5xl md:text-7xl">Matchups</h2>
        {decided.length === 0 && <p className="mt-3 text-lg text-soft">Not enough votes yet for a result.</p>}
        {decided.length + similar.length > 0 && <ul className="mt-6 divide-y divide-line border-y border-line">
          {decided.map((matchup) => <MatchupRow key={`${matchup.a.slug}-${matchup.b.slug}`} {...matchup} />)}
          {similar.map((other) => <MatchupRow key={other.slug} a={fragrance} b={other} result={null} />)}
        </ul>}
        <Link href="/matchups#any-two" className="link mt-3">Compare with another</Link>
      </section>
    </div>
  );
}
