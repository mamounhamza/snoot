"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { fieldRow } from "@/domain/palette";
import { PRICES_CHECKED } from "@/domain/price";
import { sortWantList, WANT_SORT_TEXT, WANT_SORTS, type WantRow, type WantSort } from "@/domain/wantList";
import { Bottle } from "./Bottle";
import { fitName } from "./fit";
import { EmptyShelf } from "./Page";

/** A pause between wanting and buying: the facts about each scent, without a verdict. */
export function WantList({ rows, sort, onSort, focusHeading }: {
  rows: WantRow[]; sort: WantSort; onSort: (sort: WantSort) => void;
  /** True when a tap on this page led here, because the control that had focus is gone. */
  focusHeading: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (focusHeading) heading.current?.focus(); }, [focusHeading]);
  const sorted = sortWantList(rows, sort);
  const fields = fieldRow(sorted.map(({ slug }) => slug));
  const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";

  return (
    <div className="pb-20 pt-6 md:pt-10">
      <header className={`${inside} pb-6 md:pb-10`}>
        <Link href="/collection" className="link">Whole collection</Link>
        <h1 ref={heading} tabIndex={-1} className="mt-2 text-6xl outline-none md:text-8xl">Your want list</h1>
        {rows.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <p className="text-lg">{rows.length === 1 ? "One scent" : `${rows.length} scents`} to smell before you buy.</p>
            {rows.length > 1 && (
              <div role="group" aria-label="Sort" className="flex gap-2">
                {WANT_SORTS.map((option) => (
                  <button key={option} type="button" className="tag" aria-pressed={sort === option} onClick={() => onSort(option)}>{WANT_SORT_TEXT[option]}</button>
                ))}
              </div>
            )}
          </div>
        )}
      </header>
      {rows.length === 0 ? (
        <div className={inside}>
          <EmptyShelf title="Nothing on it yet">
            <p>Tap “Want to try” on anything that sounds good, and it waits here.</p>
            <Link href="/find" className="btn btn-main">Find something</Link>
          </EmptyShelf>
        </div>
      ) : (
        <>
          <ol>{sorted.map((row, index) => <Want key={row.slug} row={row} field={fields[index]} />)}</ol>
          <p className={`${inside} pt-8 text-sm text-soft`}>
            Compared by listed notes, not by smell. We haven’t checked every note list, and each scent’s page says which. Prices are rough and were checked in {PRICES_CHECKED}.
          </p>
        </>
      )}
    </div>
  );
}

function Want({ row, field }: { row: WantRow; field: string }) {
  return (
    <li className="md:grid md:grid-cols-2">
      <Link href={`/fragrances/${row.slug}`} prefetch={false} style={{ background: field }}
        className="tile flex min-h-72 justify-between gap-2 overflow-hidden pl-4 focus-visible:-outline-offset-4 md:min-h-[430px] md:pl-[max(2rem,calc(50vw-34rem))]">
        <span className="@container flex min-w-0 flex-1 flex-col py-5 md:py-8">
          <span style={{ fontSize: fitName(row.name, "4.5rem") }} className="block font-display leading-[0.92]">{row.name}</span>
          <span className="mt-2 block">{row.brand}{row.concentration && `, ${row.concentration}`}</span>
          <span className="mt-auto block pt-5"><AboutPrice of={row} /></span>
        </span>
        <span className="stage flex flex-none items-end"><Bottle slug={row.slug} height={380} className="h-60 w-auto md:h-[clamp(260px,28vw,380px)]" /></span>
      </Link>
      <div className="flex flex-col px-4 py-6 md:py-8 md:pl-12 md:pr-[max(2rem,calc(50vw-34rem))]">
        <dl className="grid gap-5">
          {row.dupe && (
            <Fact title="Cheapest known dupe">
              <ScentLink scent={row.dupe} />, {row.dupe.priceUsd === null ? "no price yet" : `about $${row.dupe.priceUsd} for ${row.dupe.sizeMl} ml`}.
            </Fact>
          )}
          <Fact title="Closest thing you own"><Closest row={row} /></Fact>
          {row.favorites.length > 0 && <Fact title="Your favorite notes in it">{sentence(row.favorites)}</Fact>}
        </dl>
        <div className="mt-auto pt-6">
          <Link href={`/rank/${row.slug}`} prefetch={false} className="btn btn-main" aria-label={`I tried ${row.name}`}>I tried it</Link>
          <Link href={`/collection/${row.slug}`} prefetch={false} className="link ml-5" aria-label={`Edit ${row.name}`}>Edit</Link>
        </div>
      </div>
    </li>
  );
}

function AboutPrice({ of: { priceUsd, sizeMl } }: { of: WantRow }) {
  if (priceUsd === null) return <span className="font-semibold">No price yet</span>;
  return (
    <>
      <span className="block text-sm">About</span>
      <span className="block font-display text-5xl leading-none md:text-6xl">${priceUsd}</span>
      {sizeMl !== null && <span className="mt-1 block text-sm">for {sizeMl} ml</span>}
    </>
  );
}

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><dt className="text-sm text-soft">{title}</dt><dd className="text-lg leading-snug md:text-xl">{children}</dd></div>;
}

function Closest({ row }: { row: WantRow }) {
  if (row.closest) {
    const { known, shared } = row.closest;
    return (
      <>
        <ScentLink scent={row.closest} own />.{" "}
        {known ? "People compare the two." : `Both have ${words(shared)}.`}
      </>
    );
  }
  return row.hasNotes ? "Nothing you own lists similar notes." : "We don’t have its notes yet, so we can’t tell.";
}

function ScentLink({ scent, own = false }: { scent: { slug: string; name: string; brand: string }; own?: boolean }) {
  return (
    <Link href={`${own ? "/collection" : "/fragrances"}/${scent.slug}`} prefetch={false}
      className="inline-block py-1 font-semibold underline decoration-[1.5px] underline-offset-4 hover:decoration-[3px]">{scent.name} by {scent.brand}</Link>
  );
}

/** "rose, saffron and oud" */
const words = (list: readonly string[]) => (list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list.at(-1)}`);

function sentence(list: readonly string[]): string {
  const text = words(list);
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}
