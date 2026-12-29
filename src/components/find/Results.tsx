"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Label } from "@/domain/labels";
import { allNotes } from "@/domain/notes";
import { fieldOf } from "@/domain/palette";
import { aboutPrice, PRICES_CHECKED } from "@/domain/price";
import { explain, relaxations, type Match, type Wish } from "@/domain/recommend";
import { Bottle } from "../Bottle";
import { relaxText } from "./edits";
import type { ChangeWish, FindScent } from "./FindView";
import { WantButton } from "./WantButton";
import { wishToUrl } from "./wishUrl";

const STEP = 11;
/** Below this, nobody is looking for a cheaper version. */
const EXPENSIVE = 100;

interface Shared { wish: Wish; bySlug: Map<string, FindScent>; labels: Record<string, Label> | null }

export function Results({ wish, matches, scents, pool, labels, change, onClear }: {
  wish: Wish; matches: Match[]; scents: FindScent[]; pool: FindScent[]; labels: Record<string, Label> | null; change: ChangeWish; onClear: () => void;
}) {
  if (matches.length === 0) return <NothingFits wish={wish} pool={pool} change={change} onClear={onClear} />;
  const shared: Shared = { wish, labels, bySlug: new Map(scents.map((scent) => [scent.slug, scent])) };
  // Without a loved note every match fits equally well, so calling one "the best" would be made up.
  const hasWinner = wish.love.length > 0;
  const owned = labels ? Object.values(labels).filter((label) => label !== "want").length : 0;

  return (
    <div className="pt-12 md:pt-16">
      <p role="status" className="sr-only">{matches.length} {matches.length === 1 ? "match" : "matches"}</p>
      {hasWinner && <Poster key={matches[0].slug} match={matches[0]} {...shared} />}
      <Tiles key={wishToUrl(wish)} matches={hasWinner ? matches.slice(1) : matches} title={hasWinner ? "Also worth a sniff" : `${matches.length} that fit`}
        intro={hasWinner ? undefined : "In no special order. Add a note you love and I’ll pick a favorite."} {...shared} />
      <p className="mx-auto max-w-6xl px-4 py-10 text-sm text-soft md:px-8">
        Matched on listed notes, many of them unchecked. A good guess, not a nose.
        {wish.maxPrice !== null && " Scents with no known price are left out."}
        {owned > 0 && ` The ${owned} you’ve already tried or own ${owned === 1 ? "is" : "are"} left out too.`}
        {" "}“Or about” means people compare the two, not that they’re identical. Prices are rough and were checked in {PRICES_CHECKED}.
      </p>
    </div>
  );
}

function Poster({ match, wish, bySlug, labels }: Shared & { match: Match }) {
  const scent = bySlug.get(match.slug)!;
  return (
    <article className="rise relative overflow-hidden" style={{ background: fieldOf(scent.slug) }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 px-4 pt-8 md:min-h-[640px] md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-8 md:pt-14">
        <div className="md:pb-14">
          <p className="font-semibold">Start with this one</p>
          <h2 className="mt-3 text-[clamp(2.75rem,14vw,4rem)] leading-[0.92]! md:text-[5.5rem]">{scent.name}</h2>
          <p className="mt-3 text-lg">{scent.brand}{scent.concentration && `, ${scent.concentration}`}</p>
          <p className="mt-6 max-w-md text-xl font-semibold leading-snug md:text-2xl">{explain(match, wish, scent.seasons)}</p>
          {aboutPrice(scent) && <p className="mt-4">{aboutPrice(scent)}</p>}
          <CheaperDupe scent={scent} wish={wish} bySlug={bySlug} />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={`/fragrances/${scent.slug}`} className="btn btn-main">See {scent.name}</Link>
            {labels && <WantButton slug={scent.slug} name={scent.name} wanted={labels[scent.slug] === "want"} />}
          </div>
        </div>
        <div className="mt-8 flex items-end justify-center self-end md:mt-0">
          <Bottle eager slug={scent.slug} height={600} className="stage h-[400px] w-auto md:h-[600px]" />
        </div>
      </div>
    </article>
  );
}

function Tiles({ matches, title, intro, ...shared }: Shared & { matches: Match[]; title: string; intro?: ReactNode }) {
  const [shown, setShown] = useState(STEP);
  if (matches.length === 0) return null;
  const count = Math.min(shown, matches.length);
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-12 md:px-8 md:pt-16">
        <h2 className="text-4xl md:text-6xl">{title}</h2>
        {intro && <p className="mt-3 text-lg text-soft">{intro}</p>}
      </div>
      <ul className="grid gap-1.5 md:grid-cols-6">
        {matches.slice(0, shown).map((match, index) => (
          <li key={match.slug} className={width(index, count)}><Tile match={match} {...shared} /></li>
        ))}
      </ul>
      {shown < matches.length && (
        <div className="px-4 pt-8 text-center">
          <button type="button" className="btn btn-line" onClick={() => setShown(shown + STEP + 1)}>Show more</button>
        </div>
      )}
    </>
  );
}

