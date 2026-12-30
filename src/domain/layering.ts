import { noteOverlap } from "./dupes";
import { allNotes, groupOf, NOTE_GROUP_NAMES, noteWeights, type Note, type NoteGroup, type NotePyramid } from "./notes";

/**
 * "What can I wear together?" Worked out from note lists with the rules people who layer agree on:
 * pair scents that differ, let a shared note join them, spray the heavier one first,
 * and never stack two loud ones. It is advice to try, not a promise about the smell.
 */

/** What one group of notes does for another. `a` and `b` become a note from each side. */
const PAIRINGS: readonly [a: NoteGroup, b: NoteGroup, strength: number, says: (a: string, b: string, plural: boolean) => string][] = [
  ["citrus", "sweet", 3, (a, b, many) => `the ${a} ${many ? "keep" : "keeps"} the ${b} from getting heavy`],
  ["woody", "sweet", 3, (a, b, many) => `the ${a} ${many ? "dry" : "dries"} out the ${b}`],
  ["green", "sweet", 2.5, (a, b, many) => `the ${a} ${many ? "cool" : "cools"} the ${b}`],
  ["spicy", "sweet", 2.5, (a, b, many) => `the ${a} ${many ? "wake" : "wakes"} up the ${b}`],
  ["citrus", "woody", 2.5, (a, b, many) => `the ${a} ${many ? "brighten" : "brightens"} the ${b}`],
  ["citrus", "warm", 2.5, (a, b, many) => `the ${a} ${many ? "lift" : "lifts"} the ${b}`],
  ["warm", "floral", 2.5, (a, b, many) => `the ${a} ${many ? "make" : "makes"} the ${b} deeper`],
  ["woody", "floral", 2.5, (a, b, many) => `the ${a} ${many ? "ground" : "grounds"} the ${b}`],
  ["woody", "fruity", 2.5, (a, b, many) => `the ${a} ${many ? "ground" : "grounds"} the ${b}`],
  ["warm", "fruity", 2, (a, b, many) => `the ${a} ${many ? "warm" : "warms"} up the ${b}`],
  ["spicy", "floral", 2, (a, b, many) => `the ${a} ${many ? "give" : "gives"} the ${b} some bite`],
  ["citrus", "floral", 2, (a, b, many) => `the ${a} ${many ? "freshen" : "freshens"} the ${b}`],
  ["sweet", "floral", 2, (a, b, many) => `the ${a} ${many ? "soften" : "softens"} the ${b}`],
  ["fresh", "sweet", 2, (a, b, many) => `the ${a} ${many ? "lighten" : "lightens"} the ${b}`],
  ["fresh", "woody", 2, (a, b, many) => `the ${a} ${many ? "lighten" : "lightens"} the ${b}`],
  ["fresh", "warm", 2, (a, b, many) => `the ${a} ${many ? "lighten" : "lightens"} the ${b}`],
  ["green", "warm", 2, (a, b, many) => `the ${a} ${many ? "cool" : "cools"} the ${b}`],
  ["spicy", "fruity", 1.5, (a, b, many) => `the ${a} ${many ? "give" : "gives"} the ${b} some bite`],
  ["fresh", "floral", 1.5, (a, b, many) => `the ${a} ${many ? "keep" : "keeps"} the ${b} light`],
  ["floral", "fruity", 1.5, (a, b, many) => `the ${a} ${many ? "soften" : "softens"} the ${b}`],
  ["green", "fruity", 1.5, (a, b, many) => `the ${a} ${many ? "freshen" : "freshens"} the ${b}`],
  ["green", "woody", 1.5, (a, b, many) => `the ${a} ${many ? "freshen" : "freshens"} the ${b}`],
  ["warm", "woody", 1, (a, b, many) => `the ${a} ${many ? "warm" : "warms"} up the ${b}`],
];

/** Notes that stay on skin all day and cover lighter ones. */
const HEAVY_GROUPS: ReadonlySet<NoteGroup> = new Set(["sweet", "warm", "woody"]);
/** Two scents that both shout one of these fight each other. */
const LOUD: ReadonlySet<Note> = new Set<Note>(["oud", "leather", "tobacco", "smoke", "incense", "patchouli", "castoreum", "civet", "birch", "tuberose", "styrax"]);

/** Fewer notes than this say too little about a scent to give advice. */
const MINIMUM_NOTES = 3;
/** Above this the two are nearly the same scent, so wearing both adds nothing. */
const TOO_ALIKE = 0.5;
/** Set by looking at pairs from the whole catalog: about the better half of them pass. */
export const GOOD_ENOUGH = 0.45;
const NOTES_NAMED = 2;

const isPlural = (note: Note) => /(notes|aldehydes|berries|dates|spices|resins|flowers|fruits)$/.test(note);
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

