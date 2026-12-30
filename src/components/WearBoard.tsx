"use client";

import Link from "next/link";
import { useState } from "react";
import type { CollectionEntry } from "@/domain/collection";
import { capitalize, OCCASIONS, SEASONS, type Occasion, type Season } from "@/domain/labels";
import { dayName, FIRST_LOG_YEAR, monthGrid, mostWorn, suggestWear, yearGrid, type WearLog } from "@/domain/wear";
import { fieldOf } from "@/domain/palette";
import { Bottle } from "./Bottle";
import { fitName, touchingFields } from "./fit";
import { ScentName } from "./ScentName";
import { useToday } from "./useToday";
import { WearToday } from "./WearToday";
import { DayPanel } from "./wear/DayPanel";
import { TurnList } from "./wear/TurnList";
import { YearQuilt } from "./wear/YearQuilt";
import { groupBy } from "@/domain/groupBy";

export function WearBoard({ entries, wears }: { entries: CollectionEntry[]; wears: WearLog[] }) {
  const today = useToday();
  if (!today) return <p role="status" className="waiting py-24 text-center text-soft">Looking at your shelf</p>;
  // Something can be removed from the collection after it was worn. Its days come back if it does.
  const known = new Map(entries.map((entry) => [entry.fragranceId, entry]));
  const shownWears = wears.filter((wear) => known.has(wear.fragranceId));
  return (
    <div className="grid gap-16 md:gap-24">
      <Suggestion entries={entries} wears={shownWears} today={today} />
      <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-14">
        <Calendar known={known} wears={shownWears} today={today} />
        <div className="grid gap-16">
          <MostWorn known={known} wears={shownWears} />
          <YearLink known={known} wears={shownWears} today={today} />
        </div>
      </div>
      <TurnList entries={entries} wears={shownWears} today={today} />
    </div>
  );
}

/** The last thing logged for a day, if any. */
const wornOn = (wears: WearLog[], day: string) => wears.findLast((wear) => wear.wornOn === day)?.fragranceId ?? null;

function Suggestion({ entries, wears, today }: { entries: CollectionEntry[]; wears: WearLog[]; today: string }) {
  const [season, setSeason] = useState<Season | null>(null);
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [turn, setTurn] = useState(0);
  // What was just logged stays on screen, so one tap doesn't swap the card under your finger.
  const [logged, setLogged] = useState(wornOn(wears, today));
  const worn = wornOn(wears, today);
  if (worn !== logged) { setLogged(worn); setTurn(0); }
  const filtered = season !== null || occasion !== null;
  const suggested = suggestWear(entries, wears, { season, occasion, today });
  const picks = worn && !filtered
    ? [{ fragranceId: worn, reason: "Logged for today." }, ...suggested.filter((option) => option.fragranceId !== worn)]
    : suggested;
  const pick = picks[turn % Math.max(1, picks.length)];
  const entry = pick && entries.find((candidate) => candidate.fragranceId === pick.fragranceId)!;

  return (
    <section aria-label="Suggestion">
      <div aria-live="polite" className="bleed overflow-clip" style={{ background: entry ? fieldOf(entry.slug) : "var(--color-mist)" }}>
        {entry ? (
          <div key={entry.slug} className="slide-in relative mx-auto flex min-h-[29rem] max-w-6xl flex-col px-4 pt-5 md:min-h-[30rem] md:px-8 md:pt-10">
            <div className="@container relative z-10 md:w-3/5">
              <h2 className="leading-[0.9]!" style={{ fontSize: fitName(entry.name, "8rem", 2) }}>{entry.name}</h2>
              <p className="mt-2 text-lg md:mt-4 md:text-2xl">{entry.brand}</p>
            </div>
            <p className="relative z-10 mt-auto w-[48%] text-balance pb-4 pt-6 leading-snug md:w-1/3 md:text-xl">{pick.reason}</p>
            {/* The buttons turn green once it is worn, which needs white behind it. */}
            <div className="relative z-10 flex flex-col items-start gap-2 pb-5 sm:flex-row [&_.btn]:bg-paper [&_.btn]:px-5 md:pb-10">
              <WearToday slug={entry.slug} days={wears.filter((wear) => wear.fragranceId === entry.fragranceId).map((wear) => wear.wornOn)} />
              {picks.length > 1 && <button type="button" className="btn btn-line" onClick={() => setTurn(turn + 1)}>Show another</button>}
            </div>
            <span className="absolute -right-6 bottom-0 md:right-8"><Bottle eager slug={entry.slug} height={460} className="h-[19rem] w-auto md:h-[27rem]" /></span>
          </div>
        ) : (
          <p className="mx-auto max-w-3xl px-4 py-16 text-xl md:px-8">
            {season || occasion
              ? "Nothing you own is tagged for that. Add seasons and occasions on a fragrance’s own page."
              : "Label something as a bottle, decant or sample to get a suggestion."}
          </p>
        )}
      </div>
      <div className="mt-5 grid gap-2 md:flex md:flex-wrap md:gap-x-8">
        <Choices label="Season" options={SEASONS} value={season} onChange={(value) => { setSeason(value); setTurn(0); }} />
        <Choices label="Occasion" options={OCCASIONS} value={occasion} onChange={(value) => { setOccasion(value); setTurn(0); }} />
      </div>
    </section>
  );
}

