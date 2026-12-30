import type { Segment, Season } from "./labels";
import { hash } from "./hash";
import { allNotes, noteWeights, type Note, type NotePyramid } from "./notes";
import { groupBy } from "./groupBy";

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

export interface Match {
  slug: string;
  has: Note[];
  /** Wanted notes that are missing, each with the most similar note this scent does have. */
  near: { wanted: Note; instead: Note }[];
  /** Its two rarest other notes, so ten scents with leather don't all sound the same. */
  also: Note[];
  score: number;
}

/**
 * Notes that do a similar job in a perfume. Smaller than the note groups on purpose:
 * vanilla and coffee are both "sweet", but nobody would accept one for the other.
 */
const COUSINS: readonly (readonly Note[])[] = [
  ["bergamot", "lemon", "orange", "blood orange", "mandarin", "grapefruit", "lime", "yuzu", "citron"],
  ["neroli", "orange blossom", "petitgrain"],
  ["blackcurrant", "raspberry", "strawberry", "red berries", "blackberry", "pomegranate", "cherry"],
  ["peach", "apricot", "plum", "osmanthus"], ["plum", "dates"], ["apple", "pear", "quince"], ["melon", "watermelon"],
  ["pineapple", "mango", "coconut", "banana", "passion fruit", "tropical fruits"],
  ["jasmine", "tuberose", "orange blossom", "gardenia", "ylang-ylang", "white flowers", "honeysuckle", "magnolia", "hedione"],
  ["rose", "peony", "geranium"], ["iris", "violet", "heliotrope", "mimosa", "powdery notes"],
  ["lily of the valley", "lily", "freesia", "cyclamen", "lotus"],
  ["lavender", "sage", "rosemary", "thyme", "basil", "artemisia", "tarragon"], ["pine", "fir", "cypress", "juniper"],
  ["green notes", "galbanum", "violet leaf", "ivy", "fern"],
  ["cinnamon", "nutmeg", "clove", "cardamom", "spices"], ["star anise", "licorice"], ["black pepper", "pink pepper", "sichuan pepper", "ginger"],
  ["vanilla", "tonka bean", "benzoin"], ["caramel", "praline", "sugar", "marshmallow", "candied fruit", "honey"],
  ["chocolate", "coffee"], ["almond", "hazelnut", "pistachio", "praline"], ["rum", "cognac", "whisky"], ["milk", "cream"],
  ["sandalwood", "cedar", "guaiac wood", "cashmeran", "papyrus", "mahogany", "oak", "driftwood", "woody notes"],
  ["vetiver", "patchouli", "oakmoss", "moss", "akigalawood"],
  ["tobacco", "leather", "suede", "smoke", "birch"], ["smoke", "incense", "frankincense", "myrrh", "opoponax"],
  ["amber", "labdanum", "benzoin", "tolu balsam", "styrax", "resins"],
  ["ambergris", "ambroxan", "ambrette"], ["musk", "ambrette", "iso e super"],
  ["sea notes", "salt", "water notes", "ozone", "mineral notes"], ["castoreum", "civet"],
];

export function cousinsOf(note: Note): Note[] {
  return [...new Set(COUSINS.filter((family) => family.includes(note)).flat())].filter((other) => other !== note);
}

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
  const cousins = new Map(wish.love.map((note) => [note, cousinsOf(note)]));
  const wanted = wish.love.reduce((sum, note) => sum + weight(note), 0);

  const matches: (Match & { focus: number })[] = [];
  for (const { slug, segment, seasons, notes, priceUsd } of candidates) {
    const inside = allNotes(notes);
    if (inside.length === 0) continue;
    if (wish.avoid.some((note) => inside.includes(note))) continue;
    if (wish.segment && segment !== wish.segment) continue;
    // An unknown price might break the budget, so it is left out instead of guessed.
    if (wish.maxPrice !== null && (priceUsd === null || priceUsd > wish.maxPrice)) continue;

    const has = wish.love.filter((note) => inside.includes(note));
    const near = wish.love.filter((note) => !has.includes(note)).flatMap((note) => {
      // A note that already answers another wish can't stand in for this one too.
      const instead = cousins.get(note)!.find((other) => inside.includes(other) && !wish.love.includes(other));
      return instead ? [{ wanted: note, instead }] : [];
    });
    if (wish.love.length > 0 && has.length === 0) continue;

    const found = has.reduce((sum, note) => sum + weight(note), 0);
    const points = found + near.reduce((sum, { wanted: note }) => sum + COUSIN * weight(note), 0);
    const inSeason = wish.season !== null && seasons.includes(wish.season);
    if (wish.love.length === 0 && wish.season && !inSeason) continue;
    const said = [...wish.love, ...near.map(({ instead }) => instead)];
    const also = inside.filter((note) => !said.includes(note)).sort((a, b) => weight(b) - weight(a)).slice(0, 2);
    matches.push({
      slug, has, near, also,
      score: (wanted ? points / wanted : 0) + (inSeason ? SEASON_BONUS : 0),
      focus: found / inside.reduce((sum, note) => sum + weight(note), 0),
    });
  }
  // Between equals, rose counts for more in a list of four notes than in a list of fifteen.
  // Whatever is still tied is mixed by its hash, or houses starting with A would always win.
  return matches
    .sort((a, b) => b.score - a.score || b.has.length - a.has.length || b.focus - a.focus || hash(a.slug) - hash(b.slug))
    .map(({ slug, has, near, also, score }) => ({ slug, has, near, also, score }));
}

