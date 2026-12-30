import Link from "next/link";
import type { ReactNode } from "react";
import { NOTE_GROUP_NAMES, type NoteGroup } from "@/domain/notes";
import { GROUP_COLORS, groupsOf } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import { Bottle } from "./Bottle";
import { ScentName, type Scent } from "./ScentName";

/** With fewer ranked fragrances than this there is no podium, only a list. */
export const PODIUM_SIZE = 3;

export interface PodiumEntry extends Scent { score: number }

/** One color each. A scent whose own color is taken uses its second one, so the steps never melt together. */
function differentFields(entries: readonly PodiumEntry[]): string[] {
  const used = new Set<NoteGroup>();
  return entries.map(({ slug }) => {
    const group = [...groupsOf(slug), ...NOTE_GROUP_NAMES].find((option) => !used.has(option))!;
    used.add(group);
    return GROUP_COLORS[group].field;
  });
}

/**
 * Number one's color fills the room, and two and three stand in it as lower steps.
 * The page heading goes inside, so the first screen is one poster.
 */
export function Podium({ entries, base, children }: { entries: readonly PodiumEntry[]; base: "/collection" | "/fragrances"; children: ReactNode }) {
  const [first, second, third] = entries;
  const [firstField, secondField, thirdField] = differentFields([first, second, third]);
  return (
    <div style={{ background: firstField }}>
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 md:px-8 md:pt-10">{children}</div>
      <ol className="grid grid-cols-[6fr_5fr] items-end lg:grid-cols-[minmax(0,1fr)_22vw_17vw]">
        <li className="col-span-2 min-w-0 wrap-anywhere lg:col-span-1">
          <Link href={`${base}/${first.slug}`} prefetch={false}
            className="tile flex flex-col px-4 pt-6 focus-visible:-outline-offset-4 md:px-8 lg:flex-row lg:items-end lg:justify-between lg:gap-4 lg:pl-[max(2rem,calc(50vw-34rem))] lg:pr-4">
            <span className="block min-w-0 lg:pb-10">
              <Score score={first.score} rank={1} size="text-[clamp(7.5rem,38vw,10rem)] lg:text-[clamp(5.5rem,9.5vw,10rem)]" />
              <span className="mt-3 block"><ScentName scent={first} size="font-display text-4xl lg:text-5xl" onColor /></span>
            </span>
            <span className="stage rise -mt-6 block self-end lg:mt-0 lg:flex-none">
              <Bottle eager slug={first.slug} height={460} className="h-[330px] w-auto lg:h-[clamp(260px,31vw,460px)]" />
            </span>
          </Link>
        </li>
        <Step entry={second} rank={2} base={base} field={secondField} height="min-h-[330px] lg:min-h-[430px]" score="text-7xl lg:text-[clamp(4.5rem,8vw,7rem)]" name="text-2xl lg:text-3xl" bottle="h-44 lg:h-64" />
        <Step entry={third} rank={3} base={base} field={thirdField} height="min-h-[270px] lg:min-h-[320px]" score="text-5xl lg:text-[clamp(3.25rem,5.5vw,5rem)]" name="text-xl lg:text-2xl" bottle="h-32 lg:h-44" />
      </ol>
    </div>
  );
}

function Step({ entry, rank, base, field, height, score, name, bottle }: {
  entry: PodiumEntry; rank: number; base: string; field: string; height: string; score: string; name: string; bottle: string;
}) {
  return (
    <li className="min-w-0 wrap-anywhere" style={{ background: field }}>
      <Link href={`${base}/${entry.slug}`} prefetch={false} className={`tile flex flex-col px-4 pt-4 focus-visible:-outline-offset-4 lg:px-5 ${height}`}>
        <Score score={entry.score} rank={rank} size={score} />
        <span className="mt-2 block"><ScentName scent={entry} size={`font-display ${name}`} onColor /></span>
        <span className="stage mt-auto block self-end pt-3"><Bottle slug={entry.slug} height={256} className={`w-auto ${bottle}`} /></span>
      </Link>
    </li>
  );
}

function Score({ score, rank, size }: { score: number; rank: number; size: string }) {
  return (
    <>
      <span className="block font-semibold">Number {rank}</span>
      <span className={`block whitespace-nowrap font-display leading-[0.9] ${size}`}><span className="sr-only">Score </span>{formatScore(score)}</span>
    </>
  );
}
