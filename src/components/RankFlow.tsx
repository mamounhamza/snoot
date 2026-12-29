"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import {
  answerRankingAction, cancelRankingAction, setLabelAction, startRankingAction, undoRankingAction, type ActionResult,
} from "@/app/actions";
import { canBeRanked, type Label } from "@/domain/labels";
import { replay, type Choice, type Reaction } from "@/domain/ranking";
import type { RankingState } from "@/server/ranking";
import { AskStage } from "./AskStage";
import { colorOnScreen, Duel, Notches } from "./Duel";
import { UndoIcon } from "./icons";
import { ErrorNote } from "./Page";
import { Placed } from "./Placed";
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

  const error = message && <ErrorNote>{message}</ErrorNote>;
  const placement = ranking && replay(ranking.group.length, ranking.choices);

  if (ranking?.status === "placed" && placement?.status === "placed") {
    return <Placed scent={scent} ranking={ranking} index={placement.index} list={list} busy={busy} error={error} onUndo={undo} />;
  }

  if (ranking && placement?.status === "comparing") {
    const opponentId = ranking.group[placement.opponentIndex];
    const opponent = list.find((item) => item.fragranceId === opponentId);
    if (opponent) {
      const left = placement.mostLeft === 1 ? "Last question" : `${placement.mostLeft} questions left at most`;
      return (
        <div className="pb-6">
          <h1 className="sr-only">Ranking {scent.name}</h1>
          {error && <div className="mx-auto max-w-2xl px-4 py-3">{error}</div>}
          <Duel key={`${opponentId}-${placement.asked}`} question="Which do you like more?" left={scent} right={opponent} leftNote="Ranking now"
            progress={<Notches done={placement.asked} total={placement.asked + placement.mostLeft} label={left} />}
            onPick={(side) => answer(side === "left" ? "newcomer" : "opponent")} onTie={() => answer("tie")}>
            <button type="button" onClick={undo} disabled={busy} className="btn btn-line"><UndoIcon size={20} />Undo</button>
          </Duel>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 px-4 text-soft">
            <p>{left}</p>
            <button type="button" onClick={cancel} disabled={busy} className="link">Stop and keep my list as it was</button>
          </div>
        </div>
      );
    }
  }

  if (ranking && placement?.status === "placed") return <Finding />;

  return (
    <AskStage scent={scent} label={label} disabled={busy} error={error} onLabel={pickLabel} onReaction={pickReaction}
      later={<Link href="/collection" className="link">Rank it later</Link>} />
  );
}

/** The moment between the last answer and the saved result. It holds the color of the last pick. */
function Finding() {
  const [field] = useState(colorOnScreen);
  return (
    <div className="flex min-h-[calc(100dvh-14rem)] items-center justify-center" style={{ background: field }}>
      <p role="status" className="waiting font-display text-4xl">Finding its place</p>
    </div>
  );
}
