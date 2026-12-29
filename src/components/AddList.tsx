"use client";

import Link from "next/link";
import { LABEL_TEXT, type Label } from "@/domain/labels";
import { formatScore } from "@/domain/ranking";
import { Bottle } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";
import { SearchList } from "./SearchList";

interface Row extends Scent { label: Label | null; score: number | null }

export function AddList({ scents }: { scents: Row[] }) {
  return (
    <>
      <SearchList scents={scents} autoFocus renderRow={(scent) => (
        <Link href={scent.label ? `/collection/${scent.slug}` : `/rank/${scent.slug}`} prefetch={false} className="flex min-h-20 items-center gap-4 px-1 hover:bg-alcove">
          <Bottle slug={scent.slug} height={64} />
          <span className="flex-1"><ScentName scent={scent} /></span>
          <span className="text-right text-sm text-patina">
            {scent.label && LABEL_TEXT[scent.label]}
            {scent.score !== null && <span className="block font-display text-xl font-semibold text-linen">{formatScore(scent.score)}</span>}
          </span>
        </Link>
      )} renderEmpty={(query) => (
        <div className="grid justify-items-center gap-4 py-12 text-center">
          <p>We don’t have “{query}” yet.</p>
          <Link href={`/submit?name=${encodeURIComponent(query)}`} className="btn btn-lamp">Add it yourself</Link>
        </div>
      )} />
      <p className="mt-8 text-center"><Link href="/submit" className="link text-smoke">Can’t find yours? Add it</Link></p>
    </>
  );
}
