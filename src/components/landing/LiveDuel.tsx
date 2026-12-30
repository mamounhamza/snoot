"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bottle } from "@/components/Bottle";
import type { Side } from "@/components/Duel";
import type { Scent } from "@/components/ScentName";
import { app } from "@/config/app";
import { fieldPair } from "@/domain/palette";
import { HERO_PAIRS } from "./examples";
import styles from "./landing.module.css";

/** The color takes over in about 420 ms, then you get a moment to enjoy it. */
const NEXT_PAIR_MS = 850;

/** The real question, playable before signing up. Nothing is stored or sent, and the page says so. */
export function LiveDuel() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<Side | null>(null);
  /** The color that won the last round. It stays behind the next pair while they slide in. */
  const [backdrop, setBackdrop] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const [left, right] = HERO_PAIRS[round % HERO_PAIRS.length];
  const [leftField, rightField] = fieldPair(left.slug, right.slug);

  function pick(side: Side) {
    if (picked) return;
    setPicked(side);
    setBackdrop(side === "left" ? leftField : rightField);
    timer.current = setTimeout(() => {
      setPicked(null);
      setRound((current) => current + 1);
    }, NEXT_PAIR_MS);
  }

  // The button itself stays in place between rounds, so keyboard focus is never lost. Only its inside is replaced.
  const half = (side: Side, scent: Scent, field: string) => (
    <button type="button" onClick={() => pick(side)} className={styles.half}
      data-state={picked === null ? "open" : picked === side ? "picked" : "passed"}>
      <span key={round} style={{ background: field }}
        className={`absolute inset-0 block ${round === 0 ? "" : side === "left" ? styles.fromLeft : styles.fromRight}`}>
        <span className={`${styles.content} absolute inset-0 block`}>
          <span className={`absolute inset-x-2 top-[calc(29.5vw+2.25rem)] block md:top-[calc(8.7vw+3rem)] ${side === "left" ? "md:left-8 md:right-auto md:text-left" : "md:left-auto md:right-8 md:text-right"} md:max-w-[15rem] lg:max-w-[17rem]`}>
            <span className="block font-display text-[1.35rem] leading-[1.05] md:text-4xl">{scent.name}</span>
            <span className="mt-1 block text-sm md:text-base">{scent.brand}</span>
          </span>
          <span className={`absolute bottom-0 flex w-full justify-center ${side === "left" ? "md:left-[10%]" : "md:right-[10%]"}`}>
            <span className={`${styles.bottle} block`}>
              <Bottle eager slug={scent.slug} height={460} className="h-[min(29svh,74vw)] w-auto md:h-[min(56svh,50vw)]" />
            </span>
          </span>
        </span>
      </span>
    </button>
  );

  return (
    <section aria-label="Try it" className="flex min-h-[calc(100svh-6.25rem)] flex-col md:min-h-[min(calc(100svh-6.25rem),100vw)]">
      <div className="relative flex min-h-[27rem] flex-1 overflow-hidden" style={{ background: backdrop }}>
        <h1 className="pointer-events-none absolute inset-x-0 top-5 z-10 text-center text-[16vw] leading-[0.92] md:top-6 md:whitespace-nowrap md:text-[8.7vw]">
          This one, <br className="md:hidden" />or that one?
        </h1>
        {half("left", left, leftField)}
        {half("right", right, rightField)}
      </div>
      <div className="flex flex-col gap-x-10 gap-y-4 px-4 py-5 md:mx-auto md:w-full md:max-w-6xl md:flex-row md:items-center md:justify-between md:px-8">
        <p className="max-w-xl text-lg leading-snug">
          Go on, tap one. {app.name} ranks the perfumes you own, two at a time, then finds you dupes and what to try next.{" "}
          <span className="text-soft">Taps up here aren’t saved.</span>
        </p>
        <div className="flex flex-none flex-wrap items-center gap-x-6">
          <Link href="/try" className="btn btn-main">Rank three now</Link>
          <Link href="/sign-up" className="link">Create an account</Link>
        </div>
      </div>
      <p role="status" className="sr-only">{round > 0 && `Next: ${left.name} or ${right.name}?`}</p>
    </section>
  );
}
