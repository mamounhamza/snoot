"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GUEST_LIMIT } from "@/config/app";
import type { Label } from "@/domain/labels";
import { guestGroups, NO_PROGRESS, settle, stepBack, type GuestProgress } from "@/domain/guest";
import { flattenGroups, formatScore, replay, type Choice, type Reaction } from "@/domain/ranking";
import { AskStage } from "./AskStage";
import { Bottle, Swatch } from "./Bottle";
import { colorOnScreen, Duel, Notches } from "./Duel";
import { fitName, touchingFields } from "./fit";
import { saveGuest, useGuest } from "./guestStore";
import { UndoIcon } from "./icons";
import { ScentName, type Scent } from "./ScentName";
import { SearchList } from "./SearchList";

export function GuestTry({ scents }: { scents: Scent[] }) {
  // The server can't know the saved progress, so it draws the first step. That is right for new visitors, and nothing jumps.
  const progress = useGuest() ?? NO_PROGRESS;

  const bySlug = new Map(scents.map((scent) => [scent.slug, scent]));
  // An entry can leave the catalog while a visitor's list still mentions it.
  if (progress.picks.some((slug) => !bySlug.has(slug))) return <PickThree scents={scents} progress={NO_PROGRESS} />;
  if (progress.picks.length < GUEST_LIMIT) return <PickThree scents={scents} progress={progress} />;
  if (progress.done.length === GUEST_LIMIT) return <GuestResult progress={progress} bySlug={bySlug} />;
  return <RankPicks progress={progress} bySlug={bySlug} />;
}

function PickThree({ scents, progress }: { scents: Scent[]; progress: GuestProgress }) {
  const toggle = (slug: string) =>
    saveGuest({
      ...NO_PROGRESS,
      picks: progress.picks.includes(slug) ? progress.picks.filter((pick) => pick !== slug) : [...progress.picks, slug],
    });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-4 md:grid md:grid-cols-[1fr_1.1fr] md:gap-14 md:px-8 md:pt-10">
      <div className="contents md:block">
        <div className="md:sticky md:top-8">
          <h1 className="text-[2.6rem] md:text-7xl">Pick three you know</h1>
          <p className="mt-2 text-lg text-soft md:mt-4">Ones you own, or have smelled well enough to have an opinion.</p>
          <div className="mt-8 hidden md:block"><PickedSlots picks={progress.picks} /></div>
        </div>
      </div>
      {/* Stays in view while the list scrolls, so you always see what you have. */}
      <div className="sticky top-0 z-20 -mx-4 bg-paper px-4 py-3 md:hidden"><PickedSlots picks={progress.picks} /></div>
      <SearchList scents={scents} renderEmpty={(query) => (
        <p className="py-10 text-center text-soft">Nothing matches “{query}”. Try the brand name instead.</p>
      )} renderRow={(scent) => {
        const picked = progress.picks.includes(scent.slug);
        return (
          <button type="button" aria-pressed={picked} onClick={() => toggle(scent.slug)}
            className="tile flex min-h-22 w-full items-center gap-4 py-2 text-left active:scale-[0.98]">
            <Swatch slug={scent.slug} size={72} />
            <span className="flex-1"><ScentName scent={scent} /></span>
            <span className={`rounded-full px-4 py-2 text-sm font-semibold ${picked ? "bg-ink text-paper" : "border-[1.5px] border-edge"}`}>{picked ? "Picked" : "Pick"}</span>
          </button>
        );
      }} />
    </div>
  );
}

/** Three empty places that fill with color. */
function PickedSlots({ picks }: { picks: string[] }) {
  const label = `${picks.length} of ${GUEST_LIMIT} picked`;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={GUEST_LIMIT} aria-valuenow={picks.length} aria-valuetext={label}
      className="flex h-24 overflow-clip rounded-[14px] md:h-72 md:rounded-[28px]">
      {Array.from({ length: GUEST_LIMIT }, (_, index) => {
        const slug = picks[index];
        return slug ? (
          <span key={slug} className="flex flex-1 items-end justify-center" style={{ background: touchingFields(picks)[index] }}>
            <span className="rise block"><Bottle slug={slug} height={210} className="h-[84px] w-auto md:h-52" /></span>
          </span>
        ) : (
          <span key={index} className="flex flex-1 items-center justify-center border-l-2 border-paper bg-mist font-display text-4xl text-edge first:border-0 md:text-7xl">{index + 1}</span>
        );
      })}
    </div>
  );
}

