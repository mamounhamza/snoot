"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { fieldPair } from "@/domain/palette";
import { Bottle } from "./Bottle";
import { fitName } from "./fit";
import type { Scent } from "./ScentName";

export type Side = "left" | "right";

/** Long enough to see the color take over, short enough not to wait for. Matches .choice in globals.css. */
const TAKE_OVER_MS = 320;

/**
 * The pick that just filled the screen. Every pair is a new Duel, so this is how the next
 * screen knows which color it starts from. It is forgotten once that screen is up.
 */
let lastPick: { slug: string; field: string; byKeyboard: boolean } | null = null;

/** The color on screen right now, for whatever is drawn after the last question. */
export function colorOnScreen(): string | undefined {
  return lastPick?.field;
}

/**
 * Two big choices. The parent gives a new `key` for each pair, which resets the
 * choice and plays the entrance.
 */
export function Duel({ question, left, right, leftNote, current, progress, onPick, onTie, tieText = "Too close to call", children }: {
  question: string;
  left: Scent;
  right: Scent;
  leftNote?: string;
  /** The side already chosen, on pages that show an existing vote. */
  current?: Side | null;
  /** Shown on top of the colors, like the bars on a story. */
  progress?: ReactNode;
  onPick: (side: Side) => void;
  onTie?: () => void;
  tieText?: string;
  children?: ReactNode;
}) {
  const [picked, setPicked] = useState<Side | null>(null);
  const [before] = useState(() => lastPick);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const section = useRef<HTMLElement>(null);
  const buttons = useRef<Record<Side, HTMLButtonElement | null>>({ left: null, right: null });
  const [leftField, rightField] = fieldPair(left.slug, right.slug);

  const pick = useCallback((side: Side) => {
    if (timer.current) return;
    setPicked(side);
    const byKeyboard = buttons.current[side]?.matches(":focus-visible") ?? false;
    timer.current = setTimeout(() => {
      timer.current = undefined;
      const pick = { slug: side === "left" ? left.slug : right.slug, field: side === "left" ? leftField : rightField, byKeyboard };
      lastPick = pick;
      setTimeout(() => { if (lastPick === pick) lastPick = null; }, 500);
      onPick(side);
    }, TAKE_OVER_MS);
  }, [onPick, left.slug, right.slug, leftField, rightField]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    // The buttons are new for each pair, so someone using Tab and Enter would lose their place.
    if (before?.byKeyboard) buttons.current[right.slug === before.slug ? "right" : "left"]?.focus({ preventScroll: true });
    // The step before can be scrolled down. The question must not start above the screen.
    if (section.current && section.current.getBoundingClientRect().top < 0) section.current.scrollIntoView({ block: "start" });
  }, [before, right.slug]);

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

  const stateOf = (name: Side) => {
    if (picked) return picked === name ? "picked" : "passed";
    if (current) return current === name ? "chosen" : "other";
    return "open";
  };

  const side = (name: Side, scent: Scent, field: string, note?: string) => {
    const line = current === name ? "Your pick" : note;
    return (
      <button type="button" ref={(button) => { buttons.current[name] = button; }} onClick={() => pick(name)}
        aria-pressed={current === undefined ? undefined : (picked ?? current) === name}
        data-state={stateOf(name)} className="choice" style={{ background: field }}>
        <span className="choice-body" data-from={before?.slug === scent.slug ? "middle" : "edge"}>
          <span className="choice-name @container">
            <span className="block text-balance font-display leading-[0.98]" style={{ fontSize: fitName(scent.name, "min(5.5rem, 11dvh)") }}>{scent.name}</span>
            <span className="mt-1.5 block text-sm leading-snug md:mt-2 md:text-lg">{scent.brand}{scent.concentration && `, ${scent.concentration}`}</span>
            {line && <span className="block text-sm font-semibold leading-snug md:text-lg">{line}</span>}
          </span>
          <span className="relative mt-3 block flex-1 lg:mt-0">
            {/* Drawn wider than its half on a phone: the empty margin of the drawing is what gets cropped. */}
            <span className="stage absolute inset-0 flex items-end justify-center">
              <Bottle eager slug={scent.slug} height={340} className="h-[min(100%,150cqi)] w-auto" />
            </span>
          </span>
        </span>
      </button>
    );
  };

  return (
    <section ref={section} aria-label={question}>
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-4 pt-3 md:px-8 md:pt-4">
          <div className="mx-auto min-h-6 max-w-3xl">{progress}</div>
          <h2 className="mt-1.5 whitespace-nowrap text-center text-[clamp(1.4rem,7vw,3.25rem)]">{question}</h2>
        </div>
        <div className="duel" style={{ background: before?.field }}>
          {side("left", left, leftField, leftNote)}
          {side("right", right, rightField)}
        </div>
      </div>
      {(onTie || children) && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-3">
          {onTie && <button type="button" onClick={() => { if (!timer.current) onTie(); }} className="btn btn-line">{tieText}</button>}
          {children}
        </div>
      )}
      <p className="mt-3 hidden text-center text-sm text-soft md:block">
        You can also use the left and right arrow keys{onTie ? ", or T for the middle button" : ""}.
      </p>
    </section>
  );
}

/** One notch per question. Dark notches are answered. Works on white and on any scent color. */
export function Notches({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={label} className="flex h-6 items-center gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={`h-1.5 flex-1 rounded-full transition-colors ${index < done ? "bg-ink" : "bg-ink/20"}`} />
      ))}
    </div>
  );
}
