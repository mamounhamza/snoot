import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Bottle } from "@/components/Bottle";
import { ClosestByNotes } from "@/components/dupes/ClosestByNotes";
import { DupeStrip } from "@/components/dupes/DupeStrip";
import { FaceOff, NextFace } from "@/components/dupes/FaceOff";
import { PairDetails } from "@/components/dupes/PairDetails";
import { PriceTag } from "@/components/dupes/PriceTag";
import { YourVerdict } from "@/components/dupes/YourVerdict";
import { NameBar } from "@/components/fragrance/NameBar";
import { getDb } from "@/db/client";
import { dupesInWords, isDupeHouse } from "@/domain/dupes";
import { fieldOf } from "@/domain/palette";
import { yourVerdict } from "@/domain/verdict";
import { listCollection } from "@/server/collection";
import { closestFromDupeHouses, listDupes, type DupePair } from "@/server/dupes";
import { findFragrance, type Fragrance } from "@/server/fragrances";
import { currentUser } from "@/server/session";
import { groupBy } from "@/domain/groupBy";

/** Shared by the page and its metadata, so the database is read once. */
const loadDupes = cache(async (slug: string) => {
  const scent = (await findFragrance(getDb(), slug, null)) ?? notFound();
  const pairs = await listDupes(getDb());
  return {
    scent,
    dupes: pairs.filter((pair) => pair.original.id === scent.id),
    originals: pairs.filter((pair) => pair.dupe.id === scent.id),
    /** The same perfume in another strength, with how many dupes that one has. */
    strengths: [...groupBy(pairs.filter(({ original }) => original.id !== scent.id && original.brand === scent.brand && original.name === scent.name), ({ original }) => original.slug)]
      .map(([other, known]) => ({ slug: other, concentration: known[0].original.concentration, count: known.length })),
  };
});

export async function generateMetadata({ params }: PageProps<"/dupes/[slug]">): Promise<Metadata> {
  const { scent, dupes, originals } = await loadDupes((await params).slug);
  const names = (list: Fragrance[]) => list.map(({ brand, name }) => `${brand} ${name}`).join(", ");
  const isDupe = dupes.length === 0 && originals.length > 0;
  const title = isDupe ? `What ${scent.name} is a dupe of` : `${scent.name} dupes`;
  const description = dupes.length > 0 ? `People compare ${scent.brand} ${scent.name}${scent.concentration ? ` ${scent.concentration}` : ""} to ${names(dupes.map((pair) => pair.dupe))}. See prices, shared notes and how they differ.`
    : isDupe ? `People compare ${scent.brand} ${scent.name} to ${names(originals.map((pair) => pair.original))}. See prices, shared notes and how they differ.`
    : `No known dupe of ${scent.brand} ${scent.name} yet. See which scents from dupe houses list similar notes.`;
  const url = `/dupes/${scent.slug}`;
  return {
    title, description, alternates: { canonical: url }, openGraph: { title, description, url },
    robots: { index: dupes.length + originals.length > 0, follow: true },
  };
}

const WIDTH = "mx-auto w-full max-w-6xl px-4 md:px-8";

