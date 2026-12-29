"use client";

import { useDeferredValue, useId, useMemo, useState } from "react";
import { SEGMENTS, SEGMENT_TEXT, type Segment } from "@/domain/labels";
import { NOTE_GROUP_NAMES, type NoteGroup } from "@/domain/notes";
import { GROUP_COLORS, GROUP_TEXT } from "@/domain/palette";
import { SCENT_GROUPS } from "@/domain/scentGroups.generated";
import { searchFragrances } from "@/domain/search";
import { ScentTile } from "./fragrance/ScentTile";
import type { Scent } from "./ScentName";
import { SearchField } from "./SearchField";

/**
 * One big tile and eight small ones fill whole rows at 2, 4 and 6 columns, so the wall never has holes.
 * The big one switches sides in every second set.
 */
const SET = 9;
const PAGE = SET * 4;
const isBig = (index: number) => index % SET === (Math.floor(index / SET) % 2 === 0 ? 0 : 4);

export function CatalogList({ scents }: { scents: (Scent & { segment: Segment | null })[] }) {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<Segment | null>(null);
  const [group, setGroup] = useState<NoteGroup | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const deferred = useDeferredValue(query);
  const found = useMemo(
    // A tile's color is its main group, so picking a group turns the whole wall that color.
    // Scents without known notes have a made-up color, so they never count as a match.
    () => searchFragrances(scents, deferred).filter((scent) => (!segment || scent.segment === segment) && (!group || SCENT_GROUPS[scent.slug]?.[0] === group)),
    [scents, deferred, segment, group],
  );
  const shown = found.slice(0, limit);
  const fullSets = Math.floor(shown.length / SET) * SET;
  const filtered = deferred !== "" || segment !== null || group !== null;

  return (
    <div>
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 md:grid-cols-[1fr_auto] md:items-center md:px-8">
        <SearchField id={useId()} value={query} onChange={(next) => { setQuery(next); setLimit(PAGE); }} />
        <div role="group" aria-label="Kind of house" className="flex flex-wrap gap-2">
          {SEGMENTS.map((option) => (
            <button key={option} type="button" className="tag" aria-pressed={segment === option}
              onClick={() => { setSegment(segment === option ? null : option); setLimit(PAGE); }}>
              {SEGMENT_TEXT[option]}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Smells mostly of" className="mt-6 flex overflow-x-auto">
        {NOTE_GROUP_NAMES.map((option) => (
          <button key={option} type="button" aria-pressed={group === option} style={{ background: GROUP_COLORS[option].field }}
            onClick={() => { setGroup(group === option ? null : option); setLimit(PAGE); }}
            className="group flex min-h-16 flex-auto items-center justify-center whitespace-nowrap px-2 font-semibold focus-visible:-outline-offset-4">
            <span className="rounded-full px-3 py-1.5 group-hover:underline group-aria-pressed:bg-ink group-aria-pressed:text-paper">{GROUP_TEXT[option]}</span>
          </button>
        ))}
      </div>

      <p role="status" className={!filtered ? "h-3" : found.length > 0 ? "px-4 py-4 text-center text-soft" : "sr-only"}>{filtered ? `${found.length} found` : ""}</p>
      {found.length === 0 ? (
        <div className="px-4 py-20 text-center">
          <p className="font-display text-4xl leading-none">Nothing here.</p>
          <p className="mt-3 text-soft">{deferred ? <>No match for “{deferred}”{segment || group ? " with these filters" : ""}.</> : "No scent fits both filters."}</p>
          <button type="button" className="btn btn-line mt-6" onClick={() => { setQuery(""); setSegment(null); setGroup(null); setLimit(PAGE); }}>Show everything</button>
        </div>
      ) : (
        // On a wall of one color, thin gaps show which name belongs to which bottle.
        <ul className={`grid grid-cols-2 md:grid-cols-4 ${found.length >= SET ? "lg:grid-cols-6" : ""} ${group ? "gap-1" : ""}`}>
          {shown.map((scent, index) => {
            const big = index < fullSets && isBig(index);
            return <li key={scent.slug} className={big ? "col-span-2 md:row-span-2" : ""}><ScentTile scent={scent} big={big} /></li>;
          })}
        </ul>
      )}
      {found.length > shown.length && (
        <div className="px-4 pt-10 text-center">
          <button type="button" onClick={() => setLimit(limit + PAGE)} className="btn btn-main">Show more</button>
          <p className="mt-3 text-sm text-soft">{shown.length} of {found.length}</p>
        </div>
      )}
    </div>
  );
}
