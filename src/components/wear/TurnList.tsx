import Link from "next/link";
import type { CollectionEntry } from "@/domain/collection";
import { overdueTurns, type WearLog } from "@/domain/wear";
import { Bottle } from "../Bottle";
import { touchingFields } from "../fit";
import { WearToday } from "../WearToday";

/** What has waited longest. It says "logged" throughout, because the app can't know about a wear nobody logged. */
export function TurnList({ entries, wears, today }: { entries: CollectionEntry[]; wears: WearLog[]; today: string }) {
  const turns = overdueTurns(entries, wears, today);
  if (turns.length === 0) return null;
  const known = new Map(entries.map((entry) => [entry.fragranceId, entry]));
  const fields = touchingFields(turns.map((turn) => known.get(turn.fragranceId)!.slug));
  return (
    <section aria-labelledby="turns">
      <h2 id="turns" className="mb-5 text-4xl md:mb-8 md:text-6xl">Give these a turn</h2>
      <ul className="bleed lg:flex">
        {turns.map(({ fragranceId, daysAgo }, index) => {
          const entry = known.get(fragranceId)!;
          return (
            <li key={fragranceId} className="tile relative flex min-h-48 overflow-clip lg:min-h-[32rem] lg:min-w-0 lg:flex-1" style={{ background: fields[index] }}>
              <div className="relative z-10 flex w-[68%] flex-col items-start px-4 py-5 md:px-8 lg:w-full lg:px-6 lg:py-7">
                <Link href={`/collection/${entry.slug}`} className="block min-h-11 font-display text-3xl leading-none [overflow-wrap:anywhere] hover:underline lg:text-4xl">{entry.name}</Link>
                <p className="mb-4 mt-1">{daysAgo === null ? "No wears logged" : `Last logged ${daysAgo} days ago`}</p>
                <div className="mt-auto lg:mt-0 [&_.btn]:bg-paper [&_.btn]:px-5">
                  <WearToday slug={entry.slug} days={wears.filter((wear) => wear.fragranceId === fragranceId).map((wear) => wear.wornOn)} />
                </div>
              </div>
              <span className="stage absolute -right-2 bottom-0 md:right-8 lg:inset-x-0 lg:flex lg:justify-center"><Bottle slug={entry.slug} height={280} className="h-40 w-auto lg:h-[17rem]" /></span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
