"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logWearAction, removeWearAction, type ActionResult } from "@/app/actions";
import type { CollectionEntry } from "@/domain/collection";
import { fieldOf } from "@/domain/palette";
import { searchFragrances } from "@/domain/search";
import { dayName, mostWorn, type WearLog } from "@/domain/wear";
import { Bottle } from "../Bottle";
import { ErrorNote } from "../Page";
import { ScentName } from "../ScentName";
import { SearchField } from "../SearchField";
import { useSave } from "../useSave";

const SHOWN = 6;

/** One day of the calendar: what was worn, and a tap to add what is missing. */
export function DayPanel({ day, today, shelf, wears, reveal }: {
  day: string; today: string; shelf: CollectionEntry[]; wears: WearLog[];
  /** True once the person picked a day, so the page doesn't jump when it first opens. */
  reveal: boolean;
}) {
  const [query, setQuery] = useState("");
  const { busy, error, save } = useSave();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (reveal) heading.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [reveal]);

  const wornIds = new Set(wears.filter((wear) => wear.wornOn === day).map((wear) => wear.fragranceId));
  const worn = shelf.filter((entry) => wornIds.has(entry.fragranceId));
  // What someone wears most is what they most likely wore, so it needs no typing.
  const counts = new Map(mostWorn(wears).map(({ fragranceId, count }) => [fragranceId, count]));
  const rest = shelf.filter((entry) => !wornIds.has(entry.fragranceId))
    .sort((a, b) => (counts.get(b.fragranceId) ?? 0) - (counts.get(a.fragranceId) ?? 0) || (a.rank ?? 9999) - (b.rank ?? 9999));
  const found = searchFragrances(rest, query);

  async function change(work: () => Promise<ActionResult<void>>) {
    if (!(await save(work))) return;
    setQuery("");
    // The button that was pressed is gone now, so keyboard focus needs a new place.
    heading.current?.focus({ preventScroll: true });
  }

  return (
    <section aria-labelledby="day" className="mt-8">
      {/* The margin leaves room to see the panel under the heading, above the phone's tab bar. */}
      <h3 id="day" ref={heading} tabIndex={-1} aria-live="polite" className="scroll-mb-80 font-display text-3xl leading-none outline-none md:text-4xl">{dayName(day, today)}</h3>
      {worn.length > 0 && (
        <ul className="mt-4 grid gap-1.5">
          {worn.map((entry) => (
            <li key={entry.fragranceId} className="flex min-h-24 items-center gap-3 overflow-clip rounded-[14px] pl-3 pr-4" style={{ background: fieldOf(entry.slug) }}>
              <Link href={`/collection/${entry.slug}`} className="tile flex min-h-24 min-w-0 flex-1 items-center gap-4 focus-visible:outline-offset-[-3px]">
                <span className="stage self-end"><Bottle slug={entry.slug} height={86} /></span>
                <span className="sr-only">Wore </span>
                <span className="min-w-0 py-2"><ScentName scent={entry} onColor /></span>
              </Link>
              <button type="button" className="tag" disabled={busy} aria-label={`Remove ${entry.name}`} onClick={() => void change(() => removeWearAction(entry.slug, day))}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      {rest.length > 0 && (
        <div className="mt-4 grid gap-4">
          <p className="text-lg">{worn.length > 0 ? "Wore something else too?" : day === today ? "Nothing logged yet. What are you wearing?" : "Nothing logged. What did you wear?"}</p>
          {rest.length > SHOWN && <SearchField id="day-search" value={query} onChange={setQuery} />}
          {found.length === 0 ? <p role="status">Nothing on your shelf matches that.</p> : (
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
              {found.slice(0, SHOWN).map((entry) => (
                <li key={entry.fragranceId}>
                  <button type="button" disabled={busy} aria-label={`Add ${entry.name}`} onClick={() => void change(() => logWearAction(entry.slug, day))} className="tile block w-full text-left">
                    <span className="flex h-28 items-end justify-center overflow-clip rounded-[14px]" style={{ background: fieldOf(entry.slug) }}>
                      <span className="stage"><Bottle slug={entry.slug} height={96} /></span>
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-sm font-semibold leading-tight">{entry.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {error && <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>}
    </section>
  );
}
