/**
 * Measures how well note lists alone find a known dupe.
 *   npm run eval
 * Each pair in dupes.json was named by people, with a source. For every original we rank the Middle Eastern
 * scents by their notes and look at where the known dupe lands. Two simpler methods show what the rarity
 * weights add: counting every note the same, and picking at random.
 */
import { catalog, seedDupes } from "@/db/seed/catalog";
import { noteOverlap } from "@/domain/dupes";
import { allNotes, type Note, noteWeights } from "@/domain/notes";

const bySlug = new Map(catalog.map((scent) => [scent.slug, scent]));
const candidates = catalog.filter(({ segment, notes }) => segment === "middle_eastern" && allNotes(notes).length > 0);
const pairs = seedDupes.flatMap(({ original, dupe }) => {
  const from = bySlug.get(original)!;
  return allNotes(from.notes).length > 0 && candidates.some(({ slug }) => slug === dupe) ? [{ from, dupe }] : [];
});

/** Where the known dupe lands, 1 being first. Ties count as the middle of the tie, so luck can't help. */
function ranks(weight: (note: Note) => number): number[] {
  return pairs.map(({ from, dupe }) => {
    const scores = new Map(candidates.filter(({ slug }) => slug !== from.slug).map(({ slug, notes }) => [slug, noteOverlap(from.notes, notes, weight)]));
    const known = scores.get(dupe)!;
    const others = [...scores.values()];
    return 1 + others.filter((score) => score > known).length + (others.filter((score) => score === known).length - 1) / 2;
  });
}

const share = (list: number[], top: number) => list.filter((rank) => rank <= top).length / list.length;
const percent = (value: number) => `${Math.round(value * 100)}%`;
const row = (name: string, list: number[]) => ({
  method: name, "top 3": percent(share(list, 3)), "top 10": percent(share(list, 10)),
  "mean reciprocal rank": (list.reduce((sum, rank) => sum + 1 / rank, 0) / list.length).toFixed(2),
});

console.log(`${pairs.length} of ${seedDupes.length} pairs have notes on both sides. ${candidates.length} candidates each.`);
console.table([
  row("rare notes count more", ranks(noteWeights(catalog.map(({ notes }) => notes)))),
  row("every note counts the same", ranks(() => 1)),
]);
console.log(`At random: top 3 ${(300 / candidates.length).toFixed(1)}%, top 10 ${(1000 / candidates.length).toFixed(1)}%.`);
