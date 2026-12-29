"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  describeFilter, filterCollection, NO_FILTER, OWNERSHIP_FILTERS, OWNERSHIP_FILTER_TEXT, SORT_TEXT, SORTS,
  type CollectionEntry, type CollectionFilter,
} from "@/domain/collection";
import { capitalize, FAMILIES, LABEL_TEXT, OCCASIONS, SEASONS } from "@/domain/labels";
import { formatScore, REACTION_TEXT, REACTIONS } from "@/domain/ranking";
import { Bottle } from "./Bottle";
import { AddIcon } from "./icons";
import { REACTION_COLOR } from "./reactionColor";
import { ScentName } from "./ScentName";

/** Anything unexpected in the address falls back to "no filter". */
function pickKnown<T extends string>(value: string | null, known: readonly T[]): T | null {
  return known.find((option) => option === value) ?? null;
}

export function CollectionView({ entries }: { entries: CollectionEntry[] }) {
  // Kept in the address, so the back button and a reload keep the same view.
  const params = useSearchParams();
  const filter: CollectionFilter = {
    ownership: pickKnown(params.get("show"), OWNERSHIP_FILTERS) ?? "all",
    season: pickKnown(params.get("season"), SEASONS),
    occasion: pickKnown(params.get("occasion"), OCCASIONS),
    family: pickKnown(params.get("family"), FAMILIES),
    sort: pickKnown(params.get("sort"), SORTS) ?? "rank",
  };
  const view = params.get("view") === "shelf" ? "shelf" : "list";

  function set(name: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    window.history.replaceState(null, "", `?${next}`);
  }

  const shown = filterCollection(entries, filter);
  const active = describeFilter(filter);

  return (
    <div>
      <div className="mb-6 grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="View" className="flex gap-2">
            <button type="button" className="tag" aria-pressed={view === "list"} onClick={() => set("view", "")}>List</button>
            <button type="button" className="tag" aria-pressed={view === "shelf"} onClick={() => set("view", "shelf")}>Shelf</button>
          </div>
          <label className="flex items-center gap-2">
            <span className="text-sm text-smoke">Sort</span>
            <select value={filter.sort} onChange={(event) => set("sort", event.target.value === "rank" ? "" : event.target.value)} className="field w-auto!">
              {SORTS.map((sort) => <option key={sort} value={sort}>{SORT_TEXT[sort]}</option>)}
            </select>
          </label>
        </div>
        <details className="border-y border-plank" open={active ? true : undefined}>
          <summary className="group flex min-h-12 list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
            <span className="font-semibold">Filter</span>
            <span className="flex-1 text-lamp">{active}</span>
            <span aria-hidden="true" className="text-xl text-smoke in-open:rotate-45"><AddIcon size={20} /></span>
          </summary>
          <div className="grid grid-cols-2 gap-3 pb-4 md:grid-cols-4">
            <FilterSelect name="Show" value={filter.ownership === "all" ? "" : filter.ownership} empty={OWNERSHIP_FILTER_TEXT.all} onChange={(value) => set("show", value)}
              options={OWNERSHIP_FILTERS.slice(1).map((option) => [option, OWNERSHIP_FILTER_TEXT[option]])} />
            <FilterSelect name="Season" value={filter.season ?? ""} empty="Any season" onChange={(value) => set("season", value)} options={SEASONS.map((season) => [season, capitalize(season)])} />
            <FilterSelect name="Occasion" value={filter.occasion ?? ""} empty="Any occasion" onChange={(value) => set("occasion", value)} options={OCCASIONS.map((occasion) => [occasion, capitalize(occasion)])} />
            <FilterSelect name="Scent family" value={filter.family ?? ""} empty="Any family" onChange={(value) => set("family", value)} options={FAMILIES.map((family) => [family, capitalize(family)])} />
          </div>
        </details>
      </div>
      <p role="status" className="sr-only">{shown.length} shown</p>
      {shown.length === 0 ? (
        <div className="grid justify-items-center gap-4 py-16 text-center">
          <p>Nothing here matches {active.toLowerCase()}.</p>
          <button type="button" className="btn btn-line" onClick={() => window.history.replaceState(null, "", window.location.pathname)}>Clear filters</button>
        </div>
      ) : view === "shelf" ? <Shelf entries={shown} /> : <RankedList entries={shown} grouped={filter.sort === NO_FILTER.sort} />}
    </div>
  );
}

