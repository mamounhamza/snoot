import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import { STARTERS } from "@/config/app";
import { aboutPrice, PRICES_CHECKED } from "@/domain/price";
import { fieldOf } from "@/domain/palette";
import type { DupePair } from "@/server/dupes";
import type { Fragrance } from "@/server/fragrances";

/** Fewer than this isn't worth a poster, and more won't fit on a phone. */
const [FEWEST, MOST] = [3, 20];

/** How many whole bottles of the dupe the price of one original buys. */
function bottlesForOne({ original, dupe }: DupePair): number {
  return original.priceUsd && dupe.priceUsd ? Math.floor(original.priceUsd / dupe.priceUsd) : 0;
}

/** A well-known original with a close dupe. The list arrives closest first, then by saving, so the first match is the best one. */
export function pickPair(pairs: DupePair[]): DupePair | undefined {
  return pairs.find((pair) => {
    const count = bottlesForOne(pair);
    return pair.closeness !== "same idea" && STARTERS.includes(pair.original.slug) &&
      aboutPrice(pair.original) && aboutPrice(pair.dupe) && count >= FEWEST && count <= MOST;
  });
}

/** One expensive bottle next to everything the same money buys. */
export function DupeBand({ pair }: { pair: DupePair }) {
  const { original, dupe, sources } = pair;
  const count = bottlesForOne(pair);
  return (
    <section aria-labelledby="dupe-title">
      <div className="overflow-hidden pt-12 md:pt-20" style={{ background: fieldOf(original.slug) }}>
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 id="dupe-title" className="text-[3.25rem] leading-[0.95] md:text-[min(7vw,5rem)]">
            One {original.name}, or {count} of these.
          </h2>
          <div className="mt-9 grid grid-cols-[2fr_3fr] items-end gap-x-6 md:mt-10 md:gap-x-12">
            <PriceTag scent={original} />
            <PriceTag scent={dupe} />
            <Bottle slug={original.slug} height={420} className="mt-6 h-auto w-full" />
            <div aria-hidden="true" className="flex flex-wrap-reverse content-start">
              {Array.from({ length: count }, (_, index) => (
                <Bottle key={index} slug={dupe.slug} height={130} className="h-auto w-1/4 md:w-1/5" />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-5 px-4 py-8 md:grid-cols-[1fr_auto] md:items-center md:px-8">
        <div>
          <p className="max-w-2xl text-lg">
            People often compare {dupe.brand} {dupe.name} to {original.name}. Close, not identical, and your wallet won’t mind.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 text-sm text-soft">
            <span>Prices looked up in {PRICES_CHECKED}.</span>
            {sources.map((source) => (
              <a key={source} href={source} target="_blank" rel="noopener noreferrer" className="link">
                Compared on {new URL(source).hostname.replace("www.", "")}
              </a>
            ))}
          </p>
        </div>
        <Link href="/dupes" className="btn btn-main justify-self-start">Find a dupe</Link>
      </div>
    </section>
  );
}

function PriceTag({ scent }: { scent: Fragrance }) {
  return (
    <div className="self-start">
      <p className="font-display text-[clamp(3rem,15.5vw,4.25rem)] leading-none md:text-[min(15vw,12rem)]">${scent.priceUsd}</p>
      <p className="mt-2 font-semibold leading-tight md:text-xl">{scent.brand} {scent.name}</p>
      <p className="text-sm md:text-base">{aboutPrice(scent)}</p>
    </div>
  );
}
