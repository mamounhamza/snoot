import type { CollectionEntry } from "./collection";
import { isOwned, type Occasion, type Season } from "./labels";
import type { Note } from "./notes";
import { groupBy } from "./groupBy";

export interface WearLog { fragranceId: string; wornOn: string }

const DAY_MS = 86_400_000;

/** Days are plain "2026-05-01" strings, so a time zone can never move a wear to another day. */
export function daysBetween(earlier: string, later: string): number {
  return Math.round((Date.parse(`${later}T00:00:00Z`) - Date.parse(`${earlier}T00:00:00Z`)) / DAY_MS);
}

export const FIRST_LOG_YEAR = 2000;

/**
 * Any day that has happened can be logged. The server only knows its own date, and
 * somewhere on Earth it can already be tomorrow, so one day ahead still counts as today.
 */
export function canLogDay(day: string, serverToday: string): boolean {
  return day >= `${FIRST_LOG_YEAR}-01-01` && daysBetween(serverToday, day) <= 1;
}

/** "Thursday 18 December". The year is only added when it isn't the current one. */
export function dayName(day: string, today: string): string {
  const year = day.slice(0, 4) === today.slice(0, 4) ? undefined : "numeric";
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year, timeZone: "UTC" }).replace(",", "");
}

export function mostWorn(wears: readonly WearLog[]): { fragranceId: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const wear of wears) counts.set(wear.fragranceId, (counts.get(wear.fragranceId) ?? 0) + 1);
  return [...counts]
    .map(([fragranceId, count]) => ({ fragranceId, count }))
    .sort((a, b) => b.count - a.count || a.fragranceId.localeCompare(b.fragranceId));
}

/** Weeks of a month, Monday first, with null for the blank days around it. */
export function monthGrid(year: number, month: number): (string | null)[][] {
  const blanks = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const days: (string | null)[] = [
    ...Array<null>(blanks).fill(null),
    ...Array.from({ length }, (_, i) => `${year}-${String(month).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`),
  ];
  while (days.length % 7 !== 0) days.push(null);
  return Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
}

export interface Suggestion { fragranceId: string; reason: string }

/** Unranked bottles compete as if they were average, so they still get a turn. */
const UNRANKED_SCORE = 5.5;
const REST_DAYS = 14;
const FULL_PENALTY = 4;

/**
 * Pick from what the person owns. Season and occasion are strict filters. Then the
 * score decides, minus up to 4 points for something worn in the last two weeks.
 */
export function suggestWear(
  entries: readonly CollectionEntry[],
  wears: readonly WearLog[],
  wish: { season: Season | null; occasion: Occasion | null; today: string },
): Suggestion[] {
  return entries
    .filter((entry) => isOwned(entry.label) && entry.reaction !== "disliked")
    .filter((entry) => !wish.season || entry.seasons.includes(wish.season))
    .filter((entry) => !wish.occasion || entry.occasions.includes(wish.occasion))
    .map((entry) => {
      const lastWorn = wears.filter((wear) => wear.fragranceId === entry.fragranceId).map((wear) => wear.wornOn).sort().at(-1);
      const daysAgo = lastWorn ? Math.max(0, daysBetween(lastWorn, wish.today)) : null;
      const penalty = daysAgo === null ? 0 : FULL_PENALTY * Math.max(0, 1 - daysAgo / REST_DAYS);
      return { entry, daysAgo, points: (entry.score ?? UNRANKED_SCORE) - penalty };
    })
    .sort((a, b) => b.points - a.points || a.entry.name.localeCompare(b.entry.name))
    .map(({ entry, daysAgo }) => ({ fragranceId: entry.fragranceId, reason: explain(entry, daysAgo, wish) }));
}

function explain(entry: CollectionEntry, daysAgo: number | null, wish: { season: Season | null; occasion: Occasion | null }): string {
  const parts = [entry.rank ? `Number ${entry.rank} on your list` : "Not ranked yet"];
  const tags = [wish.season, wish.occasion].filter(Boolean);
  if (tags.length) parts.push(`tagged for ${tags.join(" and ")}`);
  if (daysAgo === null) parts.push("no wears logged");
  else if (daysAgo === 0) parts.push("already worn today");
  else parts.push(`last worn ${daysAgo} ${daysAgo === 1 ? "day" : "days"} ago`);
  return `${parts.join(", ")}.`;
}

/** With a shorter log than this, "you haven't worn it" mostly means "you just started logging". */
const HISTORY_DAYS = 30;
const TURNS_SHOWN = 5;

/** daysAgo is null when no wear was ever logged. */
export interface Turn { fragranceId: string; daysAgo: number | null }

