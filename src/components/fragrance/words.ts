import { allNotes, type NotePyramid } from "@/domain/notes";

/** "rose, saffron and oud" */
export function joinWords(words: readonly string[]): string {
  return words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;
}

/** Popular scents were added from general knowledge. Their notes have no listing behind them, and pages must say so. */
export function hasUncheckedNotes({ notes, sourceUrl }: { notes: NotePyramid; sourceUrl: string | null }): boolean {
  return sourceUrl === null && allNotes(notes).length > 0;
}

/** Where the notes in a comparison come from. */
export function notesOrigin(...scents: { name: string; notes: NotePyramid; sourceUrl: string | null }[]): string {
  const unchecked = scents.filter(hasUncheckedNotes);
  if (unchecked.length === 0) return "From published note lists.";
  return `The notes for ${joinWords(unchecked.map(({ name }) => name))} are from general knowledge, not checked against a listing.`;
}
