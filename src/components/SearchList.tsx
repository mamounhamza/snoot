"use client";

import { useDeferredValue, useId, useMemo, useState, type ReactNode } from "react";
import { searchFragrances } from "@/domain/search";
import { SearchIcon } from "./icons";
import type { Scent } from "./ScentName";

const SHOWN = 30;

export function SearchList<T extends Scent>({ scents, renderRow, renderEmpty, autoFocus = false }: {
  scents: T[]; renderRow: (scent: T) => ReactNode; renderEmpty: (query: string) => ReactNode; autoFocus?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const deferred = useDeferredValue(query);
  const found = useMemo(() => searchFragrances(scents, deferred), [scents, deferred]);
  const shown = showAll ? found : found.slice(0, SHOWN);
  const inputId = useId();

  return (
    <div>
      <label htmlFor={inputId} className="sr-only">Search by name or brand</label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-smoke"><SearchIcon size={20} /></span>
        <input id={inputId} type="search" value={query} onChange={(event) => { setQuery(event.target.value); setShowAll(false); }}
          autoFocus={autoFocus} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="search"
          placeholder="Search by name or brand" className="field pl-11!" />
      </div>
      <p role="status" className="sr-only">{deferred ? `${found.length} found` : ""}</p>
      {found.length === 0 ? renderEmpty(deferred) : (
        <ul className="mt-4 divide-y divide-plank">{shown.map((scent) => <li key={scent.slug}>{renderRow(scent)}</li>)}</ul>
      )}
      {found.length > shown.length && (
        <button type="button" onClick={() => setShowAll(true)} className="btn btn-line mt-6 w-full">Show all {found.length}</button>
      )}
    </div>
  );
}
