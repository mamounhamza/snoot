"use client";

import { useMemo, useState } from "react";
import type { Label } from "@/domain/labels";
import type { Note } from "@/domain/notes";
import { isEmptyWish, NO_WISH, recommend, type Candidate } from "@/domain/recommend";
import type { Scent } from "../ScentName";
import { Pickers } from "./Pickers";
import { Results } from "./Results";
import { useWish } from "./useWish";
import { WishBox } from "./WishBox";

export interface FindScent extends Scent, Candidate {
  sizeMl: number | null;
  /** Slugs of its known dupes, cheapest first. */
  dupes: string[];
}

const RESULTS = "matches";
/** Decoration until there is a match. */
const HERO_BOTTLE = "tom-ford-tobacco-vanille-edp";

export function FindView({ scents, favorites, labels }: {
  scents: FindScent[]; favorites: Note[];
  /** What the signed-in person already has, or null for a guest. */
  labels: Record<string, Label> | null;
}) {
  const { wish, change } = useWish();
  const empty = isEmptyWish(wish);
  // Someone who arrives with a wish came for the answers, so the pickers stay out of the way.
  const [picking, setPicking] = useState(empty);
  // A new key gives the text box a fresh start, words included.
  const [round, setRound] = useState(0);

  // No use recommending what is already on the shelf. The want list stays: it isn't theirs yet.
  const fresh = useMemo(() => scents.filter(({ slug }) => !labels?.[slug] || labels[slug] === "want"), [scents, labels]);
  const matches = useMemo(() => (isEmptyWish(wish) ? [] : recommend(fresh, wish)), [fresh, wish]);

  return (
    <>
      <WishBox key={round} wish={wish} change={change} scents={scents} favorites={favorites} count={matches.length} best={matches[0]?.slug ?? HERO_BOTTLE}
        picking={picking} setPicking={setPicking}
        onSeeMatches={() => document.getElementById(RESULTS)?.scrollIntoView()} />
      {picking && <Pickers wish={wish} change={change} />}
      <section id={RESULTS} aria-label="Matches" className="scroll-mt-4">
        {empty
          ? <p className="mx-auto max-w-6xl px-4 py-14 text-lg text-soft md:px-8">Pick one note and the matches show up here. {scents.length.toLocaleString("en-US")} scents are waiting.</p>
          : <Results wish={wish} matches={matches} scents={scents} pool={fresh} labels={labels} change={change} onClear={() => { change(() => NO_WISH); setPicking(true); setRound(round + 1); }} />}
      </section>
    </>
  );
}

export type ChangeWish = ReturnType<typeof useWish>["change"];
