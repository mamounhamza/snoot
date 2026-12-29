"use client";

import Link from "next/link";
import { GUEST_LIMIT } from "@/config/app";
import type { Label } from "@/domain/labels";
import { guestGroups, NO_PROGRESS, settle, stepBack, type GuestProgress } from "@/domain/guest";
import { flattenGroups, formatScore, replay, type Choice, type Reaction } from "@/domain/ranking";
import { Bottle } from "./Bottle";
import { Duel, Notches } from "./Duel";
import { saveGuest, useGuest } from "./guestStore";
import { UndoIcon } from "./icons";
import { LabelPicker, ReactionPicker } from "./Pickers";
import { ScentName, type Scent } from "./ScentName";
import { SearchList } from "./SearchList";

export function GuestTry({ scents }: { scents: Scent[] }) {
  const progress = useGuest();
  if (!progress) return <p role="status" className="waiting py-24 text-center text-smoke">Setting up your shelf</p>;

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
    <div>
      <h1 className="text-4xl">Pick three you know</h1>
      <p className="mb-5 mt-3 text-smoke">Ones you own, or have smelled well enough to have an opinion.</p>
      <Notches done={progress.picks.length} total={GUEST_LIMIT} label={`${progress.picks.length} of ${GUEST_LIMIT} picked`} />
      <div className="mt-3">
        <SearchList scents={scents} renderEmpty={(query) => (
          <p className="py-10 text-center text-smoke">Nothing matches “{query}”. Try the brand name instead.</p>
        )} renderRow={(scent) => {
          const picked = progress.picks.includes(scent.slug);
          return (
            <button type="button" aria-pressed={picked} onClick={() => toggle(scent.slug)}
              className={`flex min-h-20 w-full items-center gap-4 px-1 text-left hover:bg-alcove ${picked ? "bg-alcove" : ""}`}>
              <Bottle slug={scent.slug} height={64} />
              <span className="flex-1"><ScentName scent={scent} /></span>
              <span className={picked ? "text-lamp" : "text-smoke"}>{picked ? "Picked" : "Pick"}</span>
            </button>
          );
        }} />
      </div>
    </div>
  );
}

function RankPicks({ progress, bySlug }: { progress: GuestProgress; bySlug: Map<string, Scent> }) {
  const scent = bySlug.get(progress.picks[progress.done.length])!;
  const { label, reaction, choices } = progress.current;
  const update = (change: Partial<GuestProgress["current"]>) => saveGuest(settle({ ...progress, current: { ...progress.current, ...change } }));
  const back = <button type="button" onClick={() => saveGuest(stepBack(progress))} className="btn btn-line"><UndoIcon size={20} />Back</button>;
  const place = `Fragrance ${progress.done.length + 1} of ${GUEST_LIMIT}`;

  const group = reaction ? guestGroups(progress.done).groups[reaction] : [];
  const step = reaction ? replay(group.length, choices) : null;

  return (
    <div className="grid gap-6">
      <div>
        <Notches done={progress.done.length} total={GUEST_LIMIT} label={place} />
        <p className="text-center text-sm text-smoke">{place}</p>
      </div>
      {step?.status === "comparing" ? (
        <Duel key={`${scent.slug}-${choices.length}`} question="Which do you like more?" left={scent} right={bySlug.get(group[step.opponentIndex])!} leftNote="Ranking now"
          onPick={(side) => update({ choices: [...choices, (side === "left" ? "newcomer" : "opponent") satisfies Choice] })}
          onTie={() => update({ choices: [...choices, "tie"] })}>
          {back}
        </Duel>
      ) : (
        <div key={scent.slug} className="slide-in grid gap-8">
          <div className="flex items-center gap-5">
            <Bottle slug={scent.slug} height={132} />
            <div>
              <h1 className="text-3xl">{scent.name}</h1>
              <p className="mt-1 text-smoke">{scent.brand}{scent.concentration && `, ${scent.concentration}`}</p>
            </div>
          </div>
          <section aria-labelledby="have" className="grid gap-3">
            <h2 id="have" className="text-2xl">What do you have?</h2>
            <LabelPicker current={label} canWant={false} onPick={(next: Label) => update({ label: next })} />
          </section>
          {label && (
            <section aria-labelledby="felt" className="rise grid gap-3">
              <h2 id="felt" className="text-2xl">How do you feel about it?</h2>
              <ReactionPicker onPick={(next: Reaction) => update({ reaction: next })} />
            </section>
          )}
          <div>{back}</div>
        </div>
      )}
    </div>
  );
}

function GuestResult({ progress, bySlug }: { progress: GuestProgress; bySlug: Map<string, Scent> }) {
  const list = flattenGroups(guestGroups(progress.done).groups);
  return (
    <div className="rise">
      <h1 className="text-4xl">Your first three</h1>
      <p className="mt-3 text-smoke">Scores move as your list grows. Save it and keep going.</p>
      <ol className="mt-8">
        {list.map((entry) => {
          const scent = bySlug.get(entry.id)!;
          return (
            <li key={entry.id}>
              <div className="flex items-end gap-4 px-2 pt-6">
                <span className={entry.rank === 1 ? "lit" : ""}><Bottle slug={scent.slug} height={entry.rank === 1 ? 128 : 96} /></span>
                <span className="flex-1 self-center"><ScentName scent={scent} size="font-display text-xl" /></span>
                <span className="self-center font-display text-4xl font-semibold text-lamp">{formatScore(entry.score)}</span>
              </div>
              <div className="plank" aria-hidden="true" />
            </li>
          );
        })}
      </ol>
      <div className="mt-10 grid gap-3">
        <Link href="/sign-up" className="btn btn-lamp">Save my list</Link>
        <button type="button" onClick={() => saveGuest(null)} className="btn btn-line">Start over</button>
      </div>
    </div>
  );
}
