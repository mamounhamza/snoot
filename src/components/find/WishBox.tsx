"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { capitalize, SEGMENT_TEXT } from "@/domain/labels";
import { groupOf, type Note } from "@/domain/notes";
import { GROUP_COLORS, GROUP_TEXT } from "@/domain/palette";
import { isEmptyWish, NO_WISH, signatureNotes, type Wish } from "@/domain/recommend";
import { applyText, comparesTo, housesIn, namedScent, readWish, withoutName } from "@/domain/wish";
import { Bottle } from "../Bottle";
import { DiscoverTabs } from "../Navigation";
import { avoidedParts, toggleNote, toggleWholeGroup } from "./edits";
import type { ChangeWish, FindScent } from "./FindView";

const EXAMPLES = [
  "Smoky vanilla for winter, no rose, under $60",
  "Clean and soapy, not sweet",
  "Salty beach, but not coconut",
  "Cheap oud that isn’t too much rose",
];

/** Long enough to finish a letter or two, short enough to feel instant. */
const PAUSE = 180;
const STRIPES = 5;

export function WishBox({ wish, change, scents, favorites, count, best, picking, setPicking, onSeeMatches }: {
  wish: Wish; change: ChangeWish; scents: FindScent[]; favorites: Note[]; count: number; best: string;
  picking: boolean; setPicking: (open: boolean) => void; onSeeMatches: () => void;
}) {
  const [text, setText] = useState("");
  const [read, setRead] = useState("");
  const heard = useRef<Wish>(NO_WISH);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const inputId = useId();
  useEffect(() => () => clearTimeout(timer.current), []);

  // The same name often comes in several strengths. The one with known dupes says the most.
  const withDupesFirst = useMemo(() => [...scents].sort((a, b) => b.dupes.length - a.dupes.length), [scents]);
  /** "A dupe for Oud Wood" is about the perfume. Reading it as a wish for oud and wood would miss the point. */
  function wishIn(words: string): Wish {
    const scent = namedScent(words, withDupesFirst);
    return readWish(scent && comparesTo(words, scent) ? withoutName(words, scent) : words);
  }

  function understand(words: string, step: "new step" | "same step") {
    const before = heard.current;
    const after = wishIn(words);
    heard.current = after;
    setRead(words);
    change((now) => applyText(now, before, after), step);
    if (isEmptyWish(before) && !isEmptyWish(after)) setPicking(false);
  }
  function type(words: string) {
    setText(words);
    clearTimeout(timer.current);
    // The first thing understood is a step you can go back from. The rest of the sentence belongs to it.
    timer.current = setTimeout(() => understand(words, isEmptyWish(heard.current) ? "new step" : "same step"), PAUSE);
  }
  function replaceAll(words: string, next?: Wish) {
    clearTimeout(timer.current);
    setText(words);
    setRead(words);
    heard.current = words ? wishIn(words) : NO_WISH;
    change(() => next ?? heard.current);
    setPicking(!next && !words);
  }

  const empty = isEmptyWish(wish);
  const named = useMemo(() => namedScent(read, withDupesFirst), [read, withDupesFirst]);
  // "Something like Aventus" says nothing about notes yet, so borrowing its notes is the obvious next step.
  const offerName = named !== null && wish.love.length === 0;
  const brands = useMemo(() => [...new Set(scents.map((scent) => scent.brand))], [scents]);
  // The house in "Creed Aventus" is only part of the name.
  const { only, never } = useMemo(() => housesIn(named ? withoutName(read, named) : read, brands), [read, named, brands]);
  const house = [...only, ...never][0];
  const lost = !house && read.trim().length > 3 && !named && isEmptyWish(readWish(read));
  const groups = [...new Set(wish.love.map(groupOf))].slice(0, STRIPES);

  return (
    <div className="relative">
      {/* The colors of the notes you asked for, side by side. */}
      <div aria-hidden="true" className="absolute inset-0 flex">
        {(groups.length > 0 ? groups : ["citrus" as const]).map((group) => <span key={group} className="flex-1" style={{ background: GROUP_COLORS[group].field }} />)}
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-5 md:px-8 md:pb-14 md:pt-8">
        <DiscoverTabs />
        <div className="flex items-end justify-between gap-6">
          <h1 className="max-w-4xl text-[clamp(2.75rem,13vw,3.5rem)] md:mb-10 md:text-7xl md:leading-[1.06] lg:text-8xl lg:leading-[1.06]">What do you want to smell like?</h1>
          {/* Whatever fits best right now stands on the text box and changes as you type. */}
          <Bottle key={best} slug={best} height={260} className="rise hidden md:block" />
        </div>

        <div className="mt-6 rounded-[28px] bg-paper p-5 has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-offset-3 has-[textarea:focus-visible]:outline-ink md:mt-0 md:p-8">
          <label htmlFor={inputId} className="font-semibold">Say it in your own words</label>
          <textarea id={inputId} value={text} onChange={(event) => type(event.target.value)} rows={1} maxLength={300}
            autoComplete="off" spellCheck={false} placeholder="Warm and woody, no patchouli"
            className="mt-2 block min-h-18 w-full resize-none field-sizing-content md:min-h-14 bg-transparent text-2xl font-semibold leading-snug outline-none placeholder:font-normal placeholder:text-soft md:text-4xl" />

          <div role="status">
            {lost && <p className="mt-2 text-soft">I didn’t catch a note in that. I know notes, moods, seasons and prices.</p>}
            {house && <p className="mt-2 text-soft">Notes, seasons and prices only in here. For {never.includes(house) ? "anything but " : ""}{house}, <Link href={`/ask?say=${encodeURIComponent(read)}`} className="link">ask Nez</Link>.</p>}
          </div>
          {named && (
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              <button key={String(offerName)} type="button" className={offerName ? "btn btn-main" : "tag"} onClick={() => change((now) => ({ ...now, love: signatureNotes(named.notes, scents.map((scent) => scent.notes)).filter((note) => !now.avoid.includes(note)) }))}>
                Use the notes of {named.name}
              </button>
              <Link href={`/fragrances/${named.slug}`} className="link">{named.dupes.length > 0 ? "See it and its dupes" : "See it"}</Link>
            </div>
          )}
          {!empty && <Understood wish={wish} change={change} />}

          {!empty && (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" className={`btn ${offerName ? "btn-line" : "btn-main"}`} onClick={onSeeMatches}>{count === 0 ? "Nothing fits. See why" : count === 1 ? "See the one match" : `See ${count} matches`}</button>
              <button type="button" className="link" aria-expanded={picking} onClick={() => setPicking(!picking)}>{picking ? "Hide the notes" : "Pick notes by hand"}</button>
              <button type="button" className="link" onClick={() => replaceAll("")}>Start over</button>
            </div>
          )}
        </div>

        {empty && !text && (
          <div className="mt-5 flex flex-wrap gap-2">
            {favorites.length > 0 && <button type="button" className="btn btn-main" onClick={() => replaceAll("", { ...NO_WISH, love: favorites })}>Use my ranking</button>}
            {EXAMPLES.map((example) => <button key={example} type="button" className="tag text-left" onClick={() => replaceAll(example)}>{example}</button>)}
          </div>
        )}
      </div>
    </div>
  );
}

