"use client";

import Link from "next/link";
import { useState } from "react";
import { SEGMENTS, SEGMENT_TEXT, type Segment } from "@/domain/labels";
import { Bottle } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";
import { SearchList } from "./SearchList";

export function CatalogList({ scents }: { scents: (Scent & { segment: Segment | null })[] }) {
  const [segment, setSegment] = useState<Segment | null>(null);
  return (
    <div className="grid gap-5">
      <div role="group" aria-label="Kind of house" className="flex flex-wrap gap-2">
        {SEGMENTS.map((option) => (
          <button key={option} type="button" className="tag" aria-pressed={segment === option} onClick={() => setSegment(segment === option ? null : option)}>
            {SEGMENT_TEXT[option]}
          </button>
        ))}
      </div>
      <SearchList scents={segment ? scents.filter((scent) => scent.segment === segment) : scents} renderRow={(scent) => (
        <Link href={`/fragrances/${scent.slug}`} prefetch={false} className="flex min-h-20 items-center gap-4 px-1 hover:bg-alcove">
          <Bottle slug={scent.slug} height={64} />
          <ScentName scent={scent} />
        </Link>
      )} renderEmpty={(query) => <p className="py-12 text-center text-smoke">Nothing matches “{query}”.</p>} />
    </div>
  );
}
