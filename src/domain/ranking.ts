/**
 * Ranking logic. Pure functions only: no database, no React.
 *
 * A person's list is three ordered groups. A new fragrance goes into the group
 * matching their first reaction, and binary insertion finds its place there.
 */

export const REACTIONS = ["loved", "fine", "disliked"] as const;
export type Reaction = (typeof REACTIONS)[number];

export const REACTION_TEXT: Record<Reaction, string> = {
  loved: "Loved it",
  fine: "It was fine",
  disliked: "Didn't like it",
};

export const SCORE_RANGE: Record<Reaction, { high: number; low: number }> = {
  loved: { high: 10, low: 7 },
  fine: { high: 6.9, low: 4 },
  disliked: { high: 3.9, low: 0 },
};

/** The top of a group always gets the group's highest score. The low end is approached but never reached. */
export function scoreAt(reaction: Reaction, index: number, groupSize: number): number {
  const { high, low } = SCORE_RANGE[reaction];
  return high - ((high - low) * index) / groupSize;
}

export function formatScore(score: number): string {
  return score.toFixed(1);
}

/** What the person answered when shown the new fragrance next to one already on the list. */
export const CHOICES = ["newcomer", "opponent", "tie"] as const;
export type Choice = (typeof CHOICES)[number];

export type Placement =
  | { status: "comparing"; opponentIndex: number; asked: number; mostLeft: number }
  | { status: "placed"; index: number; asked: number };

/**
 * Replay the answers so far to find the next opponent or the final place.
 *
 * Keeping only the answers, not the search bounds, makes undo and resume simple:
 * undo drops the last answer, and resume replays the saved ones.
 */
export function replay(groupSize: number, choices: readonly Choice[]): Placement {
  let low = 0;
  let high = groupSize;

  for (const [step, choice] of choices.entries()) {
    if (low === high) throw new Error("There are more answers than comparisons.");
    const middle = Math.floor((low + high) / 2);
    if (choice === "tie") {
      if (step !== choices.length - 1) throw new Error("A tie must be the last answer.");
      return { status: "placed", index: middle + 1, asked: choices.length };
    }
    if (choice === "newcomer") high = middle;
    else low = middle + 1;
  }

  if (low === high) return { status: "placed", index: low, asked: choices.length };
  return {
    status: "comparing",
    opponentIndex: Math.floor((low + high) / 2),
    asked: choices.length,
    mostLeft: comparisonsNeeded(high - low),
  };
}

/** Worst case for a group: ceil(log2(n + 1)). */
export function comparisonsNeeded(groupSize: number): number {
  return Math.ceil(Math.log2(groupSize + 1));
}

export function insertAt<T>(list: readonly T[], item: T, index: number): T[] {
  const safeIndex = Math.max(0, Math.min(index, list.length));
  return [...list.slice(0, safeIndex), item, ...list.slice(safeIndex)];
}

export function without<T>(list: readonly T[], item: T): T[] {
  return list.filter((entry) => entry !== item);
}

export interface DirectChoice {
  winnerId: string;
  loserId: string;
}

/**
 * Only pairs the person actually saw become votes. Ties give none, and nothing is
 * inferred from the final order.
 */
export function votesFrom(newcomerId: string, group: readonly string[], choices: readonly Choice[]): DirectChoice[] {
  return choices.flatMap((choice, step) => {
    if (choice === "tie") return [];
    const before = replay(group.length, choices.slice(0, step));
    if (before.status !== "comparing") return [];
    const opponentId = group[before.opponentIndex];
    return choice === "newcomer"
      ? [{ winnerId: newcomerId, loserId: opponentId }]
      : [{ winnerId: opponentId, loserId: newcomerId }];
  });
}

export type RankedGroups = Record<Reaction, string[]>;

export function emptyGroups(): RankedGroups {
  return { loved: [], fine: [], disliked: [] };
}

export function findInGroups(groups: RankedGroups, id: string): { reaction: Reaction; index: number } | null {
  for (const reaction of REACTIONS) {
    const index = groups[reaction].indexOf(id);
    if (index !== -1) return { reaction, index };
  }
  return null;
}

export interface RankedEntry {
  id: string;
  reaction: Reaction;
  rank: number;
  score: number;
}

/** The whole list, best first: loved, then fine, then didn't like. */
export function flattenGroups(groups: RankedGroups): RankedEntry[] {
  let rank = 0;
  return REACTIONS.flatMap((reaction) =>
    groups[reaction].map((id, index) => ({
      id,
      reaction,
      rank: ++rank,
      score: scoreAt(reaction, index, groups[reaction].length),
    })),
  );
}

/** True when the list currently puts the loser of a choice above its winner. */
export function contradicts(groups: RankedGroups, choice: DirectChoice): boolean {
  const order = flattenGroups(groups).map((entry) => entry.id);
  const winner = order.indexOf(choice.winnerId);
  const loser = order.indexOf(choice.loserId);
  return winner !== -1 && loser !== -1 && loser < winner;
}

/** Put the winner directly above the loser. The winner joins the loser's group if they differ. */
export function moveAbove(groups: RankedGroups, choice: DirectChoice): RankedGroups {
  if (!contradicts(groups, choice)) return groups;
  const next: RankedGroups = {
    loved: without(groups.loved, choice.winnerId),
    fine: without(groups.fine, choice.winnerId),
    disliked: without(groups.disliked, choice.winnerId),
  };
  const loser = findInGroups(next, choice.loserId);
  if (!loser) return groups;
  next[loser.reaction] = insertAt(next[loser.reaction], choice.winnerId, loser.index);
  return next;
}