function RankPicks({ progress, bySlug }: { progress: GuestProgress; bySlug: Map<string, Scent> }) {
  const scent = bySlug.get(progress.picks[progress.done.length])!;
  // The list before this is much longer, and the page would otherwise stay scrolled down to where it was.
  // In braces, because newer browsers return a promise here and React would take it for a cleanup.
  useEffect(() => { window.scrollTo(0, 0); }, [scent.slug]);
  const { label, reaction, choices } = progress.current;
  const update = (change: Partial<GuestProgress["current"]>) => saveGuest(settle({ ...progress, current: { ...progress.current, ...change } }));
  const goBack = () => saveGuest(stepBack(progress));
  const place = `Fragrance ${progress.done.length + 1} of ${GUEST_LIMIT}`;
  const notches = <Notches done={progress.done.length} total={GUEST_LIMIT} label={place} />;

  const group = reaction ? guestGroups(progress.done).groups[reaction] : [];
  const step = reaction ? replay(group.length, choices) : null;

  if (step?.status === "comparing") {
    return (
      <div className="pb-10">
        <h1 className="sr-only">Ranking {scent.name}</h1>
        <Duel key={`${scent.slug}-${choices.length}`} question="Which do you like more?" left={scent} right={bySlug.get(group[step.opponentIndex])!} leftNote="Ranking now"
          progress={notches}
          onPick={(side) => update({ choices: [...choices, (side === "left" ? "newcomer" : "opponent") satisfies Choice] })}
          onTie={() => update({ choices: [...choices, "tie"] })}>
          <button type="button" onClick={goBack} className="btn btn-line"><UndoIcon size={20} />Back</button>
        </Duel>
      </div>
    );
  }

  return (
    <AskStage key={scent.slug} scent={scent} label={label} canWant={false}
      onLabel={(next: Label) => update({ label: next })} onReaction={(next: Reaction) => update({ reaction: next })}
      top={(
        <div>
          {notches}
          <div className="flex items-center justify-between">
            <button type="button" onClick={goBack} className="link gap-1.5"><UndoIcon size={20} />Back</button>
            <p>{place}</p>
          </div>
        </div>
      )} />
  );
}

/** How much of the screen each place gets. */
const PLACE_SIZE = [
  { panel: "min-h-[21rem] md:min-h-0 md:flex-[1.9]", bottle: "h-64 md:h-[min(50dvh,26rem)]", score: "text-[5.5rem] min-[360px]:text-[6.5rem] md:text-[8.5rem]", name: "min(4.5rem, 10dvh)" },
  { panel: "min-h-44 md:min-h-0 md:flex-[1.15] md:mt-20", bottle: "h-36 md:h-[min(36dvh,18rem)]", score: "text-6xl md:text-8xl", name: "2.6rem" },
  { panel: "min-h-36 md:min-h-0 md:flex-1 md:mt-36", bottle: "h-28 md:h-[min(28dvh,14rem)]", score: "text-5xl md:text-7xl", name: "2.1rem" },
];

function GuestResult({ progress, bySlug }: { progress: GuestProgress; bySlug: Map<string, Scent> }) {
  const list = flattenGroups(guestGroups(progress.done).groups);
  const fields = touchingFields(list.map((entry) => entry.id));
  const [behind] = useState(colorOnScreen);
  return (
    <div className="pb-14">
      <div className="mx-auto max-w-6xl px-4 pb-5 pt-3 md:px-8 md:pt-6">
        <h1 className="text-[2.6rem] md:text-7xl">Your first three</h1>
      </div>
      <div style={{ background: behind }}>
        <ol className="flood flex flex-col md:h-[min(66dvh,40rem)] md:flex-row">
          {list.map((entry, index) => {
            const scent = bySlug.get(entry.id)!;
            const size = PLACE_SIZE[index];
            return (
              <li key={entry.id} className={`relative flex min-w-0 flex-col justify-between overflow-clip px-4 pt-4 md:px-8 md:pt-6 ${size.panel}`} style={{ background: fields[index] }}>
                <div className="land relative z-10" style={{ animationDelay: `${200 + index * 120}ms` }}>
                  <div className="@container w-[62%] md:w-full">
                    <p className="text-balance font-display leading-[0.95]" style={{ fontSize: fitName(scent.name, size.name, 2) }}>{scent.name}</p>
                    <p className="mt-1">{scent.brand}</p>
                  </div>
                </div>
                <p className={`land relative z-10 pb-4 pt-3 font-display leading-[0.8] tracking-[-0.05em]! ${size.score}`} style={{ animationDelay: `${300 + index * 120}ms` }}>{formatScore(entry.score)}</p>
                <span className="absolute -right-3 bottom-0 md:right-2"><Bottle slug={scent.slug} height={400} className={`w-auto ${size.bottle}`} /></span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-8 md:grid-cols-[1fr_auto] md:items-end md:px-8 md:pt-12">
        <div>
          <h2 className="text-4xl md:text-5xl">Now do the rest of your shelf</h2>
          <p className="mt-3 max-w-prose text-lg text-soft">This list only lives in this browser. Save it and each new scent finds its place in a few taps. Scores move as the list grows.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/sign-up" className="btn btn-main flex-1 md:flex-none">Save my list</Link>
          <button type="button" onClick={() => saveGuest(null)} className="btn btn-line">Start over</button>
        </div>
      </div>
    </div>
  );
}