/** Two big tiles, then rows of three on wide screens. The last row stretches, so the wall has no holes. */
function width(index: number, count: number): string {
  const inLastRow = index >= count - ((count - 2) % 3);
  const medium = index === count - 1 && count % 2 === 1 ? "md:col-span-6" : "md:col-span-3";
  if (index < 2) return count === 1 ? "md:col-span-6" : "md:col-span-3";
  if (!inLastRow) return `${medium} lg:col-span-2`;
  return `${medium} ${(count - 2) % 3 === 1 ? "lg:col-span-6" : "lg:col-span-3"}`;
}

function Tile({ match, wish, bySlug, labels }: Shared & { match: Match }) {
  const scent = bySlug.get(match.slug)!;
  return (
    <article className="tile relative flex h-full min-h-60 justify-between gap-3 overflow-hidden pl-4 md:min-h-80 md:pl-8" style={{ background: fieldOf(scent.slug) }}>
      <div className="flex min-w-0 flex-1 flex-col items-start py-5 md:py-7">
        {/* The link covers the whole tile. The buttons sit above it. */}
        <Link href={`/fragrances/${scent.slug}`} prefetch={false} className="font-display text-[1.75rem] leading-none after:absolute after:inset-0 focus-visible:after:outline-3 focus-visible:after:-outline-offset-6 focus-visible:after:outline-ink md:text-4xl">{scent.name}</Link>
        <p className="mt-1.5">{scent.brand}{scent.priceUsd !== null && `, about $${scent.priceUsd}`}</p>
        <p className="mt-4 mb-1 font-semibold leading-snug">{explain(match, wish, scent.seasons)}</p>
        <CheaperDupe scent={scent} wish={wish} bySlug={bySlug} small />
        {labels && <div className="relative mt-auto pt-3"><WantButton slug={scent.slug} name={scent.name} wanted={labels[scent.slug] === "want"} /></div>}
      </div>
      <span className="flex w-36 flex-none items-end justify-center md:w-48"><Bottle slug={scent.slug} height={230} className="stage h-[180px] w-auto md:h-[230px]" /></span>
    </article>
  );
}

/** The cheapest scent people compare to this one, unless it breaks one of your own rules. */
function CheaperDupe({ scent, wish, bySlug, small = false }: { scent: FindScent; wish: Wish; bySlug: Map<string, FindScent>; small?: boolean }) {
  if (scent.priceUsd === null || scent.priceUsd < EXPENSIVE) return null;
  const dupe = scent.dupes.map((slug) => bySlug.get(slug)).find((one) => one && one.priceUsd! < scent.priceUsd! && !allNotes(one.notes).some((note) => wish.avoid.includes(note)));
  if (!dupe) return null;
  return (
    <p className={small ? "relative" : "mt-3"}>
      <Link href={`/fragrances/${dupe.slug}`} prefetch={false} className="link flex-wrap">Or about ${dupe.priceUsd}: {dupe.name} by {dupe.brand}</Link>
    </p>
  );
}

function NothingFits({ wish, pool, change, onClear }: { wish: Wish; pool: FindScent[]; change: ChangeWish; onClear: () => void }) {
  const ways = relaxations(pool, wish);
  return (
    <div className="mt-12 bg-[#9bd0f5] md:mt-16">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-8 px-4 md:px-8">
        <div className="py-12 md:py-20">
          <h2 className="max-w-3xl text-5xl leading-[1.06]! md:text-7xl">Nothing here smells like that</h2>
          <p role="status" className="mt-4 text-lg">{ways.length > 0 ? "Bend a little and something fits. Which can you live with?" : "Not even close. Let’s start again."}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {ways.map((way) => (
              <button key={wishToUrl(way.wish)} type="button" className="btn btn-main" onClick={() => change(() => way.wish)}>
                {relaxText(way, wish)} <span className="font-normal">({way.count})</span>
              </button>
            ))}
            <button type="button" className="btn btn-line" onClick={onClear}>Start over</button>
          </div>
        </div>
        <Bottle slug="empty-six" height={380} className="hidden lg:block" />
      </div>
    </div>
  );
}
