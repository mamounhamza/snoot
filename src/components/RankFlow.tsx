"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  answerRankingAction, cancelRankingAction, setLabelAction, startRankingAction, undoRankingAction, type ActionResult,
} from "@/app/actions";
import { canBeRanked, type Label } from "@/domain/labels";
import { formatScore, REACTION_TEXT, REACTIONS, replay, scoreAt, type Choice, type Reaction } from "@/domain/ranking";
import type { RankingState } from "@/server/ranking";
import { Bottle } from "./Bottle";
import { Duel, Notches } from "./Duel";
import { UndoIcon } from "./icons";
import { ErrorNote } from "./Page";
import { LabelPicker, ReactionPicker } from "./Pickers";
import { REACTION_COLOR } from "./reactionColor";
import type { Scent } from "./ScentName";

export interface ListedScent extends Scent { fragranceId: string; reaction: Reaction | null }

export function RankFlow({ scent, startLabel, list, resume }: {
  scent: Scent;
  startLabel: Label | null;
  list: ListedScent[];
  resume: RankingState | null;
}) {
  const router = useRouter();
  const [label, setLabel] = useState(startLabel);
  const [ranking, setRanking] = useState(resume);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  // Answers show at once and are saved in order behind the scenes.
  const saving = useRef<Promise<unknown>>(Promise.resolve());
  const latest = useRef(resume);

  const show = useCallback((next: RankingState | null) => {
    latest.current = next;
    setRanking(next);
  }, []);

  async function run<T>(work: () => Promise<ActionResult<T>>, onDone: (data: T) => void) {
    setBusy(true);
    setMessage(null);
    await saving.current;
    try {
      const result = await work();
      if (result.ok) onDone(result.data);
      else setMessage(result.message);
    } catch {
      setMessage("You seem to be offline. Try again.");
    }
    setBusy(false);
  }

  const pickLabel = (next: Label) =>
    run(() => setLabelAction(scent.slug, next), () => {
      if (canBeRanked(next)) setLabel(next);
      else router.push("/collection?show=want");
    });

  const pickReaction = (reaction: Reaction) => run(() => startRankingAction(scent.slug, reaction), show);
  const undo = () => run(() => undoRankingAction(scent.slug), show);
  const cancel = () => run(() => cancelRankingAction(), () => router.push("/collection"));

  const answer = useCallback((choice: Choice) => {
    const before = latest.current;
    if (!before || before.status !== "active") return;
    const step = before.choices.length;
    const choices = [...before.choices, choice];
    show({ ...before, choices });
    setMessage(null);

    saving.current = saving.current.then(async () => {
      const result = await answerRankingAction({ slug: before.slug, step, choice }).catch(
        (): ActionResult<RankingState> => ({ ok: false, message: "You seem to be offline. Your last choice wasn't saved." }),
      );
      if (!result.ok) {
        show(before);
        setMessage(result.message);
      } else if (result.data.status === "placed") {
        show(result.data);
      } else if (result.data.choices.length <= step) {
        show(result.data);
        setMessage("Your list changed in another tab, so the questions started over.");
      }
    });
  }, [show]);

  const placement = ranking && replay(ranking.group.length, ranking.choices);

  if (ranking?.status === "placed" && placement?.status === "placed") {
    return <Placed scent={scent} ranking={ranking} index={placement.index} list={list} busy={busy} message={message} onUndo={undo} />;
  }

  if (ranking && placement?.status === "comparing") {
    const opponentId = ranking.group[placement.opponentIndex];
    const opponent = list.find((item) => item.fragranceId === opponentId);
    if (opponent) {
      const left = placement.mostLeft === 1 ? "Last question" : `${placement.mostLeft} questions left at most`;
      return (
        <div className="grid gap-4">
          <div>
            <Notches done={placement.asked} total={placement.asked + placement.mostLeft} label={left} />
            <p className="text-center text-sm text-smoke">{left}</p>
          </div>
          {message && <ErrorNote>{message}</ErrorNote>}
          <Duel key={`${opponentId}-${placement.asked}`} question="Which do you like more?" left={scent} right={opponent} leftNote="Ranking now"
            onPick={(side) => answer(side === "left" ? "newcomer" : "opponent")} onTie={() => answer("tie")}>
            <button type="button" onClick={undo} disabled={busy} className="btn btn-line"><UndoIcon size={20} />Undo</button>
          </Duel>
          <button type="button" onClick={cancel} disabled={busy} className="link mx-auto text-smoke">Stop and keep my list as it was</button>
        </div>
      );
    }
  }

  if (ranking && placement?.status === "placed") return <p role="status" className="waiting py-24 text-center text-smoke">Finding its place</p>;

  return (
    <div className="grid gap-8">
      <div className="flex items-center gap-5">
        <Bottle slug={scent.slug} height={132} />
        <div>
          <h1 className="text-3xl">{scent.name}</h1>
          <p className="mt-1 text-smoke">{scent.brand}{scent.concentration && `, ${scent.concentration}`}</p>
        </div>
      </div>
      {message && <ErrorNote>{message}</ErrorNote>}
      <section aria-labelledby="have" className="grid gap-3">
        <h2 id="have" className="text-2xl">What do you have?</h2>
        <LabelPicker current={label} onPick={pickLabel} disabled={busy} />
      </section>
      {label && canBeRanked(label) && (
        <section aria-labelledby="felt" className="rise grid gap-3">
          <h2 id="felt" className="text-2xl">How do you feel about it?</h2>
          <ReactionPicker onPick={pickReaction} disabled={busy} />
          <Link href="/collection" className="link text-smoke">Rank it later</Link>
        </section>
      )}
    </div>
  );
}

function Placed({ scent, ranking, index, list, busy, message, onUndo }: {
  scent: Scent; ranking: RankingState; index: number; list: ListedScent[]; busy: boolean; message: string | null; onUndo: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  // Moves screen readers to the result, since the buttons they were on are gone.
  useEffect(() => heading.current?.focus(), []);

  const byId = new Map(list.map((item) => [item.fragranceId, item]));
  const betterGroups = REACTIONS.slice(0, REACTIONS.indexOf(ranking.reaction));
  const above = list.filter((item) => item.slug !== scent.slug && item.reaction && betterGroups.includes(item.reaction)).length;
  const score = scoreAt(ranking.reaction, index, ranking.group.length + 1);
  const previous = byId.get(ranking.group[index - 1]);
  const next = byId.get(ranking.group[index]);

  return (
    <div className="rise grid justify-items-center gap-6 text-center">
      <div className="w-full max-w-xs">
        <div className="lit mx-auto w-fit"><Bottle slug={scent.slug} height={190} /></div>
        <div className="plank" aria-hidden="true" />
      </div>
      <div>
        <h1 ref={heading} tabIndex={-1} className="text-3xl outline-none">{scent.name} is number {above + index + 1}</h1>
        <p className={`mt-3 font-display text-7xl font-semibold ${REACTION_COLOR[ranking.reaction]}`} data-testid="new-score">{formatScore(score)}</p>
        <p className="mt-2 text-smoke">
          {REACTION_TEXT[ranking.reaction]}
          {previous && `, just below ${previous.name}`}
          {next && `${previous ? " and" : ", just"} above ${next.name}`}
        </p>
      </div>
      {message && <ErrorNote>{message}</ErrorNote>}
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/add" className="btn btn-lamp">Add another</Link>
        <Link href="/collection" className="btn btn-line">See my list</Link>
        <button type="button" onClick={onUndo} disabled={busy} className="btn btn-line"><UndoIcon size={20} />Undo</button>
      </div>
    </div>
  );
}