function Understood({ wish, change }: { wish: Wish; change: ChangeWish }) {
  const { groups, notes } = avoidedParts(wish);
  return (
    <ul aria-label="What I heard" className="mt-4 flex flex-wrap gap-2">
      {wish.love.map((note) => <Chip key={note} color={GROUP_COLORS[groupOf(note)].field} onRemove={() => change((now) => toggleNote(now, "love", note))}>{capitalize(note)}</Chip>)}
      {groups.map((group) => <Chip key={group} onRemove={() => change((now) => toggleWholeGroup(now, group))}>No {GROUP_TEXT[group].toLowerCase()}</Chip>)}
      {notes.map((note) => <Chip key={note} onRemove={() => change((now) => toggleNote(now, "avoid", note))}>No {note}</Chip>)}
      {wish.season && <Chip onRemove={() => change((now) => ({ ...now, season: null }))}>{capitalize(wish.season)}</Chip>}
      {wish.maxPrice !== null && <Chip onRemove={() => change((now) => ({ ...now, maxPrice: null }))}>Up to ${wish.maxPrice}</Chip>}
      {wish.segment && <Chip onRemove={() => change((now) => ({ ...now, segment: null }))}>{SEGMENT_TEXT[wish.segment]}</Chip>}
    </ul>
  );
}

function Chip({ color, onRemove, children }: { color?: string; onRemove: () => void; children: ReactNode }) {
  return (
    <li>
      <button type="button" onClick={onRemove} className={color ? "tag note" : "tag"} aria-pressed={color ? true : undefined} style={color ? ({ "--note": color }) as CSSProperties : undefined}>
        <span className="sr-only">Remove </span>{children}<span aria-hidden="true">×</span>
      </button>
    </li>
  );
}
