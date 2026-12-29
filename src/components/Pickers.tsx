"use client";

import { LABELS, LABEL_TEXT, type Label } from "@/domain/labels";
import { REACTION_TEXT, REACTIONS, type Reaction } from "@/domain/ranking";

export function LabelPicker({ current, onPick, disabled, canWant = true }: {
  current?: Label | null; onPick: (label: Label) => void; disabled?: boolean; canWant?: boolean;
}) {
  return (
    <div role="group" aria-label="What you have" className="flex flex-wrap gap-2">
      {LABELS.filter((label) => canWant || label !== "want").map((label) => (
        <button key={label} type="button" disabled={disabled} aria-pressed={current === label} onClick={() => onPick(label)} className="tag font-semibold">
          {LABEL_TEXT[label]}
        </button>
      ))}
    </div>
  );
}

/** The more you like it, the louder it is. */
const REACTION_SIZE: Record<Reaction, string> = {
  loved: "min-h-20 text-[2rem] md:min-h-20 md:text-5xl",
  fine: "min-h-16 text-[1.55rem] md:min-h-16 md:text-3xl",
  disliked: "min-h-14 text-xl md:text-2xl",
};

export function ReactionPicker({ onPick, disabled }: { onPick: (reaction: Reaction) => void; disabled?: boolean }) {
  return (
    <div role="group" aria-label="Your first reaction" className="grid gap-2">
      {REACTIONS.map((reaction) => (
        <button key={reaction} type="button" disabled={disabled} onClick={() => onPick(reaction)}
          className={`rounded-[14px] bg-paper px-4 text-left font-display leading-none transition-[background-color,color,transform] duration-100 hover:bg-ink hover:text-paper active:scale-[0.97] disabled:opacity-55 md:px-6 ${REACTION_SIZE[reaction]}`}>
          {REACTION_TEXT[reaction]}
        </button>
      ))}
    </div>
  );
}