function Choices<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T | null; onChange: (value: T | null) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button key={option} type="button" className="tag" aria-pressed={value === option} onClick={() => onChange(value === option ? null : option)}>{capitalize(option)}</button>
      ))}
    </div>
  );
}

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function Calendar({ known, wears, today }: { known: Map<string, CollectionEntry>; wears: WearLog[]; today: string }) {
  const [thisYear, thisMonth] = today.split("-").map(Number);
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const selected = picked ?? today;
  const first = new Date(Date.UTC(thisYear, thisMonth - 1 + offset, 1));
  const title = first.toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" });
  const byDay = groupBy(wears, (wear) => wear.wornOn);

  return (
    <section aria-labelledby="calendar">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="calendar" className="text-3xl min-[360px]:text-4xl md:text-5xl" aria-live="polite">{title}</h2>
        <div className="flex gap-2">
          <button type="button" className="tag disabled:opacity-40" aria-label="Previous month" disabled={first.getUTCFullYear() === FIRST_LOG_YEAR && first.getUTCMonth() === 0} onClick={() => setOffset(offset - 1)}>←</button>
          <button type="button" className="tag disabled:opacity-40" aria-label="Next month" disabled={offset === 0} onClick={() => setOffset(offset + 1)}>→</button>
        </div>
      </div>
      <table className="-mx-1 w-[calc(100%+8px)] table-fixed border-separate border-spacing-1 md:border-spacing-2">
        <thead><tr>{WEEKDAYS.map((day) => <th key={day} scope="col" className="pb-1 text-sm font-normal text-soft"><abbr title={day} className="no-underline">{day.slice(0, 2)}</abbr></th>)}</tr></thead>
        <tbody>
          {monthGrid(first.getUTCFullYear(), first.getUTCMonth() + 1).map((week, index) => (
            <tr key={index}>
              {week.map((day, column) => {
                const worn = day ? (byDay.get(day) ?? []).map((wear) => known.get(wear.fragranceId)!) : [];
                return (
                  <td key={day ?? column} className="p-0">
                    {day && <DayButton day={day} worn={worn} today={today} selected={day === selected} onPick={() => setPicked(day)} />}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <DayPanel key={selected} day={selected} today={today} shelf={[...known.values()]} wears={wears} reveal={picked !== null} />
    </section>
  );
}

/** A day takes the color of what was worn, or a stripe of each. Pressing it opens that day below the calendar. */
function DayButton({ day, worn, today, selected, onPick }: { day: string; worn: CollectionEntry[]; today: string; selected: boolean; onPick: () => void }) {
  const fields = touchingFields(worn.map((entry) => entry.slug));
  const isFuture = day > today;
  return (
    <button type="button" disabled={isFuture} aria-pressed={selected} onClick={onPick}
      aria-label={`${dayName(day, today)}${day === today ? ", today" : ""}: ${worn.length ? worn.map((entry) => entry.name).join(" and ") : "nothing logged"}`}
      className={`relative flex h-16 w-full overflow-clip rounded-[14px] focus-visible:rounded-[14px] disabled:cursor-default md:h-24 ${worn.length || isFuture ? "" : "bg-mist hover:bg-line"} ${selected ? "ring-[2.5px] ring-ink" : ""}`}>
      {worn.map((entry, index) => (
        <span key={entry.fragranceId} className="flex h-full min-w-0 flex-1 items-end justify-center overflow-clip" style={{ background: fields[index] }}>
          <Bottle slug={entry.slug} height={72} className="h-11 w-auto md:h-18" />
        </span>
      ))}
      <span className={`absolute left-1 top-1 rounded-full px-1.5 text-[13px] md:text-base ${day === today ? "bg-ink font-semibold text-paper" : worn.length ? "font-semibold" : "text-soft"}`}>{Number(day.slice(8))}</span>
    </button>
  );
}

function YearLink({ known, wears, today }: { known: Map<string, CollectionEntry>; wears: WearLog[]; today: string }) {
  const [thisYear, month] = today.split("-").map(Number);
  // In January, the year people want to look back on is the one that just ended.
  const lastYear = String(thisYear - 1);
  const year = month === 1 && wears.some((wear) => wear.wornOn.startsWith(lastYear)) ? thisYear - 1 : thisYear;
  if (wears.length === 0) return null;
  return (
    <Link href={`/wear/year/${year}`} className="group block">
      <YearQuilt grid={yearGrid(year, wears, new Map([...known].map(([id, entry]) => [id, entry.slug])))} className="h-40" />
      <span className="mt-3 block font-display text-3xl leading-none underline-offset-4 group-hover:underline md:text-4xl">Your {year} in scent</span>
    </Link>
  );
}

function MostWorn({ known, wears }: { known: Map<string, CollectionEntry>; wears: WearLog[] }) {
  if (wears.length === 0) return null;
  const counts = mostWorn(wears).slice(0, 10);
  return (
    <section aria-labelledby="most-worn">
      <h2 id="most-worn" className="mb-5 text-4xl md:text-5xl">Most worn</h2>
      <ol className="grid gap-1.5">
        {counts.map(({ fragranceId, count }) => {
          const entry = known.get(fragranceId)!;
          return (
            <li key={fragranceId}>
              {/* The color is a bar: twice as long means worn twice as often. */}
              <Link href={`/collection/${entry.slug}`} className="tile relative flex h-20 items-center gap-4 overflow-clip rounded-[14px] bg-mist pl-3 pr-4 md:h-24 md:pl-5">
                <span className="absolute inset-y-0 left-0" style={{ width: `${(count / counts[0].count) * 100}%`, background: fieldOf(entry.slug) }} />
                <span className="stage relative self-end"><Bottle slug={entry.slug} height={84} className="h-[70px] w-auto md:h-[86px]" /></span>
                <span className="relative min-w-0 flex-1"><ScentName scent={entry} onColor /></span>
                <span className="relative whitespace-nowrap font-semibold">{count} {count === 1 ? "day" : "days"}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
