import type { Metadata } from "next";
import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import { DupeSearch } from "@/components/dupes/DupeSearch";
import { PosterWall, type Poster, type PosterScent } from "@/components/dupes/PosterWall";
import { PriceTag } from "@/components/dupes/PriceTag";
import { DiscoverTabs } from "@/components/Navigation";
import { getDb } from "@/db/client";
import { fieldPair } from "@/domain/palette";
import { PRICES_CHECKED } from "@/domain/price";
import { listDupes, type DupePair } from "@/server/dupes";
import { listFragrances, type Fragrance } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { groupBy } from "@/domain/groupBy";

const title = "Fragrance dupes";
const description = "Type an expensive fragrance and see the Middle Eastern bottles people compare it to, with prices and shared notes.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/dupes" }, openGraph: { title, description, url: "/dupes" },
};

/** Our own pick of scents most people have heard of. Only the order of the page depends on it. */
const START_WITH = [
  "maison-francis-kurkdjian-baccarat-rouge-540-edp", "creed-aventus-edp", "parfums-de-marly-delina-edp",
  "tom-ford-lost-cherry-edp", "kilian-angels-share-edp", "dior-sauvage-edp", "le-labo-santal-33-edp",
  "yves-saint-laurent-black-opium-edp", "tom-ford-oud-wood-edp", "chanel-coco-mademoiselle-edp",
  "louis-vuitton-ombre-nomade-edp", "chanel-bleu-de-chanel-edp", "parfums-de-marly-layton-edp",
];

const toPosterScent = ({ slug, name, brand, priceUsd, sizeMl }: Fragrance): PosterScent => ({ slug, name, brand, priceUsd, sizeMl });

/** One poster per original. The pairs arrive closest first, but one with both prices says more. */
function toPosters(pairs: DupePair[]): Poster[] {
  const byOriginal = groupBy(pairs, (pair) => pair.original.slug);
  const place = (slug: string) => (START_WITH.includes(slug) ? START_WITH.indexOf(slug) : START_WITH.length);
  return [...byOriginal.values()]
    .map((known) => {
      const best = known.find((pair) => pair.saving !== null) ?? known[0];
      return {
        original: toPosterScent(best.original), dupe: toPosterScent(best.dupe),
        closeness: best.closeness, saving: best.saving, more: known.length - 1,
      };
    })
    .sort((a, b) => place(a.original.slug) - place(b.original.slug));
}

export default async function DupesPage() {
  const [pairs, all] = await Promise.all([listDupes(getDb()), listFragrances(getDb(), null)]);
  const [hero, ...posters] = toPosters(pairs);

  const originals = new Set(pairs.map((pair) => pair.original.slug));
  const copies = new Set(pairs.map((pair) => pair.dupe.slug));
  const namesWithDupe = new Set(pairs.map(({ original }) => `${original.brand} ${original.name}`));
  const answerFor = ({ slug, brand, name }: Fragrance) => (originals.has(slug) ? "Has a dupe" : copies.has(slug) ? "Is a dupe"
    : namesWithDupe.has(`${brand} ${name}`) ? "Dupe for another strength" : "No known dupe");
  // Among equal matches the search keeps this order, and people here want the ones with a dupe.
  const scents = [...all].sort((a, b) => Number(originals.has(b.slug)) - Number(originals.has(a.slug)))
    .map((scent) => ({ ...toScent(scent), answer: answerFor(scent) }));
  const fields = hero ? fieldPair(hero.original.slug, hero.dupe.slug) : [undefined, undefined];

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 pt-2 md:px-8"><DiscoverTabs /></div>
      {/* The original's color runs under everything except the dupe, which gets its own block. */}
      <section style={{ background: fields[0] }}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-7 px-4 pb-8 pt-8 md:px-8 lg:py-16 lg:pl-[max(2rem,calc(50vw-34rem))] lg:pr-10">
            <h1 className="text-[3.5rem] leading-[0.92]! md:text-8xl">Expensive taste, cheaper bottle</h1>
            <DupeSearch scents={scents} />
          </div>
          {hero && (
            <Link href={`/dupes/${hero.original.slug}`} className="tile flex min-h-110 -outline-offset-6 lg:min-h-160">
              {[hero.original, hero.dupe].map((scent, index) => (
                <span key={scent.slug} className="flex min-w-0 flex-1 flex-col justify-between gap-4 overflow-hidden px-4 pt-6 md:px-8 lg:pt-12" style={{ background: fields[index] }}>
                  <span>
                    <span className="block text-lg font-semibold leading-tight wrap-anywhere">{scent.name}</span>
                    <span className="mt-0.5 block text-sm">{scent.brand}</span>
                    <span className="mt-4 block"><PriceTag of={scent} size="text-5xl min-[360px]:text-6xl md:text-7xl" /></span>
                  </span>
                  <span className="stage flex justify-center">
                    <Bottle eager slug={scent.slug} height={420} className="h-60! w-auto! md:h-88! lg:h-105!" />
                  </span>
                </span>
              ))}
            </Link>
          )}
        </div>
      </section>
      <section aria-labelledby="pairs" className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8 md:pt-20">
        <h2 id="pairs" className="text-5xl md:text-7xl">Same mood, less money</h2>
        <p className="mb-8 mt-4 max-w-prose text-lg text-soft">
          Pairs that people compare. A dupe gets close. It’s never the same juice. Prices are from {PRICES_CHECKED} and they move.
        </p>
        <PosterWall posters={posters} />
      </section>
    </>
  );
}
