"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { Swatch } from "@/components/Bottle";
import { SearchIcon } from "@/components/icons";
import { ScentName, type Scent } from "@/components/ScentName";
import { searchFragrances, withoutDupeWords } from "@/domain/search";

/** "answer" says what the next page holds, so nobody opens it hoping for more. */
export type SearchableScent = Scent & { answer: string };

const SHOWN = 6;

/** A real name goes first, so a scent that has "clone" or "cheap" in its name is still found. */
function search(scents: SearchableScent[], query: string): SearchableScent[] {
  const found = searchFragrances(scents, query);
  const shorter = withoutDupeWords(query);
  return found.length > 0 || !shorter ? found : searchFragrances(scents, shorter);
}

export function DupeSearch({ scents }: { scents: SearchableScent[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query).trim();
  const found = useMemo(() => (deferred ? search(scents, deferred) : []), [scents, deferred]);

  function openBest(event: React.FormEvent) {
    event.preventDefault();
    // Searches again, because "found" can be one keystroke behind.
    const best = query.trim() && search(scents, query)[0];
    if (best) router.push(`/dupes/${best.slug}`);
  }

  return (
    <form role="search" onSubmit={openBest}>
      <label htmlFor="dupe-search" className="mb-2 block text-lg font-semibold">What do you wish you could afford?</label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center"><SearchIcon size={22} /></span>
        <input id="dupe-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="go"
          placeholder="Any fragrance or house" className="field min-h-15! border-ink! pl-12! text-lg!" />
      </div>
      <p role="status" className="sr-only">{deferred ? `${found.length} found` : ""}</p>
      {deferred && (
        <div className="mt-2 overflow-hidden rounded-[14px] bg-paper">
          {found.length === 0 ? (
            <p className="px-4 py-3">Nothing matches “{deferred}”. <Link href="/fragrances" className="link">See everything we have</Link></p>
          ) : (
            <ul className="divide-y divide-line">
              {found.slice(0, SHOWN).map((scent) => (
                <li key={scent.slug}>
                  <Link href={`/dupes/${scent.slug}`} prefetch={false} className="flex min-h-16 items-center gap-3 px-3 py-2 -outline-offset-3 hover:bg-mist">
                    <Swatch slug={scent.slug} size={48} />
                    <span className="min-w-0 flex-1"><ScentName scent={scent} size="text-base" /></span>
                    <span className="max-w-24 flex-none text-right text-sm">{scent.answer}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {found.length > SHOWN && <p className="border-t border-line px-4 py-3 text-sm text-soft">{found.length - SHOWN} more match. Keep typing.</p>}
        </div>
      )}
    </form>
  );
}
