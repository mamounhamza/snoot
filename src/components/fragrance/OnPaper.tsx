import type { ReactNode } from "react";
import { NoteLink } from "@/components/Notes";
import { capitalize } from "@/domain/labels";
import { allNotes, type Note } from "@/domain/notes";
import { compareOnPaper, type OnPaperScent } from "@/domain/onPaper";
import { fieldPair } from "@/domain/palette";
import { PRICES_CHECKED } from "@/domain/price";
import { HALF_LEFT, HALF_RIGHT, NameBar } from "./NameBar";
import { notesOrigin } from "./words";

type Side = OnPaperScent & { slug: string; name: string; sourceUrl: string | null };

/** Everything we know about two scents, each on its own color. Works before anyone has voted. */
export function OnPaper({ a, b }: { a: Side; b: Side }) {
  const { shared, onlyA, onlyB, same, different } = compareOnPaper(a, b);
  const fields = fieldPair(a.slug, b.slug);
  const bothKnown = allNotes(a.notes).length > 0 && allNotes(b.notes).length > 0;
  const noteList = (scent: Side, only: Note[]) =>
    allNotes(scent.notes).length === 0 ? "We don’t know its notes yet"
      : only.length === 0 ? "Nothing the other one doesn’t have"
      : <ul className="lg:columns-2">{only.map((note) => <li key={note}>{capitalize(note)}</li>)}</ul>;
  const rows: { term: string; values: [ReactNode, ReactNode] }[] = [
    { term: bothKnown ? "Only in this one" : "Notes", values: [noteList(a, onlyA), noteList(b, onlyB)] },
    ...different.map((fact) => ({ term: fact.term, values: [fact.a, fact.b] as [string, string] })),
  ];

  return (
    <section aria-labelledby="paper" className="mt-16 md:mt-24">
      <div className="mx-auto mb-8 w-full max-w-6xl px-4 md:px-8">
        <h2 id="paper" className="text-5xl md:text-7xl">On paper</h2>
        {bothKnown && (
          <>
            <p className="mt-3 text-lg">{shared.length === 0 ? "They have no notes in common." : `They have ${shared.length} ${shared.length === 1 ? "note" : "notes"} in common.`}</p>
            {shared.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{shared.map((note) => <NoteLink key={note} note={note} />)}</div>}
          </>
        )}
      </div>
      <div>
        <NameBar a={a} b={b} className="z-10" />
        <dl className="grid grid-cols-2">
          {rows.flatMap(({ term, values }) => values.map((value, index) => (
            <div key={`${term} ${index}`} style={{ background: fields[index] }} className={`min-w-0 pb-7 pt-3 md:pb-10 ${index === 0 ? HALF_LEFT : HALF_RIGHT}`}>
              <dt className="text-sm md:text-base"><span className="sr-only">{index === 0 ? a.name : b.name}: </span>{term}</dt>
              <dd className="mt-1.5 font-display text-[1.375rem] leading-[1.15] wrap-anywhere md:text-4xl md:leading-[1.1]">{value}</dd>
            </div>
          )))}
        </dl>
      </div>
      <div className="mx-auto mt-5 w-full max-w-6xl px-4 md:px-8">
        {same.length > 0 && <p className="text-lg"><strong>Same for both:</strong> {same.join(" / ").toLowerCase().replace("middle eastern", "Middle Eastern")}</p>}
        <p className="mt-2 max-w-prose text-sm text-soft">
          {bothKnown && `${notesOrigin(a, b)} Matching lists don’t promise a matching smell. `}
          {a.priceUsd === null && b.priceUsd === null ? "We have no price for either yet." : `Prices are from ${PRICES_CHECKED}, and shops differ.`}
        </p>
      </div>
    </section>
  );
}
