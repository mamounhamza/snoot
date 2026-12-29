"use client";

import Link from "next/link";
import { useState } from "react";
import type { CollectionEntry } from "@/domain/collection";
import { capitalize, OCCASIONS, SEASONS, type Occasion, type Season } from "@/domain/labels";
import { monthGrid, mostWorn, suggestWear, type WearLog } from "@/domain/wear";
import { Bottle } from "./Bottle";
import { ScentName } from "./ScentName";
import { useToday } from "./useToday";
import { WearToday } from "./WearToday";

export function WearBoard({ entries, wears }: { entries: CollectionEntry[]; wears: WearLog[] }) {
  const today = useToday();
  if (!today) return <p role="status" className="waiting py-24 text-center text-smoke">Looking at your shelf</p>;
  // Something can be removed from the collection after it was worn. Its days come back if it does.
  const known = new Map(entries.map((entry) => [entry.fragranceId, entry]));
  const shownWears = wears.filter((wear) => known.has(wear.fragranceId));
  return (
    <div className="grid gap-14">
      <Suggestion entries={entries} wears={shownWears} today={today} />
      <Calendar known={known} wears={shownWears} today={today} />
      <MostWorn known={known} wears={shownWears} />
    </div>
  );
}

function Suggestion({ entries, wears, today }: { entries: CollectionEntry[]; wears: WearLog[]; today: string }) {
  const [season, setSeason] = useState<Season | null>(null);
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [turn, setTurn] = useState(0);
  const picks = suggestWear(entries, wears, { season, occasion, today });
  const pick = picks[turn % Math.max(1, picks.length)];
  const entry = pick && entries.find((candidate) => candidate.fragranceId === pick.fragranceId)!;

  return (
    <section aria-label="Suggestion" className="grid gap-6">
      <div className="grid gap-3">
        <Choices label="Season" options={SEASONS} value={season} onChange={(value) => { setSeason(value); setTurn(0); }} />
        <Choices label="Occasion" options={OCCASIONS} value={occasion} onChange={(value) => { setOccasion(value); setTurn(0); }} />
      </div>
      {entry ? (
        <div aria-live="polite">
          <div key={entry.slug} className="slide-in">
            <div className="lit mx-auto w-fit"><Bottle slug={entry.slug} height={210} /></div>
            <div className="plank" aria-hidden="true" />
            <h2 className="mt-6 text-3xl">{entry.name}</h2>
            <p className="mt-1 text-smoke">{entry.brand}. {pick.reason}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <WearToday slug={entry.slug} days={wears.filter((wear) => wear.fragranceId === entry.fragranceId).map((wear) => wear.wornOn)} />
            {picks.length > 1 && <button type="button" className="btn btn-line" onClick={() => setTurn(turn + 1)}>Show another</button>}
          </div>
        </div>
      ) : (
        <p className="border-y border-plank py-6">
          {season || occasion
            ? "Nothing you own is tagged for that. Add seasons and occasions on a fragrance’s own page."
            : "Label something as a bottle, decant or sample to get a suggestion."}
        </p>
      )}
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
  const first = new Date(Date.UTC(thisYear, thisMonth - 1 + offset, 1));
  const title = first.toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" });
  const byDay = Map.groupBy(wears, (wear) => wear.wornOn);

  return (
    <section aria-labelledby="calendar">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="calendar" className="text-2xl" aria-live="polite">{title}</h2>
        <div className="flex gap-2">
          <button type="button" className="tag" aria-label="Previous month" onClick={() => setOffset(offset - 1)}>←</button>
          <button type="button" className="tag disabled:opacity-40" aria-label="Next month" disabled={offset === 0} onClick={() => setOffset(offset + 1)}>→</button>
        </div>
      </div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr>{WEEKDAYS.map((day) => <th key={day} scope="col" className="pb-2 text-sm font-normal text-smoke"><abbr title={day} className="no-underline">{day.slice(0, 2)}</abbr></th>)}</tr></thead>
        <tbody>
          {monthGrid(first.getUTCFullYear(), first.getUTCMonth() + 1).map((week, index) => (
            <tr key={index}>
              {week.map((day, column) => {
                const worn = day ? (byDay.get(day) ?? []).map((wear) => known.get(wear.fragranceId)!) : [];
                return (
                  <td key={day ?? column} className={`h-18 border border-plank p-1 align-top ${day === today ? "bg-plank" : ""}`}>
                    {day && <span className={`block text-[13px] ${day === today ? "font-semibold text-lamp" : "text-smoke"}`}>{Number(day.slice(8))}</span>}
                    {worn.length > 0 && (
                      <Link href={`/collection/${worn[0].slug}`} className="flex items-end justify-center" aria-label={`Wore ${worn.map((entry) => entry.name).join(" and ")}`}>
                        <Bottle slug={worn[0].slug} height={42} />
                        {worn.length > 1 && <span className="text-[13px]">+{worn.length - 1}</span>}
                      </Link>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function MostWorn({ known, wears }: { known: Map<string, CollectionEntry>; wears: WearLog[] }) {
  if (wears.length === 0) return null;
  return (
    <section aria-labelledby="most-worn">
      <h2 id="most-worn" className="mb-3 text-2xl">Most worn</h2>
      <ol className="divide-y divide-plank border-y border-plank">
        {mostWorn(wears).slice(0, 10).map(({ fragranceId, count }) => {
          const entry = known.get(fragranceId)!;
          return (
            <li key={fragranceId}>
              <Link href={`/collection/${entry.slug}`} className="flex min-h-20 items-center gap-4 hover:bg-alcove">
                <Bottle slug={entry.slug} height={60} />
                <span className="flex-1"><ScentName scent={entry} /></span>
                <span className="pr-2 text-smoke">{count} {count === 1 ? "day" : "days"}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
