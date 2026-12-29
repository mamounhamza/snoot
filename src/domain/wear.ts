import type { CollectionEntry } from "./collection";
import { isOwned, type Occasion, type Season } from "./labels";

export interface WearLog { fragranceId: string; wornOn: string }

const DAY_MS = 86_400_000;

/** Days are plain "2026-05-01" strings, so a time zone can never move a wear to another day. */
export function daysBetween(earlier: string, later: string): number {
  return Math.round((Date.parse(`${later}T00:00:00Z`) - Date.parse(`${earlier}T00:00:00Z`)) / DAY_MS);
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