const words = (notes: readonly string[], last = "and") =>
  notes.length < 2 ? notes.join("") : `${notes.slice(0, -1).join(", ")} ${last} ${notes[notes.length - 1]}`;

/** More than this many "no this, no that" and the reason stops being readable. */
const EXPLAINED_GAPS = 2;

/** Why a scent is in the list, in plain words: "Has vanilla, plus iris and plum. No leather, but it has smoke." */
export function explain(match: Match, wish: Wish, seasons: readonly Season[]): string {
  const { has, near, also } = match;
  const missing = wish.love.filter((note) => !has.includes(note) && !near.some(({ wanted }) => wanted === note));
  const parts: string[] = [];
  if (has.length === 0) parts.push(`Has ${words(also)}.`);
  else parts.push(`Has ${words(has)}${has.length < 3 && also.length > 0 ? `, plus ${words(also)}` : ""}.`);
  const gaps = near.slice(0, EXPLAINED_GAPS);
  // Two wishes can share one stand-in: "No ozone or water notes, but it has sea notes."
  for (const [instead, same] of groupBy(gaps, (gap) => gap.instead)) parts.push(`No ${words(same.map(({ wanted }) => wanted), "or")}, but it has ${instead}.`);
  const bare = missing.slice(0, EXPLAINED_GAPS - gaps.length);
  if (bare.length > 0) parts.push(`No ${bare.join(" or ")}.`);
  if (wish.season && seasons.includes(wish.season)) parts.push(`Good in ${wish.season}.`);
  if (has.length === 0 && wish.avoid.length > 0) {
    parts.push(wish.avoid.length > 3 ? "Nothing you ruled out." : `No ${words(wish.avoid, "or")}, as asked.`);
  }
  return parts.join(" ");
}

export type Rule = { kind: "budget" | "house" | "season" | "avoid" | "love" | "all rules" } | { kind: "swap"; from: Note; to: Note; alone?: boolean };
export interface Relaxed { rule: Rule; wish: Wish; count: number }

/**
 * When nothing fits: every single rule that could go, and how many scents that would bring back.
 * Only when no single change helps does it suggest dropping several at once.
 */
export function relaxations(candidates: readonly Candidate[], wish: Wish): Relaxed[] {
  const options: { rule: Rule; wish: Wish }[] = [];
  if (wish.maxPrice !== null) options.push({ rule: { kind: "budget" }, wish: { ...wish, maxPrice: null } });
  if (wish.segment) options.push({ rule: { kind: "house" }, wish: { ...wish, segment: null } });
  if (wish.season) options.push({ rule: { kind: "season" }, wish: { ...wish, season: null } });
  if (wish.avoid.length > 0) options.push({ rule: { kind: "avoid" }, wish: { ...wish, avoid: [] } });
  const swaps = wish.love.flatMap((from) => cousinsOf(from)
    .filter((note) => !wish.avoid.includes(note) && !wish.love.includes(note))
    .map((to) => ({ from, to, love: wish.love.map((note) => (note === from ? to : note)) })));
  for (const { from, to, love } of swaps) options.push({ rule: { kind: "swap", from, to }, wish: { ...wish, love } });
  const single = helpful(candidates, options);
  if (single.length > 0) return single;

  return helpful(candidates, [
    { rule: { kind: "love" }, wish: { ...wish, love: [] } },
    { rule: { kind: "all rules" }, wish: { ...NO_WISH, love: wish.love } },
    ...swaps.map(({ from, to, love }) => ({ rule: { kind: "swap", from, to, alone: true } as const, wish: { ...NO_WISH, love } })),
  ]);
}

const SUGGESTIONS = 4;
function helpful(candidates: readonly Candidate[], options: { rule: Rule; wish: Wish }[]): Relaxed[] {
  return options
    .filter((option) => !isEmptyWish(option.wish))
    .map((option) => ({ ...option, count: recommend(candidates, option.wish).length }))
    .filter((option) => option.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, SUGGESTIONS);
}

const SIGNATURE = 5;

/** The notes that set one scent apart: its rarest ones. */
export function signatureNotes(notes: NotePyramid, everything: readonly NotePyramid[]): Note[] {
  const weight = noteWeights(everything);
  return allNotes(notes).sort((a, b) => weight(b) - weight(a)).slice(0, SIGNATURE);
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
