import type { Label } from "./labels";
import { emptyGroups, insertAt, REACTIONS, replay, votesFrom, type Choice, type RankedGroups, type Reaction } from "./ranking";

export interface GuestItem { slug: string; label: Label; reaction: Reaction }

/** Everything a visitor has done. It lives in their browser until they sign up. */
export interface GuestProgress {
  picks: string[];
  done: { slug: string; label: Label; reaction: Reaction; choices: Choice[] }[];
  current: { label: Label | null; reaction: Reaction | null; choices: Choice[] };
}

export const NO_PROGRESS: GuestProgress = { picks: [], done: [], current: { label: null, reaction: null, choices: [] } };

/** Rebuilds the list by replaying each placement, the same way the server does it. */
export function guestGroups(done: GuestProgress["done"]): { groups: RankedGroups; votes: { winner: string; loser: string }[] } {
  const groups = emptyGroups();
  const votes: { winner: string; loser: string }[] = [];
  for (const item of done) {
    const group = groups[item.reaction];
    const place = replay(group.length, item.choices);
    if (place.status !== "placed") throw new Error("A finished item has no place.");
    votes.push(...votesFrom(item.slug, group, item.choices).map((vote) => ({ winner: vote.winnerId, loser: vote.loserId })));
    groups[item.reaction] = insertAt(group, item.slug, place.index);
  }
  return { groups, votes };
}

/** Moves the current item to `done` once its place is known. */
export function settle(progress: GuestProgress): GuestProgress {
  const { label, reaction, choices } = progress.current;
  const slug = progress.picks[progress.done.length];
  if (!slug || !label || !reaction) return progress;
  if (replay(guestGroups(progress.done).groups[reaction].length, choices).status !== "placed") return progress;
  return { ...progress, done: [...progress.done, { slug, label, reaction, choices }], current: NO_PROGRESS.current };
}

export function guestPayload(progress: GuestProgress): { items: GuestItem[]; votes: { winner: string; loser: string }[] } {
  const { groups, votes } = guestGroups(progress.done);
  const items = REACTIONS.flatMap((reaction) => groups[reaction]).map((slug) => {
    const { label, reaction } = progress.done.find((item) => item.slug === slug)!;
    return { slug, label, reaction };
  });
  return { items, votes };
}

/** One step back: the last answer, then the reaction, then the label, then the previous fragrance. */
export function stepBack(progress: GuestProgress): GuestProgress {
  const { picks, done, current } = progress;
  if (current.choices.length) return { ...progress, current: { ...current, choices: current.choices.slice(0, -1) } };
  if (current.reaction) return { ...progress, current: { ...current, reaction: null } };
  if (current.label) return { ...progress, current: { ...current, label: null } };
  const last = done.at(-1);
  if (!last) return { ...progress, picks: picks.slice(0, -1) };
  const { label, reaction, choices } = last;
  return {
    ...progress,
    done: done.slice(0, -1),
    current: choices.length ? { label, reaction, choices: choices.slice(0, -1) } : { label, reaction: null, choices: [] },
  };
}
