"use client";

import Link from "next/link";
import { useState } from "react";
import { guessPairs } from "@/domain/match";
import { formatScore } from "@/domain/ranking";
import { Swatch } from "../Bottle";
import { colorOnScreen, Duel, Notches } from "../Duel";
import type { Scent } from "../ScentName";

type Ranked = Scent & { score: number };
interface Round { better: Ranked; worse: Ranked; betterLeft: boolean }

const VERDICTS = ["Do you two even talk?", "A lucky guess", "You’ve met, clearly", "You know their nose", "Scarily close", "Are you the same person?"];

const deal = (ranked: Ranked[]): Round[] => guessPairs(ranked).map(([better, worse]) => ({ better, worse, betterLeft: Math.random() < 0.5 }));

/** Which of the two did they rank higher? Nothing is saved: it's a game to play next to each other. */
export function GuessGame({ handle, name, ranked }: { handle: string; name: string; ranked: Ranked[] }) {
  // Dealt on the first tap, because a random deal on the server wouldn't match the one in the browser.
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);

  function start() {
    setAnswers([]);
    setRounds(deal(ranked));
  }

  if (!rounds) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 md:px-8 md:pt-14">
        <h1 className="text-6xl leading-[0.9] md:text-9xl">Guess {name}’s pick</h1>
        <p className="mt-5 max-w-prose text-xl">Two scents from {name}’s list. Tap the one {name} ranked higher. Five rounds.</p>
        <button type="button" onClick={start} className="btn btn-main mt-8">Start guessing</button>
      </div>
    );
  }

  const round = rounds[answers.length];
  if (round) {
    const [left, right] = round.betterLeft ? [round.better, round.worse] : [round.worse, round.better];
    return (
      <div className="pb-10">
        <h1 className="sr-only">Guess {name}’s pick</h1>
        <Duel key={answers.length} question="Which one won?" left={left} right={right}
          progress={<Notches done={answers.length} total={rounds.length} label={`Round ${answers.length + 1} of ${rounds.length}`} />}
          onPick={(side) => setAnswers([...answers, (side === "left") === round.betterLeft])} />
      </div>
    );
  }

  const right = answers.filter(Boolean).length;
  return (
    <div className="pb-20">
      <div style={{ background: colorOnScreen() ?? "#ffd84a" }}>
        <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-8 md:px-8 md:pb-16 md:pt-14">
          <h1 className="text-6xl leading-[0.9] md:text-9xl"><span className="sr-only">Result: </span>{right} of {rounds.length}</h1>
          <p className="mt-4 text-2xl">{VERDICTS[Math.round((right / rounds.length) * 5)]}</p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 md:px-8">
        <h2 className="text-4xl">What {name} said</h2>
        <ol className="mt-5 divide-y divide-line border-y border-line">
          {rounds.map(({ better, worse }, index) => (
            <li key={`${better.slug}-${worse.slug}`} className="flex items-center gap-3 py-3">
              <Swatch slug={better.slug} size={64} />
              <p className="min-w-0 flex-1"><strong className="font-semibold">{better.name}</strong> {formatScore(better.score)}, over {worse.name} {formatScore(worse.score)}</p>
              <span className={`font-semibold ${answers[index] ? "text-leaf" : "text-alarm"}`}>{answers[index] ? "Right" : "Wrong"}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={start} className="btn btn-main">Play again</button>
          <Link href={`/u/${handle}`} className="btn btn-line">{name}’s page</Link>
        </div>
      </div>
    </div>
  );
}
