"use client";

import type { ReactNode } from "react";
import { canBeRanked, type Label } from "@/domain/labels";
import { fieldOf } from "@/domain/palette";
import type { Reaction } from "@/domain/ranking";
import { Bottle } from "./Bottle";
import { fitName } from "./fit";
import { LabelPicker, ReactionPicker } from "./Pickers";
import type { Scent } from "./ScentName";

/** The two questions before the duels, asked inside the scent's own color. */
export function AskStage({ scent, label, canWant = true, disabled, top, error, later, onLabel, onReaction }: {
  scent: Scent;
  label: Label | null;
  canWant?: boolean;
  disabled?: boolean;
  top?: ReactNode;
  error?: ReactNode;
  later?: ReactNode;
  onLabel: (label: Label) => void;
  onReaction: (reaction: Reaction) => void;
}) {
  const askFeeling = label !== null && canBeRanked(label);
  return (
    <div className="flex min-h-[calc(100dvh-10.5rem)] flex-col overflow-clip md:min-h-[calc(100dvh-7rem)]" style={{ background: fieldOf(scent.slug) }}>
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-3 md:px-8">
        {top}
        <div className="flex flex-1 flex-col md:grid md:grid-cols-[1.15fr_1fr] md:gap-10">
          <div className="flex flex-1 flex-col md:justify-center md:py-4">
            <div className="@container pt-4 md:pt-0">
              <h1 className="leading-[0.92]!" style={{ fontSize: fitName(scent.name, "min(7rem, 13dvh)", 2) }}>{scent.name}</h1>
              <p className="mt-2 md:text-xl">{scent.brand}{scent.concentration && `, ${scent.concentration}`}</p>
            </div>
            {error && <div className="mt-4">{error}</div>}
            <section aria-labelledby="have" className="mt-6 grid gap-3">
              <h2 id="have" className="text-2xl md:text-3xl">What do you have?</h2>
              <LabelPicker current={label} canWant={canWant} onPick={onLabel} disabled={disabled} />
            </section>
            <div className="relative mt-6 flex min-h-56 flex-1 flex-col justify-end md:block md:min-h-0 md:flex-none">
              {/* On a phone the bottle stands in the middle, then steps aside for the second question. */}
              <span className={`absolute inset-y-0 left-1/2 flex items-end transition-transform duration-300 md:hidden ${askFeeling ? "translate-x-[8%]" : "-translate-x-1/2"}`}>
                <Bottle slug={scent.slug} height={300} className="h-full max-h-96 w-auto" />
              </span>
              {askFeeling && (
                <section aria-labelledby="felt" className="rise relative grid w-[58%] gap-3 pb-4 md:w-auto md:max-w-lg md:pb-0">
                  <h2 id="felt" className="text-2xl md:text-3xl">How do you feel about it?</h2>
                  <ReactionPicker onPick={onReaction} disabled={disabled} />
                  {later}
                </section>
              )}
            </div>
          </div>
          <div className="relative hidden md:block">
            <span className="absolute inset-0 flex items-end justify-center">
              <Bottle eager slug={scent.slug} height={620} className="h-[min(92%,44rem)] w-auto" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
