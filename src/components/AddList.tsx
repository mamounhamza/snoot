"use client";

import Link from "next/link";
import { LABEL_TEXT, type Label } from "@/domain/labels";
import { formatScore } from "@/domain/ranking";
import { Swatch } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";
import { SearchList } from "./SearchList";

interface Row extends Scent { label: Label | null; score: number | null }

export function AddList({ scents }: { scents: Row[] }) {
  return (
    <SearchList scents={scents} autoFocus renderRow={(scent) => (
      <Link href={scent.label ? `/collection/${scent.slug}` : `/rank/${scent.slug}`} prefetch={false} className="flex min-h-20 items-center gap-4 px-1 hover:bg-mist">
        <Swatch slug={scent.slug} size={68} />
        <span className="min-w-0 flex-1"><ScentName scent={scent} /></span>
        <span className="flex-none text-right text-sm text-leaf">
          {scent.label && LABEL_TEXT[scent.label]}
          {scent.score !== null && <span className="block font-display text-2xl leading-none text-ink">{formatScore(scent.score)}</span>}
        </span>
      </Link>
    )} renderEmpty={(query) => (
      <div className="grid justify-items-center gap-4 py-12 text-center">
        <p className="font-display text-4xl leading-none wrap-anywhere">We don’t have “{query}” yet.</p>
        <p className="text-soft">Tell us its name and brand, then rank it.</p>
        <Link href={`/submit?name=${encodeURIComponent(query)}`} className="btn btn-main">Add it yourself</Link>
      </div>
    )} renderAfter={(query) => (
      <p className="mt-8 text-center"><Link href={query ? `/submit?name=${encodeURIComponent(query)}` : "/submit"} prefetch={false} className="link text-soft">Can’t find yours? Add it yourself</Link></p>
    )} />
  );
}