function FilterSelect({ name, value, empty, options, onChange }: {
  name: string; value: string; empty: string; options: [string, string][]; onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1">
      <span className="text-sm text-smoke">{name}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="field">
        <option value="">{empty}</option>
        {options.map(([option, text]) => <option key={option} value={option}>{text}</option>)}
      </select>
    </label>
  );
}

function RankedList({ entries, grouped }: { entries: CollectionEntry[]; grouped: boolean }) {
  if (!grouped) return <Rows entries={entries} />;
  const sections = [
    ...REACTIONS.map((reaction) => ({ title: REACTION_TEXT[reaction], items: entries.filter((entry) => entry.reaction === reaction) })),
    { title: "Not ranked yet", items: entries.filter((entry) => !entry.reaction && entry.label !== "want") },
    { title: LABEL_TEXT.want, items: entries.filter((entry) => entry.label === "want") },
  ].filter((section) => section.items.length > 0);

  return (
    <div className="grid gap-12">
      {sections.map(({ title, items }) => (
        <section key={title}>
          <h2 className="mb-2 text-2xl">{title}</h2>
          <Rows entries={items} />
        </section>
      ))}
    </div>
  );
}

function Rows({ entries }: { entries: CollectionEntry[] }) {
  return (
    <ol className="divide-y divide-plank border-y border-plank">
      {entries.map((entry) => (
        <li key={entry.slug} className="flex items-center">
          <Link href={`/collection/${entry.slug}`} prefetch={false} className="flex min-h-22 min-w-0 flex-1 items-center gap-3 py-2 hover:bg-alcove">
            <span className="w-7 text-right font-display text-lg font-semibold text-smoke">
              {entry.rank && <><span className="sr-only">Number </span>{entry.rank}</>}
            </span>
            <Bottle slug={entry.slug} height={68} />
            <span className="min-w-0 flex-1">
              <ScentName scent={entry} />
              {entry.label !== "want" && <span className="text-sm text-patina">{LABEL_TEXT[entry.label]}</span>}
            </span>
            {entry.score !== null && (
              <span className={`pr-2 font-display text-3xl font-semibold ${REACTION_COLOR[entry.reaction!]}`}><span className="sr-only">Score </span>{formatScore(entry.score)}</span>
            )}
          </Link>
          {entry.score === null && entry.label !== "want" && <Link href={`/rank/${entry.slug}`} prefetch={false} className="btn btn-line ml-2" aria-label={`Rank ${entry.name}`}>Rank</Link>}
          {entry.label === "want" && <Link href={`/rank/${entry.slug}`} prefetch={false} className="btn btn-line ml-2" aria-label={`I tried ${entry.name}`}>I tried it</Link>}
        </li>
      ))}
    </ol>
  );
}

/** No gap between columns, so each row's planks join into one long shelf. */
function Shelf({ entries }: { entries: CollectionEntry[] }) {
  return (
    <ol className="grid grid-cols-3 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
      {entries.map((entry) => (
        <li key={entry.slug} className="flex">
          <Link href={`/collection/${entry.slug}`} prefetch={false} className="group flex w-full flex-col">
            <span className="flex h-32 items-end justify-center">
              <span className={entry.rank === 1 ? "lit" : ""}>
                <Bottle slug={entry.slug} height={120} className={`h-30 w-auto transition-transform group-hover:-translate-y-1 ${entry.label === "want" ? "opacity-45" : ""}`} />
              </span>
            </span>
            <span className="plank" aria-hidden="true" />
            <span className="block px-1.5 pt-3 text-center">
              <span className="block font-display text-xl font-semibold text-lamp">
                {entry.score !== null ? <><span className="sr-only">Score </span>{formatScore(entry.score)}</> : <span className="font-body text-sm text-smoke">{entry.label === "want" ? LABEL_TEXT.want : "Not ranked"}</span>}
              </span>
              <span className="block text-sm leading-snug">{entry.name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
