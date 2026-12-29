"use client";

import { useDeferredValue, useId, useMemo, useState, type ReactNode } from "react";
import { searchFragrances } from "@/domain/search";
import type { Scent } from "./ScentName";
import { SearchField } from "./SearchField";

const SHOWN = 30;

export function SearchList<T extends Scent>({ scents, renderRow, renderEmpty, renderAfter, autoFocus = false }: {
  scents: T[]; renderRow: (scent: T) => ReactNode; renderEmpty: (query: string) => ReactNode;
  /** Below the results, because a loose match can hide that the right scent is missing. */
  renderAfter?: (query: string) => ReactNode; autoFocus?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const deferred = useDeferredValue(query);
  const found = useMemo(() => searchFragrances(scents, deferred), [scents, deferred]);
  const shown = showAll ? found : found.slice(0, SHOWN);

  return (
    <div>
      <SearchField id={useId()} value={query} onChange={(next) => { setQuery(next); setShowAll(false); }} autoFocus={autoFocus} />
      <p role="status" className="sr-only">{deferred ? `${found.length} found` : ""}</p>
      {found.length === 0 ? renderEmpty(deferred) : (
        <ul className="mt-4 divide-y divide-line">{shown.map((scent) => <li key={scent.slug}>{renderRow(scent)}</li>)}</ul>
      )}
      {found.length > shown.length && (
        <button type="button" onClick={() => setShowAll(true)} className="btn btn-line mt-6 w-full">Show all {found.length.toLocaleString("en-US")}</button>
      )}
      {found.length > 0 && renderAfter?.(query.trim())}
    </div>
  );
}
