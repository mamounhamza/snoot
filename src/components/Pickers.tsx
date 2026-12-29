"use client";

import { LABELS, LABEL_TEXT, type Label } from "@/domain/labels";
import { REACTION_TEXT, REACTIONS, type Reaction } from "@/domain/ranking";

export function LabelPicker({ current, onPick, disabled, canWant = true }: {
  current?: Label | null; onPick: (label: Label) => void; disabled?: boolean; canWant?: boolean;
}) {
  return (
    <div role="group" aria-label="What you have" className="flex flex-wrap gap-2">
      {LABELS.filter((label) => canWant || label !== "want").map((label) => (
        <button key={label} type="button" disabled={disabled} aria-pressed={current === label} onClick={() => onPick(label)} className="tag">
          {LABEL_TEXT[label]}
        </button>
      ))}
    </div>
  );
}

const REACTION_STYLE: Record<Reaction, string> = {
  loved: "border-pop text-pop",
  fine: "border-leaf text-leaf",
  disliked: "border-alarm text-alarm",
};

export function ReactionPicker({ onPick, disabled }: { onPick: (reaction: Reaction) => void; disabled?: boolean }) {
  return (
    <div role="group" aria-label="Your first reaction" className="grid gap-3">
      {REACTIONS.map((reaction) => (
        <button key={reaction} type="button" disabled={disabled} onClick={() => onPick(reaction)}
          className={`min-h-16 rounded-[4px] border-l-8 bg-mist px-5 text-left font-display text-2xl font-semibold hover:bg-line disabled:opacity-55 ${REACTION_STYLE[reaction]}`}>
          {REACTION_TEXT[reaction]}
        </button>
      ))}
    </div>
  );
}