export default async function DupePage({ params }: PageProps<"/dupes/[slug]">) {
  const { scent, dupes, originals, strengths } = await loadDupes((await params).slug);
  const pairs = dupes.length > 0 ? dupes : originals;
  if (pairs.length === 0) return <NoKnownDupe scent={scent} strengths={strengths} closest={await closestFromDupeHouses(getDb(), scent)} />;

  const user = await currentUser();
  const shelf = new Map(user ? (await listCollection(getDb(), user.id)).map((entry) => [entry.slug, entry]) : []);
  const actionFor = ({ dupe }: DupePair) => {
    if (!user) return { href: "/try", text: "Start ranking" };
    return shelf.has(dupe.slug) ? { href: `/collection/${dupe.slug}`, text: "Open in your collection" } : { href: `/rank/${dupe.slug}`, text: `Add ${dupe.name}` };
  };
  const isOriginal = dupes.length > 0;
  /** The page is about one half of each pair. This is the half it leads to. */
  const other = isOriginal ? "dupe" : "original";

  return (
    <div className="pb-20">
      <header className={`${WIDTH} pb-7 pt-2 md:pb-10`}>
        <Link href="/dupes" className="link">All dupes</Link>
        <h1 className="mt-2 text-5xl md:text-8xl">{isOriginal ? `${scent.name} dupes` : `${scent.name} is the dupe`}</h1>
        <p className="mt-3 max-w-prose text-lg text-soft">
          {isOriginal
            ? `${pairs.length === 1 ? "One" : pairs.length} ${dupesInWords(pairs.map(({ dupe }) => dupe), ["bottle", "bottles"])} people compare to ${scent.concentration ? `the ${scent.concentration}` : "it"}.`
            : `People compare it to ${pairs.map(({ original }) => `${original.name} by ${original.brand}`).join(", and to ")}.`}
        </p>
        <Link href={`/fragrances/${scent.slug}`} className="link">About {scent.name}</Link>
      </header>
      {pairs.map((pair, index) => {
        const { original, dupe } = pair;
        const verdict = yourVerdict(shelf.get(original.slug), shelf.get(dupe.slug), { original: original.slug, dupe: dupe.slug });
        return (
        <section key={`${pair.original.slug} ${pair.dupe.slug}`} aria-label={`${pair.original.name} and ${pair.dupe.name}`} className={index > 0 ? "mt-20 md:mt-28" : ""}>
          {index === 0 ? <FaceOff pair={pair} /> : <NextFace pair={pair} show={other} />}
          {/* Waits behind the poster above and only shows up once that has scrolled away. */}
          <NameBar a={original} b={dupe} className="z-10 -mt-14" />
          <div className={`${WIDTH} pt-10 md:pt-16`}>
            {verdict && <div className="mb-12 md:mb-16"><YourVerdict verdict={verdict} original={original} dupe={dupe} /></div>}
            <PairDetails pair={pair} about={other} action={actionFor(pair)} />
          </div>
        </section>
        );
      })}
      {isOriginal && originals.length > 0 && (
        <section aria-labelledby="also" className={`${WIDTH} pt-20`}>
          <h2 id="also" className="mb-6 text-4xl md:text-5xl">It’s also a dupe itself</h2>
          <DupeStrip pairs={originals} viewing="dupe" />
        </section>
      )}
      {!isOriginal && (
        <p className={`${WIDTH} pt-10`}><Link href={`/dupes/${pairs[0].original.slug}`} className="link">Every dupe of {pairs[0].original.name}</Link></p>
      )}
    </div>
  );
}

/** The joke about the wallet only works when the bottle really is expensive. */
const EXPENSIVE = 150;

function NoKnownDupe({ scent, closest, strengths }: { scent: Fragrance; closest: Fragrance[]; strengths: { slug: string; concentration: string | null; count: number }[] }) {
  return (
    <>
      <section style={{ background: fieldOf(scent.slug) }}>
        <div className={`${WIDTH} flex flex-col justify-between gap-8 pt-2 md:min-h-130 md:flex-row`}>
          <div className="md:pb-14">
            <Link href="/dupes" className="link">All dupes</Link>
            <h1 className="mt-2 text-5xl md:text-7xl lg:text-8xl">No known dupe of {scent.name}{strengths.length > 0 && scent.concentration ? ` ${scent.concentration}` : ""}</h1>
            <p className="mt-4 max-w-md text-lg">
              {isDupeHouse(scent)
                ? "It isn’t a known dupe of anything either. Some bottles are just themselves."
                : `We haven’t found anyone naming a dupe of it.${(scent.priceUsd ?? 0) >= EXPENSIVE ? ` Good for ${scent.brand}, bad for your wallet.` : ""}`}
            </p>
            {strengths.map(({ slug, concentration, count }) => (
              <p key={slug} className="mt-3 text-lg">But the {concentration ?? "other strength"} has {count === 1 ? "one" : count}. <Link href={`/dupes/${slug}`} className="link">See {count === 1 ? "it" : "them"}</Link></p>
            ))}
            <div className="mt-6"><PriceTag of={scent} /></div>
          </div>
          <div className="flex flex-none items-end justify-center"><Bottle eager slug={scent.slug} height={460} className="h-72! w-auto! md:h-88! lg:h-115!" /></div>
        </div>
      </section>
      <div className={`${WIDTH} pb-20 pt-14 md:pt-20`}><ClosestByNotes target={scent} closest={closest} /></div>
    </>
  );
}
