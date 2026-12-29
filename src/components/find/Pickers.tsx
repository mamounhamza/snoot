"use client";

import { useState, type ReactNode } from "react";
import { capitalize, SEASONS, SEGMENT_TEXT, SEGMENTS } from "@/domain/labels";
import { NOTE_GROUP_NAMES, NOTE_GROUPS, type Note, type NoteGroup } from "@/domain/notes";
import { GROUP_COLORS, GROUP_TEXT } from "@/domain/palette";
import type { Wish } from "@/domain/recommend";
import { avoidsAll, toggleNote, toggleWholeGroup, type NoteList } from "./edits";
import type { ChangeWish } from "./FindView";

const BUDGETS = [40, 60, 100, 200];

/** Everything the text box can say, by hand. */
export function Pickers({ wish, change }: { wish: Wish; change: ChangeWish }) {
  const [list, setList] = useState<NoteList>("love");
  const [open, setOpen] = useState<NoteGroup | null>(null);
  const budgets = wish.maxPrice === null || BUDGETS.includes(wish.maxPrice) ? BUDGETS : [...BUDGETS, wish.maxPrice].sort((a, b) => a - b);

  return (
    <section aria-labelledby="pick-notes" className="pt-12 md:pt-16">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-6 gap-y-4 px-4 md:px-8">
        <h2 id="pick-notes" className="text-4xl md:text-5xl">{list === "love" ? "Pick what you love" : "Rule things out"}</h2>
        <div role="group" aria-label="Which list" className="flex gap-2">
          <button type="button" className="tag" aria-pressed={list === "love"} onClick={() => setList("love")}>Love</button>
          <button type="button" className="tag" aria-pressed={list === "avoid"} onClick={() => setList("avoid")}>Avoid</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 lg:grid-cols-9">
        {NOTE_GROUP_NAMES.map((group) => {
          const chosen = wish[list].filter((note) => (NOTE_GROUPS[group] as readonly Note[]).includes(note));
          return (
            <button key={group} type="button" aria-expanded={open === group} aria-controls="group-notes" onClick={() => setOpen(open === group ? null : group)}
              className="flex h-28 min-w-0 flex-col justify-between p-2.5 text-left -outline-offset-4! sm:p-4 lg:h-44" style={{ background: GROUP_COLORS[group].field }}>
              <span className="font-display text-[1.25rem] leading-none sm:text-2xl">{GROUP_TEXT[group]}</span>
              <span className="flex w-full items-end justify-between gap-1 text-sm font-semibold">
                <span>{chosen.length > 0 && (avoidsAll(wish, group) ? "All out" : `${chosen.length} ${list === "love" ? "picked" : "out"}`)}</span>
                <span aria-hidden="true" className="text-2xl leading-none">{open === group ? "−" : "+"}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div id="group-notes">
        {open && (
          <div className="py-6 md:py-8" style={{ background: GROUP_COLORS[open].field }}>
            <div role="group" aria-label={`${GROUP_TEXT[open]}: ${list === "love" ? "notes you love" : "notes to avoid"}`} className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 md:px-8">
              {list === "avoid" && <button type="button" className="tag font-semibold" aria-pressed={avoidsAll(wish, open)} onClick={() => change((now) => toggleWholeGroup(now, open))}>All of it</button>}
              {NOTE_GROUPS[open].map((note) => (
                <button key={note} type="button" className="tag" aria-pressed={wish[list].includes(note)} onClick={() => change((now) => toggleNote(now, list, note))}>{capitalize(note)}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-8 px-4 md:grid-cols-3 md:px-8">
        <Choices title="Season">
          {SEASONS.map((season) => (
            <button key={season} type="button" className="tag" aria-pressed={wish.season === season}
              onClick={() => change((now) => ({ ...now, season: now.season === season ? null : season }))}>{capitalize(season)}</button>
          ))}
        </Choices>
        <Choices title="Most you’d pay">
          {budgets.map((price) => (
            <button key={price} type="button" className="tag" aria-pressed={wish.maxPrice === price}
              onClick={() => change((now) => ({ ...now, maxPrice: now.maxPrice === price ? null : price }))}>${price}</button>
          ))}
        </Choices>
        <Choices title="Kind of house">
          {SEGMENTS.map((segment) => (
            <button key={segment} type="button" className="tag" aria-pressed={wish.segment === segment}
              onClick={() => change((now) => ({ ...now, segment: now.segment === segment ? null : segment }))}>{SEGMENT_TEXT[segment]}</button>
          ))}
        </Choices>
      </div>
    </section>
  );
}

function Choices({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-lg font-semibold">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}
