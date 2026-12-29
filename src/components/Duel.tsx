"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Bottle } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";

export type Side = "left" | "right";

/** Long enough to see the lamp come on, short enough not to wait for. */
const LIGHT_UP_MS = 260;

/**
 * Two big choices. The parent gives a new `key` for each pair, which resets the
 * lamp and plays the entrance.
 */
export function Duel({ question, left, right, leftNote, current, onPick, onTie, tieText = "Too close to call", children }: {
  question: string;
  left: Scent;
  right: Scent;
  leftNote?: string;
  /** The side already chosen, on pages that show an existing vote. */
  current?: Side | null;
  onPick: (side: Side) => void;
  onTie?: () => void;
  tieText?: string;
  children?: ReactNode;
}) {
  const [picked, setPicked] = useState<Side | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const shown = picked ?? current ?? null;

  const pick = useCallback((side: Side) => {
    if (timer.current) return;
    setPicked(side);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      onPick(side);
    }, LIGHT_UP_MS);
  }, [onPick]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || target.closest("input, select, textarea")) return;
      if (event.key === "ArrowLeft") pick("left");
      else if (event.key === "ArrowRight") pick("right");
      else if (event.key.toLowerCase() === "t" && onTie && !timer.current) onTie();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pick, onTie]);

  const side = (name: Side, scent: Scent, note?: string) => (
    <button type="button" onClick={() => pick(name)} aria-pressed={current === undefined ? undefined : shown === name}
      data-state={shown === null ? "open" : shown === name ? "picked" : "passed"} className="choice">
      <span className="niche">
        <span className="slide-in block"><span className="bottle-stage lit block"><Bottle slug={scent.slug} height={260} className="h-[min(230px,30dvh)] w-auto md:h-[min(290px,38dvh)]" /></span></span>
      </span>
      <span className="plank block w-full" aria-hidden="true" />
      <span className="flex min-h-26 w-full flex-col items-center px-2 pt-4">
        <ScentName scent={scent} size="font-display text-xl md:text-2xl" />
        {note && <span className="mt-1 text-sm text-patina">{note}</span>}
      </span>
    </button>
  );

  return (
    <section aria-label={question}>
      <h2 className="text-center text-[1.7rem] md:text-4xl">{question}</h2>
      <div className="mt-5 grid grid-cols-2">
        {side("left", left, leftNote)}
        {side("right", right)}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        {onTie && <button type="button" onClick={() => { if (!timer.current) onTie(); }} className="btn btn-line">{tieText}</button>}
        {children}
      </div>
      <p className="mt-4 hidden text-center text-sm text-smoke md:block">
        You can also use the left and right arrow keys{onTie ? ", or T for the middle button" : ""}.
      </p>
    </section>
  );
}

/** One notch per question. Lit notches are answered. */
export function Notches({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={label} className="flex h-6 items-center gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={`h-1.5 flex-1 transition-colors ${index < done ? "bg-lamp" : "bg-plank"}`} />
      ))}
    </div>
  );
}
