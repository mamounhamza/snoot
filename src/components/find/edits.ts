import { NOTE_GROUPS, NOTE_GROUP_NAMES, type Note, type NoteGroup } from "@/domain/notes";
import type { Relaxed, Wish } from "@/domain/recommend";

export type NoteList = "love" | "avoid";

/** A note is loved or avoided, never both, so adding it to one list takes it off the other. */
export function toggleNote(wish: Wish, list: NoteList, note: Note): Wish {
  const on = wish[list].includes(note);
  const other = list === "love" ? "avoid" : "love";
  return { ...wish, [list]: on ? wish[list].filter((one) => one !== note) : [...wish[list], note], [other]: wish[other].filter((one) => one !== note) };
}

export const avoidsAll = (wish: Wish, group: NoteGroup) => NOTE_GROUPS[group].every((note) => wish.avoid.includes(note));

export function toggleWholeGroup(wish: Wish, group: NoteGroup): Wish {
  const inGroup = (note: Note) => (NOTE_GROUPS[group] as readonly Note[]).includes(note);
  const rest = wish.avoid.filter((note) => !inGroup(note));
  if (avoidsAll(wish, group)) return { ...wish, avoid: rest };
  return { ...wish, love: wish.love.filter((note) => !inGroup(note)), avoid: [...rest, ...NOTE_GROUPS[group]] };
}

/** "No flowers" is one chip, not twenty-five. */
export function avoidedParts(wish: Wish): { groups: NoteGroup[]; notes: Note[] } {
  const groups = NOTE_GROUP_NAMES.filter((group) => avoidsAll(wish, group));
  return { groups, notes: wish.avoid.filter((note) => !groups.some((group) => (NOTE_GROUPS[group] as readonly Note[]).includes(note))) };
}

const HOUSES = { designer: "designer houses", niche: "niche houses", middle_eastern: "Middle Eastern houses" } as const;

export function relaxText({ rule }: Relaxed, wish: Wish): string {
  switch (rule.kind) {
    case "budget": return `Go over $${wish.maxPrice}`;
    case "house": return `Look beyond ${wish.segment ? HOUSES[wish.segment] : "that house"}`;
    case "season": return `Forget about ${wish.season}`;
    case "avoid": return "Allow the notes you ruled out";
    case "love": return "Drop the notes, keep the rest";
    case "all rules": return "Keep the notes, drop every rule";
    case "swap": return rule.alone ? `Just show me ${rule.to}` : `Try ${rule.to} instead of ${rule.from}`;
  }
}
