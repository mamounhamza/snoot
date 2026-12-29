import Link from "next/link";
import { compareLists, type PublicEntry, type SharedEntry } from "@/domain/compareLists";
import { fieldPair } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import { Bottle, Swatch } from "./Bottle";

interface Person { handle: string; name: string; entries: PublicEntry[] }

/** Two people, each with the color of their number one, pulling at the same scents. */
export function Comparison({ first, second }: { first: Person; second: Person }) {
  const { inCommon, favorites, disagreements } = compareLists(first.entries, second.entries);

  const people = [first, second];
  // Someone with nothing ranked still gets a color, picked from their link name.
  const fields = fieldPair(first.entries[0]?.slug ?? first.handle, second.entries[0]?.slug ?? second.handle);
  const sides: Side[] = people.map(({ name }, index) => ({ name, field: fields[index] }));

  // Both names share the largest size at which the longest word still fits its half. A letter is about 0.6em wide.
  const longestWord = Math.max(...people.flatMap(({ name }) => name.split(/\s+/).map((word) => word.length)));
  const nameSize = `clamp(1.25rem, calc((42vw - 1rem) / ${Math.max(longestWord, 4) * 0.6}), 6.5rem)`;

  return (
    <div className="pb-20">
      <header className="relative grid grid-cols-2">
        <h1 className="contents">
          {people.map(({ handle, name, entries }, index) => (
            <span key={handle} className={`flex min-h-[400px] min-w-0 flex-col pt-8 md:min-h-[560px] md:pt-12 ${index === 0 ? "items-start pl-4 pr-3 md:pl-[max(2rem,calc(50vw-34rem))]" : "items-end pl-3 pr-4 text-right md:pr-[max(2rem,calc(50vw-34rem))]"}`} style={{ background: fields[index] }}>
              {index === 1 && <span className="sr-only"> and </span>}
              <span className="block max-w-full" style={{ fontSize: nameSize }}>{name}</span>
              <span aria-hidden="true" className="rise mt-auto block pt-6">
                {entries[0] && <Bottle slug={entries[0].slug} height={360} className="h-[min(210px,50vw)] w-auto md:h-[360px]" />}
              </span>
            </span>
          ))}
        </h1>
        <p className="absolute left-1/2 top-[38%] w-max max-w-[80%] -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-center md:top-[58%] font-semibold text-paper md:px-7 md:py-4 md:text-xl">
          {inCommon === 0 ? "No fragrances in common yet." : `${inCommon} ${inCommon === 1 ? "fragrance" : "fragrances"} in common`}
        </p>
      </header>
      <div className="mx-auto grid w-full max-w-6xl gap-16 px-4 pt-12 md:gap-24 md:px-8 md:pt-20">
        <Rows title="You both love" empty="Nothing you both put in “loved it” yet." rows={favorites} sides={sides} />
        <Rows title="Where you disagree" empty="No scores are two or more points apart." rows={disagreements} sides={sides} />
        <div className="flex flex-wrap gap-x-8">
          {people.map(({ handle, name }) => <Link key={handle} href={`/u/${handle}`} className="link">{name}’s list</Link>)}
        </div>
      </div>
    </div>
  );
}

interface Side { name: string; field: string }

function Rows({ title, empty, rows, sides }: { title: string; empty: string; rows: SharedEntry[]; sides: Side[] }) {
  return (
    <section>
      <h2 className="mb-6 text-4xl md:mb-10 md:text-6xl">{title}</h2>
      {rows.length === 0 ? <p className="text-lg text-soft">{empty}</p> : (
        <ul className="grid gap-8">
          {rows.map((row) => (
            <li key={row.slug} className="grid gap-3 md:grid-cols-[18rem_1fr] md:items-center md:gap-8">
              <Link href={`/fragrances/${row.slug}`} className="flex min-w-0 items-center gap-3">
                <Swatch slug={row.slug} size={64} />
                <span className="min-w-0"><span className="block text-lg font-semibold leading-tight">{row.name}</span><span className="text-sm text-soft">{row.brand}</span></span>
              </Link>
              <Tug scores={[row.mine, row.theirs]} sides={sides} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Each person's share of the bar is their share of the two scores, so a big disagreement looks like one. */
function Tug({ scores, sides }: { scores: [number, number]; sides: Side[] }) {
  return (
    <p className="flex h-28 overflow-hidden rounded-[28px] md:h-36">
      {sides.map(({ name, field }, index) => (
        <span key={index} style={{ background: field, flexGrow: scores[index] }}
          className={`flex min-w-24 basis-0 flex-col justify-end overflow-hidden px-4 pb-3 md:px-6 ${index === 1 ? "items-end text-right" : ""}`}>
          <span className="block font-display leading-[0.9]" style={{ fontSize: `${1.75 + scores[index] * 0.25}rem` }}>{formatScore(scores[index])}</span>
          <span className="block max-w-full truncate text-sm">{name}</span>
        </span>
      ))}
    </p>
  );
}
