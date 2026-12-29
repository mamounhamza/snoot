import type { Segment, Season } from "./labels";
import { allNotes, groupOf, noteWeights, type Note, type NotePyramid } from "./notes";

export interface Candidate {
  slug: string;
  segment: Segment | null;
  seasons: readonly Season[];
  notes: NotePyramid;
  /** Whole US dollars for an ordinary bottle, or null when we don't know. */
  priceUsd: number | null;
}

export interface Wish {
  love: Note[];
  avoid: Note[];
  season: Season | null;
  segment: Segment | null;
  maxPrice: number | null;
}

export const NO_WISH: Wish = { love: [], avoid: [], season: null, segment: null, maxPrice: null };

export function isEmptyWish(wish: Wish): boolean {
  return wish.love.length === 0 && wish.avoid.length === 0 && !wish.season && !wish.segment && wish.maxPrice === null;
}

export interface Match { slug: string; has: Note[]; near: Note[]; score: number }

/** A cousin of the note you asked for is worth something, but never as much as the note itself. */
const COUSIN = 0.3;
/** Seasons are opinion, so they break ties and never outvote a note. */
const SEASON_BONUS = 0.25;

/**
 * Notes you avoid, your budget and the kind of house are rules. Everything else adds to a score.
 * Cost: every candidate is checked once against every wanted note, so O(candidates × notes).
 */
export function recommend(candidates: readonly Candidate[], wish: Wish): Match[] {
  const weight = noteWeights(candidates.map((candidate) => candidate.notes));
  const wanted = wish.love.reduce((sum, note) => sum + weight(note), 0);

  const matches: Match[] = [];
  for (const { slug, segment, seasons, notes, priceUsd } of candidates) {
    const inside = allNotes(notes);
    if (inside.length === 0) continue;
    if (wish.avoid.some((note) => inside.includes(note))) continue;
    if (wish.segment && segment !== wish.segment) continue;
    // An unknown price might break the budget, so it is left out instead of guessed.
    if (wish.maxPrice !== null && (priceUsd === null || priceUsd > wish.maxPrice)) continue;

    const has = wish.love.filter((note) => inside.includes(note));
    const near = wish.love.filter((note) => !has.includes(note) && inside.some((other) => groupOf(other) === groupOf(note)));
    if (wish.love.length > 0 && has.length === 0) continue;

    const points = has.reduce((sum, note) => sum + weight(note), 0) + near.reduce((sum, note) => sum + COUSIN * weight(note), 0);
    const inSeason = wish.season !== null && seasons.includes(wish.season);
    if (wish.love.length === 0 && wish.season && !inSeason) continue;
    matches.push({ slug, has, near, score: (wanted ? points / wanted : 0) + (inSeason ? SEASON_BONUS : 0) });
  }
  return matches.sort((a, b) => b.score - a.score || b.has.length - a.has.length || (a.slug < b.slug ? -1 : 1));
}

/** Learning from fewer than this would mostly echo a single bottle. */
export const TASTE_NOTES_MINIMUM = 3;
const FAVORITES = 5;

/**
 * The notes someone scores highest. A 5 is neutral: anything above pulls its notes up, anything below
 * pulls them down. Rare notes count for more, or everyone's favorite note would be bergamot.
 */
export function favoriteNotes(ranked: readonly { score: number; notes: NotePyramid }[], everything: readonly NotePyramid[]): Note[] {
  if (ranked.length < TASTE_NOTES_MINIMUM) return [];
  const weight = noteWeights(everything);
  const pull = new Map<Note, number>();
  for (const { score, notes } of ranked) {
    for (const note of allNotes(notes)) pull.set(note, (pull.get(note) ?? 0) + (score - 5) * weight(note));
  }
  return [...pull].filter(([, total]) => total > 0)
    .sort(([noteA, a], [noteB, b]) => b - a || (noteA < noteB ? -1 : 1))
    .slice(0, FAVORITES).map(([note]) => note);
}