/** Owned scents with the longest gap since their last logged wear. Never logged comes first, best ranked first among those. */
export function overdueTurns(entries: readonly CollectionEntry[], wears: readonly WearLog[], today: string): Turn[] {
  const lastWorn = new Map<string, string>();
  let firstLog = today;
  for (const { fragranceId, wornOn } of wears) {
    if (wornOn > (lastWorn.get(fragranceId) ?? "")) lastWorn.set(fragranceId, wornOn);
    if (wornOn < firstLog) firstLog = wornOn;
  }
  if (daysBetween(firstLog, today) < HISTORY_DAYS) return [];

  const gap = (fragranceId: string) => (lastWorn.has(fragranceId) ? daysBetween(lastWorn.get(fragranceId)!, today) : Infinity);
  return entries
    .filter((entry) => isOwned(entry.label) && entry.reaction !== "disliked" && gap(entry.fragranceId) >= REST_DAYS)
    // Infinity - Infinity is NaN, which is falsy, so two never-logged scents fall through to the rank.
    .sort((a, b) => gap(b.fragranceId) - gap(a.fragranceId) || (a.rank ?? 9999) - (b.rank ?? 9999) || a.name.localeCompare(b.name))
    .slice(0, TURNS_SHOWN)
    .map(({ fragranceId }) => ({ fragranceId, daysAgo: lastWorn.has(fragranceId) ? gap(fragranceId) : null }));
}

/** Reads the year from a web address. Null for anything that isn't a year someone could have logged. */
export function parseYear(text: string, serverToday: string): number | null {
  if (!/^\d{4}$/.test(text)) return null;
  return canLogDay(`${text}-01-01`, serverToday) ? Number(text) : null;
}

/** Twelve months of days, each with the slugs worn that day. */
export type YearGrid = string[][][];

export function yearGrid(year: number, wears: readonly WearLog[], slugs: ReadonlyMap<string, string>): YearGrid {
  const byDay = groupBy(wears, (wear) => wear.wornOn);
  return Array.from({ length: 12 }, (_, month) =>
    monthGrid(year, month + 1).flat().filter((day) => day !== null)
      .map((day) => (byDay.get(day) ?? []).flatMap((wear) => slugs.get(wear.fragranceId) ?? [])));
}

/** With fewer days than this, a "recap" would be a list of accidents. */
export const RECAP_MINIMUM = 10;

export interface RecapScent { slug: string; name: string; brand: string }
export interface YearRecap {
  mostWorn: RecapScent & { days: number };
  /** Null when nothing worn has published notes. */
  topNote: { note: Note; days: number } | null;
  /** The highest-ranked scent added that year. Null when none was both added and ranked. */
  bestNew: (RecapScent & { score: number }) | null;
}
export interface YearInScent { year: number; daysLogged: number; grid: YearGrid; recap: YearRecap | null }

const toRecapScent = ({ slug, name, brand }: CollectionEntry): RecapScent => ({ slug, name, brand });

/** "notes" are the published smell notes of each fragrance, not what the person wrote about it. */
export function yearInScent(year: number, entries: readonly CollectionEntry[], wears: readonly WearLog[], notes: ReadonlyMap<string, readonly Note[]>): YearInScent {
  const known = new Map(entries.map((entry) => [entry.fragranceId, entry]));
  // Something can be removed from the collection after it was worn. The wear page hides those days too.
  const worn = wears.filter((wear) => wear.wornOn.startsWith(`${year}-`) && known.has(wear.fragranceId));
  const byDay = groupBy(worn, (wear) => wear.wornOn);
  const grid = yearGrid(year, worn, new Map(entries.map((entry) => [entry.fragranceId, entry.slug])));
  if (byDay.size < RECAP_MINIMUM) return { year, daysLogged: byDay.size, grid, recap: null };

  const [top] = mostWorn(worn);
  // Two scents with vanilla on one day still make one vanilla day.
  const noteDays = new Map<Note, number>();
  for (const dayWears of byDay.values()) {
    for (const note of new Set(dayWears.flatMap((wear) => notes.get(wear.fragranceId) ?? []))) noteDays.set(note, (noteDays.get(note) ?? 0) + 1);
  }
  const [topNote] = [...noteDays].sort(([a, daysA], [b, daysB]) => daysB - daysA || a.localeCompare(b));
  const [best] = entries
    .filter((entry) => entry.addedAt.startsWith(`${year}-`) && entry.rank !== null && entry.reaction !== "disliked")
    .sort((a, b) => a.rank! - b.rank!);

  return {
    year, daysLogged: byDay.size, grid,
    recap: {
      mostWorn: { ...toRecapScent(known.get(top.fragranceId)!), days: top.count },
      topNote: topNote ? { note: topNote[0], days: topNote[1] } : null,
      bestNew: best ? { ...toRecapScent(best), score: best.score! } : null,
    },
  };
}
