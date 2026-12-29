import { closestByNotes } from "./dupes";
import type { NotePyramid } from "./notes";

const SHOWN = 3;

/**
 * "Do I already own something like this?" Pairs that people really compare come first,
 * because that is stronger evidence than two note lists that look alike.
 */
export function closestOnShelf<T extends { fragranceId: string; notes: NotePyramid }>(
  target: NotePyramid, owned: readonly T[], comparedIds: ReadonlySet<string>, everything: readonly NotePyramid[],
): { known: T[]; similar: T[] } {
  const known = owned.filter((entry) => comparedIds.has(entry.fragranceId)).slice(0, SHOWN);
  const rest = owned.filter((entry) => !comparedIds.has(entry.fragranceId));
  return { known, similar: closestByNotes(target, rest, everything, SHOWN).slice(0, SHOWN - known.length) };
}
