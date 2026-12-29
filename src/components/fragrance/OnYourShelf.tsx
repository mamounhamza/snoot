import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import { fitName } from "@/components/fit";
import type { CollectionEntry } from "@/domain/collection";
import { sharedNotes } from "@/domain/dupes";
import type { NotePyramid } from "@/domain/notes";
import { fieldRow } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import { joinWords } from "./words";

export type ShelfEntry = CollectionEntry & { notes: NotePyramid };

const NOTES_NAMED = 3;

/** "Do I already own this?" for a scent you don't own. "known" are pairs people compare, "similar" only share notes. */
export function OnYourShelf({ notes, known, similar }: { notes: NotePyramid; known: ShelfEntry[]; similar: ShelfEntry[] }) {
  const entries = [...known, ...similar];
  const fields = fieldRow(entries.map((entry) => entry.slug));
  return (
    <section aria-labelledby="shelf" className="pt-12 md:pt-20">
      <div className="mx-auto mb-6 w-full max-w-6xl px-4 md:mb-8 md:px-8">
        <h2 id="shelf" className="text-5xl md:text-7xl">Closest on your shelf</h2>
        <p className="mt-3 max-w-prose text-lg">
          {known.length === 1 ? "You own the one people compare to this."
            : known.length > 1 ? `You own ${known.length} that people compare to this.`
            : similar.length > 0 ? "Before you buy the same idea twice."
            : "Nothing you own lists similar notes. This would be a new idea for you."}
        </p>
      </div>
      {entries.length > 0 && (
        <ul className={`grid ${entries.length === 1 ? "" : entries.length === 2 ? "md:grid-cols-2" : "md:grid-cols-[1.3fr_1fr_1fr]"}`}>
          {entries.map((entry, index) => (
            <li key={entry.slug} style={{ background: fields[index] }}>
              <Link href={`/collection/${entry.slug}`} prefetch={false}
                className={`tile flex h-full min-h-52 justify-between gap-3 overflow-hidden px-4 pt-5 focus-visible:-outline-offset-4 md:min-h-80 ${index === 0 ? "md:pl-[max(2rem,calc(50vw-34rem))]" : "md:pl-6"}`}>
                <span className="@container flex min-w-0 flex-1 flex-col justify-between gap-5 pb-5">
                  <span>
                    <span style={{ fontSize: fitName(entry.name, "2.5rem") }} className="block font-display leading-[0.95] wrap-anywhere">{entry.name}</span>
                    <span className="mt-1.5 block">{entry.brand}</span>
                    <span className="mt-2 block text-sm font-semibold leading-tight">
                      {index < known.length ? "People compare the two" : `Both have ${joinWords(sharedNotes(notes, entry.notes).slice(0, NOTES_NAMED))}`}
                    </span>
                  </span>
                  <span className="block">
                    {entry.score === null ? "You haven’t ranked it" : <><span className="block text-sm">You gave it</span><span className="mt-1 block font-display text-6xl leading-[0.85]">{formatScore(entry.score)}</span></>}
                  </span>
                </span>
                <span className="stage flex flex-none items-end"><Bottle slug={entry.slug} height={250} className="h-44 w-auto md:h-60" /></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="mx-auto mt-4 w-full max-w-6xl px-4 text-sm text-soft md:px-8">Compared by notes, not by smell.</p>
    </section>
  );
}