interface Profile { notes: Note[]; share: Record<NoteGroup, number>; heavy: number; loud: number }

function profileOf(pyramid: NotePyramid, weight: (note: Note) => number): Profile {
  const notes = allNotes(pyramid);
  const total = notes.reduce((sum, note) => sum + weight(note), 0) || 1;
  const share = Object.fromEntries(NOTE_GROUP_NAMES.map((group) => [group, 0])) as Record<NoteGroup, number>;
  for (const note of notes) share[groupOf(note)] += weight(note) / total;
  const heavy = NOTE_GROUP_NAMES.filter((group) => HEAVY_GROUPS.has(group)).reduce((sum, group) => sum + share[group], 0);
  return { notes, share, heavy, loud: notes.filter((note) => LOUD.has(note)).length };
}

/** The note to name for a group: one the other scent lacks, loud ones first, then the one most people know. */
function namedNote(from: Profile, group: NoteGroup, other: Profile, weight: (note: Note) => number): Note | undefined {
  return from.notes.filter((note) => groupOf(note) === group && !other.notes.includes(note))
    .sort((a, b) => Number(LOUD.has(b)) - Number(LOUD.has(a)) || weight(a) - weight(b))[0];
}

export interface Layer<T> {
  partner: T;
  score: number;
  /** One or two short sentences: what each adds, and what joins them. */
  why: string;
  /** Which one to spray first, or null when they weigh about the same. */
  first: "this" | "partner" | null;
}

type HasNotes = { notes: NotePyramid };

function layer<T extends HasNotes>(mine: Profile, theirs: Profile, target: HasNotes, partner: T, weight: (note: Note) => number): Layer<T> | null {
  if (mine.notes.length < MINIMUM_NOTES || theirs.notes.length < MINIMUM_NOTES) return null;
  if (mine.loud > 0 && theirs.loud > 0 && mine.loud + theirs.loud > 2) return null;
  if (noteOverlap(target.notes, partner.notes, weight) > TOO_ALIKE) return null;

  let score = 0;
  let best = { gain: 0, text: "" };
  for (const [a, b, strength, says] of PAIRINGS) {
    for (const [one, other] of [[mine, theirs], [theirs, mine]]) {
      // Only what one side has and the other lacks is worth adding.
      const gain = strength * Math.max(0, one.share[a] - other.share[a]) * Math.max(0, other.share[b] - one.share[b]);
      score += gain;
      if (gain <= best.gain) continue;
      const [from, to] = [namedNote(one, a, other, weight), namedNote(other, b, one, weight)];
      if (from && to) best = { gain, text: says(from, to, isPlural(from)) };
    }
  }
  if (!best.text) return null;

  const shared = mine.notes.filter((note) => theirs.notes.includes(note)).sort((x, y) => weight(y) - weight(x));
  score += Math.min(shared.length, 3) * 0.04 - Math.max(0, mine.heavy + theirs.heavy - 1.2) * 0.5;
  const joined = shared.length > 0 ? ` Both have ${shared.slice(0, NOTES_NAMED).join(" and ")}, so they blend.` : "";
  const difference = mine.heavy - theirs.heavy;
  return { partner, score, why: `${capital(best.text)}.${joined}`, first: Math.abs(difference) < 0.1 ? null : difference > 0 ? "this" : "partner" };
}

const byScore = (a: { score: number }, b: { score: number }) => b.score - a.score;

/** The best things to wear with one scent, best first. Empty when nothing is a good idea. */
export function layersFor<T extends HasNotes>(target: HasNotes, others: readonly T[], everything: readonly NotePyramid[], limit = 3): Layer<T>[] {
  const weight = noteWeights(everything);
  const mine = profileOf(target.notes, weight);
  return others.flatMap((other) => layer(mine, profileOf(other.notes, weight), target, other, weight) ?? [])
    .filter(({ score }) => score >= GOOD_ENOUGH).sort(byScore).slice(0, limit);
}

/** The best pairs on a whole shelf. Each scent shows up once, so one easy match can't fill the list. */
export function bestLayers<T extends HasNotes>(shelf: readonly T[], everything: readonly NotePyramid[], limit = 6): (Layer<T> & { scent: T })[] {
  const weight = noteWeights(everything);
  const profiles = shelf.map(({ notes }) => profileOf(notes, weight));
  const pairs = shelf.flatMap((scent, i) => shelf.slice(i + 1).flatMap((partner, step) => {
    const found = layer(profiles[i], profiles[i + 1 + step], scent, partner, weight);
    return found && found.score >= GOOD_ENOUGH ? [{ ...found, scent }] : [];
  })).sort(byScore);
  const used = new Set<T>();
  return pairs.filter(({ scent, partner }) => {
    if (used.has(scent) || used.has(partner)) return false;
    used.add(scent).add(partner);
    return true;
  }).slice(0, limit);
}
