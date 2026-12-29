"use client";

import { useRouter } from "next/navigation";
import { useDeferredValue, useId, useMemo, useRef, useState } from "react";
import { matchupSlug } from "@/domain/matchup";
import { searchFragrances } from "@/domain/search";
import { Swatch } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";

const SHOWN = 5;

/** Two searches side by side. A menu of the whole catalog would be far too long to scroll. */
export function MatchupPicker({ scents }: { scents: Scent[] }) {
  const router = useRouter();
  const [first, setFirst] = useState<Scent | null>(null);
  const [second, setSecond] = useState<Scent | null>(null);
  const form = useRef<HTMLFormElement>(null);

  // The button that was pressed is gone after a pick, so focus goes to the next thing to do.
  const moveOn = () => requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("input, button[type=submit]")?.focus());

  function compare(event: React.FormEvent) {
    event.preventDefault();
    if (first && second) router.push(`/matchups/${matchupSlug(first.slug, second.slug)}`);
  }

  return (
    <form ref={form} className="grid gap-6" onSubmit={compare}>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Slot label="First fragrance" scents={scents} picked={first} taken={second} onPick={(scent) => { setFirst(scent); if (scent) moveOn(); }} />
        <Slot label="Second fragrance" scents={scents} picked={second} taken={first} onPick={(scent) => { setSecond(scent); if (scent) moveOn(); }} />
      </div>
      <div><button type="submit" className="btn btn-main" disabled={!first || !second}>Compare</button></div>
    </form>
  );
}

function Slot({ label, scents, picked, taken, onPick }: {
  label: string; scents: Scent[]; picked: Scent | null; taken: Scent | null; onPick: (scent: Scent | null) => void;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const found = useMemo(
    () => (deferred.trim() ? searchFragrances(scents, deferred).filter((scent) => scent.slug !== taken?.slug).slice(0, SHOWN) : []),
    [scents, deferred, taken],
  );

  if (picked) {
    return (
      <div role="group" aria-label={label} className="grid gap-2">
        <span className="font-semibold">{label}</span>
        <div className="flex min-h-20 items-center gap-4 rounded-[14px] bg-mist p-1.5 pr-4">
          <Swatch slug={picked.slug} size={68} />
          <span className="min-w-0 flex-1"><ScentName scent={picked} /></span>
          <button type="button" className="tag" aria-label={`Change ${picked.name}`} onClick={() => { setQuery(""); onPick(null); }}>Change</button>
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input id={id} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or brand"
        autoComplete="off" autoCorrect="off" spellCheck={false} className="field min-h-[60px]! text-lg!"
        // Enter takes the best match, instead of sending a half-filled form.
        onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); if (found[0]) onPick(found[0]); } }} />
      <p role="status" className={found.length === 0 && deferred.trim() ? "text-soft" : "sr-only"}>
        {deferred.trim() && (found.length === 0 ? "Nothing by that name yet." : `${found.length} shown`)}
      </p>
      {found.length > 0 && (
        <ul className="divide-y divide-line border-y border-line">
          {found.map((scent) => (
            <li key={scent.slug}>
              <button type="button" onClick={() => onPick(scent)} className="flex min-h-20 w-full items-center gap-4 px-1 text-left hover:bg-mist">
                <Swatch slug={scent.slug} size={64} />
                <span className="min-w-0 flex-1"><ScentName scent={scent} /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
