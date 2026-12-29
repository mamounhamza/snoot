import Link from "next/link";
import { capitalize } from "@/domain/labels";
import { groupOf, NOTE_GROUP_NAMES } from "@/domain/notes";
import { fieldOf, GROUP_COLORS, groupsOf } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import { RECAP_MINIMUM, type YearInScent } from "@/domain/wear";
import { Bottle } from "../Bottle";
import { fitName } from "../fit";
import { YearQuilt } from "./YearQuilt";
import { YearShare } from "./YearShare";

const plural = (days: number) => `${days} ${days === 1 ? "day" : "days"}`;

export function YearView({ data, otherYears }: { data: YearInScent; otherYears: number[] }) {
  const { year, daysLogged, grid, recap } = data;
  return (
    <div className="pb-20">
      <header className="mx-auto w-full max-w-6xl px-4 pt-6 md:px-8 md:pt-12">
        <h1 className="text-[clamp(3.5rem,17vw,9rem)] leading-[0.88]!">Your {year} in scent</h1>
        <p className="mt-5 text-xl md:text-2xl">{daysLogged === 0 ? "No days logged." : `${plural(daysLogged)} logged. A row for each month, colored by what you wore.`}</p>
      </header>
      <div className="mt-8 px-0.5"><YearQuilt grid={grid} label={`A calendar of ${year} with ${plural(daysLogged)} colored in`} className="h-[24rem] md:h-[30rem]" /></div>
      {recap ? <Recap data={data} recap={recap} /> : (
        <div className="mx-auto mt-12 flex max-w-6xl flex-col items-start gap-5 px-4 md:px-8">
          <h2 className="text-4xl md:text-6xl">Log {RECAP_MINIMUM} days for a recap</h2>
          <p className="text-lg">You’re at {daysLogged}. Days you missed count too, if you fill them in.</p>
          <Link href="/wear" className="btn btn-main">Fill in a day</Link>
        </div>
      )}
      {otherYears.length > 0 && (
        <nav aria-label="Other years" className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center gap-2 px-4 md:px-8">
          {otherYears.map((other) => <Link key={other} href={`/wear/year/${other}`} className="tag">{other}</Link>)}
        </nav>
      )}
    </div>
  );
}

function Recap({ data: { year, daysLogged }, recap: { mostWorn, topNote, bestNew } }: { data: YearInScent; recap: NonNullable<YearInScent["recap"]> }) {
  const noteColor = topNote && GROUP_COLORS[groupOf(topNote.note)].field;
  // The panels touch, so this scent shows its second side, or any other color, if a neighbor already has its first.
  const taken = [noteColor, fieldOf(mostWorn.slug)];
  const bestColor = bestNew && [...groupsOf(bestNew.slug), ...NOTE_GROUP_NAMES].map((group) => GROUP_COLORS[group].field).find((color) => !taken.includes(color));
  return (
    <>
      <section aria-labelledby="year-most-worn" className="mt-0.5 overflow-clip" style={{ background: fieldOf(mostWorn.slug) }}>
        <div className="relative mx-auto flex min-h-[36rem] max-w-6xl flex-col px-4 py-8 md:min-h-[40rem] md:px-8 md:py-12">
          <p className="text-xl md:text-2xl">Most worn</p>
          <div className="@container relative z-10 mt-2 md:w-3/5">
            <h2 id="year-most-worn" className="leading-[0.9]!" style={{ fontSize: fitName(mostWorn.name, "9rem", 2) }}>{mostWorn.name}</h2>
          </div>
          <p className="mt-3 text-lg md:text-2xl">{mostWorn.brand}</p>
          <p className="relative z-10 mt-4 max-w-64 text-lg leading-snug md:mt-auto md:w-1/3 md:max-w-none md:text-2xl">On {mostWorn.days} of your {daysLogged} logged days. Nothing got worn more.</p>
          <span className="absolute -right-6 bottom-0 md:right-8"><Bottle slug={mostWorn.slug} height={560} className="h-[23rem] w-auto md:h-[35rem]" /></span>
        </div>
      </section>
      <div className="mt-0.5 grid gap-0.5 lg:flex">
        {topNote && (
          <section aria-labelledby="year-note" className="flex min-h-[26rem] flex-col px-4 py-8 md:p-12 lg:min-h-[36rem] lg:flex-1" style={{ background: noteColor! }}>
            <p className="text-xl md:text-2xl">The note that turned up most</p>
            <div className="@container my-auto"><h2 id="year-note" className="leading-[0.9]!" style={{ fontSize: fitName(topNote.note, "10rem", 1) }}>{capitalize(topNote.note)}</h2></div>
            <p className="max-w-sm text-lg leading-snug md:text-2xl">Listed in what you wore on {topNote.days} of your {daysLogged} logged days.</p>
          </section>
        )}
        {bestNew && (
          <section aria-labelledby="year-new" className="relative flex min-h-[30rem] flex-col overflow-clip px-4 py-8 md:p-12 lg:min-h-[36rem] lg:flex-1" style={{ background: bestColor! }}>
            <p className="text-xl md:text-2xl">Best of what you added</p>
            <div className="@container relative z-10 mt-2 lg:w-4/5"><h2 id="year-new" className="leading-[0.9]!" style={{ fontSize: fitName(bestNew.name, "6rem", 2) }}>{bestNew.name}</h2></div>
            <p className="mt-3 text-lg md:text-xl">{bestNew.brand}</p>
            <p className="mt-auto font-display text-8xl leading-none md:text-9xl"><span className="sr-only">Your score: </span>{formatScore(bestNew.score)}</p>
            <span className="absolute -right-4 bottom-0 md:right-10"><Bottle slug={bestNew.slug} height={400} className="h-[17rem] w-auto lg:h-[22rem]" /></span>
          </section>
        )}
      </div>
      <section aria-labelledby="year-share" className="mx-auto mt-16 max-w-6xl px-4 md:mt-24 md:px-8">
        <h2 id="year-share" className="mb-8 text-4xl md:text-6xl">Show someone</h2>
        <YearShare year={year} />
      </section>
    </>
  );
}
