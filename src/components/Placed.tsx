"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { fieldPair, fieldOf } from "@/domain/palette";
import { formatScore, REACTION_TEXT, REACTIONS, scoreAt } from "@/domain/ranking";
import type { RankingState } from "@/server/ranking";
import { Bottle } from "./Bottle";
import { colorOnScreen } from "./Duel";
import { fitName } from "./fit";
import { UndoIcon } from "./icons";
import type { ListedScent } from "./RankFlow";
import type { Scent } from "./ScentName";

/** The payoff. The new scent fills the screen, held between the two it landed between. */
export function Placed({ scent, ranking, index, list, busy, error, onUndo }: {
  scent: Scent; ranking: RankingState; index: number; list: ListedScent[]; busy: boolean; error: ReactNode; onUndo: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [behind] = useState(colorOnScreen);
  // Moves screen readers to the result, since the buttons they were on are gone.
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);

  const byId = new Map(list.map((item) => [item.fragranceId, item]));
  const betterGroups = REACTIONS.slice(0, REACTIONS.indexOf(ranking.reaction));
  const above = list.filter((item) => item.slug !== scent.slug && item.reaction && betterGroups.includes(item.reaction)).length;
  const scoreOf = (place: number) => formatScore(scoreAt(ranking.reaction, place, ranking.group.length + 1));
  const score = scoreOf(index);
  const rank = above + index + 1;
  const previous = byId.get(ranking.group[index - 1]);
  const next = byId.get(ranking.group[index]);

  return (
    <div>
      <div style={{ background: behind }}>
        <div className="flood flex min-h-[calc(100dvh-16.5rem)] flex-col overflow-clip" style={{ background: fieldOf(scent.slug) }}>
          {previous && <Neighbor item={previous} beside={scent.slug} rank={rank - 1} score={scoreOf(index - 1)} />}
          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 md:flex-row md:items-end md:gap-10 md:px-8">
            <div className="@container relative z-10 flex flex-1 flex-col justify-between gap-6 py-6 md:py-8">
              <p className="land -ml-[0.04em] font-display leading-[0.76] tracking-[-0.06em]!" style={{ animationDelay: "200ms", fontSize: `clamp(7rem, min(${score.length > 3 ? 47 : 60}cqi, 32dvh), 21rem)` }} data-testid="new-score">{score}</p>
              <div className="land @container w-[64%] md:w-full" style={{ animationDelay: "340ms" }}>
                <h1 ref={heading} tabIndex={-1} className="leading-[0.92]! outline-none" style={{ fontSize: fitName(scent.name, "min(5.5rem, 11dvh)", 2) }}>
                  {scent.name} <span className="block text-2xl leading-tight tracking-tight md:text-4xl">is number {rank}</span>
                </h1>
                <p className="mt-3 max-w-md leading-snug md:text-lg">
                  {REACTION_TEXT[ranking.reaction]}
                  {previous && `, just below ${previous.name}`}
                  {next && `${previous ? " and" : ", just"} above ${next.name}`}
                  {!previous && !next && `. ${above ? "First of its kind on your list" : "Everything else gets measured against it"}`}.
                </p>
              </div>
            </div>
            <span className="land absolute -right-14 bottom-0 origin-bottom! md:static md:self-end" style={{ animationDelay: "120ms" }}>
              <Bottle eager slug={scent.slug} height={480} className="h-[min(33dvh,17.5rem)] w-auto md:h-[min(56dvh,34rem)]" />
            </span>
          </div>
          {next && <Neighbor item={next} beside={scent.slug} rank={rank + 1} score={scoreOf(index + 1)} />}
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-4 md:px-8 md:py-6">
        {error}
        <div className="flex flex-wrap gap-2 max-md:[&_.btn]:px-4 md:gap-3">
          <Link href="/add" className="btn btn-main">Add another</Link>
          <Link href="/collection" className="btn btn-line">See my list</Link>
          <button type="button" onClick={onUndo} disabled={busy} className="btn btn-line"><UndoIcon size={20} />Undo</button>
        </div>
      </div>
    </div>
  );
}

function Neighbor({ item, beside, rank, score }: { item: Scent; beside: string; rank: number; score: string }) {
  return (
    <div className="rise" style={{ background: fieldPair(beside, item.slug)[1] }}>
      <div className="mx-auto flex h-18 max-w-6xl items-center gap-4 px-4 md:px-8">
        <span className="min-w-8 font-display text-3xl">{rank}</span>
        <span className="self-end"><Bottle slug={item.slug} height={62} /></span>
        <span className="line-clamp-2 min-w-0 flex-1 font-semibold leading-tight">{item.name}</span>
        <span className="font-display text-3xl">{score}</span>
      </div>
    </div>
  );
}
