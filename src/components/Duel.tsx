"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { fieldPair } from "@/domain/palette";
import { Bottle } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";

export type Side = "left" | "right";

/** Long enough to see the color take over, short enough not to wait for. */
const TAKE_OVER_MS = 320;

/**
 * Two big choices. The parent gives a new `key` for each pair, which resets the
 * choice and plays the entrance.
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
    }, TAKE_OVER_MS);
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

  const [leftField, rightField] = fieldPair(left.slug, right.slug);
  const side = (name: Side, scent: Scent, field: string, note?: string) => (
    <button type="button" onClick={() => pick(name)} aria-pressed={current === undefined ? undefined : shown === name}
      data-state={shown === null ? "open" : shown === name ? "picked" : "passed"} className="choice" style={{ background: field }}>
      <span className="slide-in flex min-h-0 flex-1 items-end">
        <span className="stage block"><Bottle slug={scent.slug} height={340} className="h-[clamp(190px,34dvh,360px)] w-auto" /></span>
      </span>
      <span className="flex min-h-28 w-full flex-col items-center pt-4">
        <ScentName scent={scent} size="font-display text-[1.45rem] md:text-4xl" onColor />
        {note && <span className="mt-1 text-sm font-semibold">{note}</span>}
      </span>
    </button>
  );

  return (
    <section aria-label={question}>
      <div className="bleed relative">
        <h2 className="pointer-events-none absolute inset-x-3 top-5 z-10 text-center text-[2rem] md:top-8 md:text-6xl">{question}</h2>
        <div className="duel">
          {side("left", left, leftField, leftNote)}
          {side("right", right, rightField)}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {onTie && <button type="button" onClick={() => { if (!timer.current) onTie(); }} className="btn btn-line">{tieText}</button>}
        {children}
      </div>
      <p className="mt-3 hidden text-center text-sm text-soft md:block">
        You can also use the left and right arrow keys{onTie ? ", or T for the middle button" : ""}.
      </p>
    </section>
  );
}

/** One notch per question. Dark notches are answered. */
export function Notches({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={label} className="flex h-6 items-center gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={`h-2 flex-1 rounded-full transition-colors ${index < done ? "bg-ink" : "bg-line"}`} />
      ))}
    </div>
  );
}
