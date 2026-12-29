"use client";

import Link from "next/link";
import { useState } from "react";
import { Bottle } from "@/components/Bottle";
import { CLOSENESS_TEXT, type Closeness, type Priced } from "@/domain/dupes";
import { fieldPair } from "@/domain/palette";
import { PriceTag } from "./PriceTag";

export type PosterScent = Priced & { slug: string; name: string; brand: string };
export interface Poster {
  original: PosterScent;
  dupe: PosterScent;
  closeness: Closeness;
  saving: number | null;
  /** How many other dupes the original has. */
  more: number;
}

const STEP = 12;

export function PosterWall({ posters }: { posters: Poster[] }) {
  const [limit, setLimit] = useState(STEP);
  const shown = posters.slice(0, limit);
  return (
    <>
      <ul className="grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((poster) => <li key={poster.original.slug}><PairPoster {...poster} /></li>)}
      </ul>
      {shown.length < posters.length && (
        <div className="pt-10 text-center">
          <button type="button" onClick={() => setLimit(limit + STEP)} className="btn btn-main">Show more</button>
          <p className="mt-3 text-sm text-soft">{shown.length} of {posters.length}</p>
        </div>
      )}
    </>
  );
}

function PairPoster({ original, dupe, closeness, saving, more }: Poster) {
  const fields = fieldPair(original.slug, dupe.slug);
  const facts = [saving !== null && CLOSENESS_TEXT[closeness], more > 0 && `${more} more ${more === 1 ? "dupe" : "dupes"}`].filter(Boolean).join(", ");
  return (
    <Link href={`/dupes/${original.slug}`} prefetch={false} className="tile block rounded-[28px]">
      <span className="flex h-88 overflow-hidden rounded-[28px]">
        {[original, dupe].map((scent, index) => (
          <span key={scent.slug} className="flex min-w-0 flex-1 flex-col justify-between px-4 pt-4" style={{ background: fields[index] }}>
            <span>
              <span className="line-clamp-2 font-semibold leading-tight wrap-anywhere">{scent.name}</span>
              <span className="mt-0.5 line-clamp-1 text-sm">{scent.brand}</span>
              <span className="mt-3 block"><PriceTag of={scent} size="text-5xl" /></span>
            </span>
            <span className="stage flex justify-center">{/* Without a price there is room, so the bottle takes it. */}
              <Bottle slug={scent.slug} height={scent.priceUsd === null ? 220 : 165} /></span>
          </span>
        ))}
      </span>
      <span className="mt-3 flex items-baseline justify-between gap-3 px-1">
        <span className="text-lg font-semibold">{saving === null ? CLOSENESS_TEXT[closeness] : `${saving}% less per ml`}</span>
        <span className="text-right text-sm text-soft">{facts}</span>
      </span>
    </Link>
  );
}
