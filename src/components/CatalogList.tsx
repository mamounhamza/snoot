"use client";

import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  catalogFilterFromParams, catalogUrl, NO_CATALOG_FILTER, pagesFromParam, PRICE_LIMITS, viewCatalog,
  type CatalogFilter, type CatalogScent, type CatalogView,
} from "@/domain/catalog";
import { capitalize, SEASONS, SEGMENTS, SEGMENT_TEXT } from "@/domain/labels";
import { NOTE_GROUP_NAMES } from "@/domain/notes";
import { GROUP_COLORS, GROUP_TEXT } from "@/domain/palette";
import { ScentWall, WALL_PAGE } from "./fragrance/ScentWall";
import { SearchField } from "./SearchField";

/** Safari refuses more than about 100 address changes in 10 seconds, so typing waits for a short pause. */
const PAUSE = 300;

/**
 * The filters live in the address, so the back button, a reload and a shared link all keep them.
 * Changing the address this way redraws the list without asking the server again.
 */
export function CatalogList({ scents }: { scents: CatalogScent[] }) {
  const params = useSearchParams();
  const inAddress = useMemo(() => catalogFilterFromParams(params), [params]);
  const pages = pagesFromParam(params.get("page"));
  const { query, type, flush } = useTypedQuery(inAddress.query);
  const deferred = useDeferredValue(query);
  const { found, counts, hidden } = useMemo(() => viewCatalog(scents, { ...inAddress, query: deferred }), [scents, inAddress, deferred]);
  const { segment, group, season, maxPrice } = inAddress;
  const shown = found.slice(0, pages * WALL_PAGE);
  const filtered = catalogUrl({ ...inAddress, query: deferred }) !== "/fragrances";

  /** Every tap is a step you can go back from. */
  function pick(change: Partial<CatalogFilter>) {
    flush(change.query ?? query);
    window.history.pushState(null, "", catalogUrl({ ...filterNow(), query, ...change }));
  }
  const clear = () => pick(NO_CATALOG_FILTER);

  return (
    <div>
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SearchField id={useId()} value={query} onChange={type} />
      </div>
      {/* One line you can push sideways on a phone, so the bottles start on the first screen. */}
      <div className="mx-auto mt-3 flex w-full max-w-6xl gap-x-6 gap-y-2 overflow-x-auto px-4 py-1 md:flex-wrap md:px-8">
        <Options label="Kind of house" options={SEGMENTS} counts={counts.segment} picked={segment} onPick={(option) => pick({ segment: option })} textOf={(option) => SEGMENT_TEXT[option]} />
        <Options label="Price" options={PRICE_LIMITS} counts={counts.maxPrice} picked={maxPrice} onPick={(option) => pick({ maxPrice: option })} textOf={(option) => `Under $${option}`} />
        <Options label="Often worn in" options={SEASONS} counts={counts.season} picked={season} onPick={(option) => pick({ season: option })} textOf={capitalize} />
      </div>

      <div role="group" aria-label="Smells mostly of" className="mt-4 flex overflow-x-auto">
        {NOTE_GROUP_NAMES.map((option) => (
          <button key={option} type="button" aria-pressed={group === option} disabled={counts.group[option] === 0 && group !== option}
            style={{ background: GROUP_COLORS[option].field }} onClick={() => pick({ group: group === option ? null : option })}
            className="group flex min-h-16 flex-auto items-center justify-center whitespace-nowrap px-2 font-semibold focus-visible:-outline-offset-4 disabled:cursor-default">
            <span className="rounded-full px-3 py-1.5 group-hover:underline group-disabled:no-underline group-disabled:opacity-45 group-aria-pressed:bg-ink group-aria-pressed:text-paper">
              {GROUP_TEXT[option]} <span className="font-normal">{counts.group[option]}</span>
            </span>
          </button>
        ))}
      </div>

      <div className={filtered && found.length > 0 ? "mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-5 px-4 py-3 md:px-8" : ""}>
        <p role="status" className={!filtered ? "h-3" : found.length === 0 ? "sr-only" : ""}>
          {filtered && <><strong>{found.length} found.</strong> <span className="text-soft">{describeHidden(hidden)}</span></>}
        </p>
        {filtered && found.length > 0 && <button type="button" className="link" onClick={clear}>Clear filters</button>}
      </div>

      {found.length > 0 ? <ScentWall scents={shown} sameColor={group !== null} /> : (
        <div className="px-4 py-20 text-center">
          <p className="font-display text-4xl leading-none">Nothing here.</p>
          <p className="mx-auto mt-3 max-w-md text-soft">
            {deferred ? <>No match for “{deferred}”{catalogUrl(inAddress) !== catalogUrl({ ...NO_CATALOG_FILTER, query: inAddress.query }) ? " with these filters" : ""}.</> : "No scent fits all of that at once."}
            {" "}{describeHidden(hidden)}
          </p>
          <button type="button" className="btn btn-line mt-6" onClick={clear}>Show everything</button>
        </div>
      )}
      {found.length > shown.length && (
        <div className="px-4 pt-10 text-center">
          {/* Kept in the address too, so coming back from a scent lands on the same spot. */}
          <button type="button" className="btn btn-main" onClick={() => window.history.replaceState(null, "", catalogUrl({ ...filterNow(), query }, pages + 1))}>Show more</button>
          <p className="mt-3 text-sm text-soft">{shown.length} of {found.length}</p>
        </div>
      )}
    </div>
  );
}

/** Read at the moment of a change, because after two quick taps the page itself is still one behind. */
const filterNow = () => catalogFilterFromParams(new URLSearchParams(window.location.search));

/** The text box answers at once, and the address follows after a pause. */
function useTypedQuery(inAddress: string) {
  const [query, setQuery] = useState(inAddress);
  // The last text that this box itself put in the address.
  const [written, setWritten] = useState(inAddress);
  const [seen, setSeen] = useState(inAddress);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // The address changed without us, for example through the back button, so the box follows it.
  if (inAddress !== seen) {
    setSeen(inAddress);
    if (inAddress !== written) {
      setWritten(inAddress);
      setQuery(inAddress);
    }
  }

  function flush(text: string) {
    clearTimeout(timer.current);
    setQuery(text);
    setWritten(text.trim());
  }
  function type(text: string) {
    setQuery(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setWritten(text.trim());
      window.history.replaceState(null, "", catalogUrl({ ...filterNow(), query: text }));
    }, PAUSE);
  }
  return { query, type, flush };
}

/** One row of choices, each with the number of scents it leads to. A dead end can't be picked. */
function Options<T extends string | number>({ label, options, counts, picked, onPick, textOf }: {
  label: string; options: readonly T[]; counts: Record<T, number>; picked: T | null; onPick: (option: T | null) => void; textOf: (option: T) => string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-none gap-2 md:flex-wrap">
      {options.map((option) => (
        <button key={option} type="button" className="tag whitespace-nowrap disabled:cursor-default disabled:opacity-45" aria-pressed={picked === option}
          disabled={counts[option] === 0 && picked !== option} onClick={() => onPick(picked === option ? null : option)}>
          {textOf(option)} <span className={`text-sm ${picked === option ? "" : "text-soft"}`}>{counts[option]}</span>
        </button>
      ))}
    </div>
  );
}

function describeHidden({ price, season }: CatalogView["hidden"]): string {
  const parts = [price > 0 && `${price} with no known price`, season > 0 && `${season} with no season listed`].filter(Boolean);
  if (parts.length === 0) return "";
  return `${parts.join(" and ")} ${price + season === 1 ? "is" : "are"} hidden.`;
}
