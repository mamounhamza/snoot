"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  describeFilter, filterCollection, NO_FILTER, OWNERSHIP_FILTERS, OWNERSHIP_FILTER_TEXT, SORT_TEXT, SORTS,
  type CollectionFilter, type ShelfEntry, type Sort,
} from "@/domain/collection";
import { fieldOf } from "@/domain/palette";
import { capitalize, FAMILIES, LABEL_TEXT, OCCASIONS, SEASONS } from "@/domain/labels";
import { isNote, NOTES } from "@/domain/notes";
import { formatScore, REACTION_TEXT, REACTIONS } from "@/domain/ranking";
import type { WantRow } from "@/domain/wantList";
import { Bottle, Swatch } from "./Bottle";
import { AddIcon } from "./icons";
import { Podium, PODIUM_SIZE, type PodiumEntry } from "./Podium";
import { REACTION_COLOR } from "./reactionColor";
import { ScentName } from "./ScentName";
import { WantList } from "./WantList";

/** Anything unexpected in the address falls back to "no filter". */
function pickKnown<T extends string>(value: string | null, known: readonly T[]): T | null {
  return known.find((option) => option === value) ?? null;
}

/** `children` is the page heading. It moves into the podium when there is one. */
export function CollectionView({ entries, wants, unfinishedSlug, children }: {
  entries: ShelfEntry[]; wants: WantRow[]; unfinishedSlug: string | null; children: ReactNode;
}) {
  // Kept in the address, so the back button and a reload keep the same view.
  const params = useSearchParams();
  const [switched, setSwitched] = useState(false);
  const note = params.get("note");
  const filter: CollectionFilter = {
    ownership: pickKnown(params.get("show"), OWNERSHIP_FILTERS) ?? "all",
    season: pickKnown(params.get("season"), SEASONS),
    occasion: pickKnown(params.get("occasion"), OCCASIONS),
    family: pickKnown(params.get("family"), FAMILIES),
    note: note && isNote(note) ? note : null,
    sort: pickKnown(params.get("sort"), SORTS) ?? "rank",
  };
  const view = params.get("view") === "shelf" ? "shelf" : "list";

  function set(name: string, value: string) {
    // The want list is a page of its own, so the other filters don't follow along.
    const toWants = name === "show" && value === "want";
    setSwitched(toWants);
    const next = new URLSearchParams(toWants ? undefined : params);
    if (value) next.set(name, value);
    else next.delete(name);
    window.history.replaceState(null, "", `?${next}`);
  }

  if (filter.ownership === "want") {
    return <WantList rows={wants} sort={params.get("sort") === "price" ? "price" : "newest"} onSort={(sort) => set("sort", sort === "newest" ? "" : sort)} focusHeading={switched} />;
  }

  const onShelf = new Set(entries.flatMap((entry) => entry.scentNotes));
  const shown = filterCollection(entries, filter);
  const active = describeFilter(filter);

  const ranked = shown.filter((entry): entry is ShelfEntry & PodiumEntry => entry.score !== null);
  const isPlain = !active && filter.sort === NO_FILTER.sort && view === "list";
  const podium = isPlain && ranked.length >= PODIUM_SIZE ? ranked.slice(0, PODIUM_SIZE) : [];
  // Already sorted by rank here, so the list picks up at number four.
  const rest = shown.slice(podium.length);
  const unfinished = entries.find((entry) => entry.slug === unfinishedSlug);
  const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";

  return (
    <div className="pb-20">
      {podium.length > 0
        ? <Podium entries={podium} base="/collection">{children}</Podium>
        : <div className={`${inside} pb-2 pt-6 md:pt-10`}>{children}</div>}
      <div className={`${inside} mb-8 grid gap-3 pt-6`}>
        {unfinished && (
          <Link href={`/rank/${unfinished.slug}`} className="mb-3 flex items-center gap-4 rounded-[14px] bg-mist p-2 pr-5 hover:bg-line">
            <Swatch slug={unfinished.slug} size={56} />
            <span className="min-w-0 flex-1">You were ranking {unfinished.name}</span>
            <span className="font-semibold underline decoration-[1.5px] underline-offset-5">Continue</span>
          </Link>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="View" className="flex gap-2">
            <button type="button" className="tag" aria-pressed={view === "list"} onClick={() => set("view", "")}>List</button>
            <button type="button" className="tag" aria-pressed={view === "shelf"} onClick={() => set("view", "shelf")}>Shelf</button>
          </div>
          <label className="flex items-center gap-2">
            <span className="text-sm text-soft">Sort</span>
            <select value={filter.sort} onChange={(event) => set("sort", event.target.value === "rank" ? "" : event.target.value)} className="field w-auto!">
              {SORTS.map((sort) => <option key={sort} value={sort}>{SORT_TEXT[sort]}</option>)}
            </select>
          </label>
        </div>
        <details className="border-y border-line" open={active ? true : undefined}>
          <summary className="group flex min-h-12 list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
            <span className="font-semibold">Filter</span>
            <span className="flex-1 text-soft">{active}</span>
            <span aria-hidden="true" className="text-xl text-soft in-open:rotate-45"><AddIcon size={20} /></span>
          </summary>
          <div className="grid grid-cols-2 gap-3 pb-4 md:grid-cols-5">
            <FilterSelect wide name="Show" value={filter.ownership === "all" ? "" : filter.ownership} empty={OWNERSHIP_FILTER_TEXT.all} onChange={(value) => set("show", value)}
              options={OWNERSHIP_FILTERS.slice(1).map((option) => [option, OWNERSHIP_FILTER_TEXT[option]])} />
            <FilterSelect name="Season" value={filter.season ?? ""} empty="Any season" onChange={(value) => set("season", value)} options={SEASONS.map((season) => [season, capitalize(season)])} />
            <FilterSelect name="Occasion" value={filter.occasion ?? ""} empty="Any occasion" onChange={(value) => set("occasion", value)} options={OCCASIONS.map((occasion) => [occasion, capitalize(occasion)])} />
            <FilterSelect name="Scent family" value={filter.family ?? ""} empty="Any family" onChange={(value) => set("family", value)} options={FAMILIES.map((family) => [family, capitalize(family)])} />
            <FilterSelect name="Has note" value={filter.note ?? ""} empty="Any note" onChange={(value) => set("note", value)}
              options={NOTES.filter((option) => onShelf.has(option)).sort().map((option) => [option, capitalize(option)])} />
          </div>
        </details>
      </div>
      <p role="status" className="sr-only">{shown.length} shown</p>
      {shown.length === 0 ? (
        <div className={`${inside} grid justify-items-center gap-6 py-16 text-center`}>
          <p className="text-lg">Nothing here matches {active.toLowerCase()}.</p>
          <button type="button" className="btn btn-line" onClick={() => window.history.replaceState(null, "", window.location.pathname)}>Clear filters</button>
        </div>
      ) : view === "shelf" ? <Wall entries={shown} championFirst={filter.sort === NO_FILTER.sort} />
        : <div className={inside}><RankedList entries={rest} sort={filter.sort} /></div>}
    </div>
  );
}

function FilterSelect({ name, value, empty, options, onChange, wide = false }: {
  /** Two columns on a phone, so five filters fill the grid. */
  wide?: boolean; name: string; value: string; empty: string; options: [string, string][]; onChange: (value: string) => void;
}) {
  return (
    <label className={`grid gap-1 ${wide ? "col-span-2 md:col-span-1" : ""}`}>
      <span className="text-sm text-soft">{name}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="field">
        <option value="">{empty}</option>
        {options.map(([option, text]) => <option key={option} value={option}>{text}</option>)}
      </select>
    </label>
  );
}

function RankedList({ entries, sort }: { entries: ShelfEntry[]; sort: Sort }) {
  if (sort !== NO_FILTER.sort) return <Rows entries={entries} showWears={sort === "unworn"} />;
  const sections = [
    ...REACTIONS.map((reaction) => ({ title: REACTION_TEXT[reaction], items: entries.filter((entry) => entry.reaction === reaction) })),
    { title: "Not ranked yet", items: entries.filter((entry) => !entry.reaction && entry.label !== "want") },
    { title: LABEL_TEXT.want, items: entries.filter((entry) => entry.label === "want") },
  ].filter((section) => section.items.length > 0);

  return (
    <div className="grid gap-14">
      {sections.map(({ title, items }) => (
        <section key={title} className="md:grid md:grid-cols-[14rem_1fr] md:gap-8">
          <div className="mb-4 md:pt-7">
            <h2 className="text-3xl">{title}</h2>
            {title === LABEL_TEXT.want && <Link href="/collection?show=want" className="link mt-1">Open your want list</Link>}
          </div>
          <Rows entries={items} />
        </section>
      ))}
    </div>
  );
}

/** Says "logged", because a wear nobody logged is one we can't know about. */
function lastWearText(day: string | null): string {
  if (!day) return "No wears logged";
  return `Last logged ${new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}`;
}

function Rows({ entries, showWears = false }: { entries: ShelfEntry[]; showWears?: boolean }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {entries.map((entry) => (
        <li key={entry.slug} className="flex items-center">
          <Link href={`/collection/${entry.slug}`} prefetch={false} className="flex tile min-h-24 min-w-0 flex-1 items-center gap-3 py-3 hover:bg-mist md:gap-5">
            <span className="w-7 text-right font-display text-xl text-soft">
              {entry.rank && <><span className="sr-only">Number </span>{entry.rank}</>}
            </span>
            <Swatch slug={entry.slug} size={76} />
            <span className="min-w-0 flex-1">
              <ScentName scent={entry} />
              {entry.label !== "want" && <span className="text-sm text-leaf">{LABEL_TEXT[entry.label]}</span>}
              {showWears && entry.label !== "want" && <span className="block text-sm">{lastWearText(entry.lastWorn)}</span>}
            </span>
            {entry.score !== null && (
              <span className={`pr-2 font-display text-4xl md:text-5xl ${REACTION_COLOR[entry.reaction!]}`}><span className="sr-only">Score </span>{formatScore(entry.score)}</span>
            )}
          </Link>
          {entry.score === null && entry.label !== "want" && <Link href={`/rank/${entry.slug}`} prefetch={false} className="btn btn-line ml-2" aria-label={`Rank ${entry.name}`}>Rank</Link>}
          {entry.label === "want" && <Link href={`/rank/${entry.slug}`} prefetch={false} className="btn btn-line ml-2" aria-label={`I tried ${entry.name}`}>I tried it</Link>}
        </li>
      ))}
    </ol>
  );
}

/** Every scent as a tile of its own color. By rank, number one gets four tiles' worth of wall. */
function Wall({ entries, championFirst }: { entries: ShelfEntry[]; championFirst: boolean }) {
  return (
    <ol className="grid auto-rows-[minmax(15rem,auto)] grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-5">
      {entries.map((entry, index) => {
        const big = championFirst && index === 0 && entry.rank !== null;
        const isWanted = entry.label === "want";
        return (
          <li key={entry.slug} className={`flex min-w-0 ${big ? "col-span-2 row-span-2" : ""}`} style={{ background: isWanted ? undefined : fieldOf(entry.slug) }}>
            <Link href={`/collection/${entry.slug}`} prefetch={false} className={`tile flex w-full min-w-0 flex-col p-4 pb-0 focus-visible:-outline-offset-4 ${isWanted ? "bg-mist" : ""}`}>
              {entry.score !== null ? (
                <span className={`block font-display leading-[0.9] ${big ? "text-[clamp(6.5rem,34vw,11rem)]" : "text-5xl"}`}>
                  <span className="sr-only">Score </span>{formatScore(entry.score)}
                </span>
              ) : <span className="block leading-tight">{isWanted ? LABEL_TEXT.want : "Not ranked"}</span>}
              <span className={`mt-2 block ${big ? "font-display text-4xl leading-none" : "font-semibold leading-tight"}`}>{entry.name}</span>
              <span className="stage mt-auto block self-end pt-3">
                <Bottle slug={entry.slug} height={big ? 300 : 130} className={`w-auto ${big ? "h-72" : "h-32"} ${isWanted ? "opacity-45" : ""}`} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
