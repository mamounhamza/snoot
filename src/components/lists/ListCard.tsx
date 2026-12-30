import Link from "next/link";
import { fieldRow } from "@/domain/palette";
import type { ListSummary } from "@/server/scentLists";
import { Bottle } from "../Bottle";

const SHOWN = 4;

/** A list as a row of bottles, each on its own color, with the name under it. */
export function ListCard({ list }: { list: ListSummary }) {
  const shown = list.scents.slice(0, SHOWN);
  const fields = fieldRow(shown.map(({ slug }) => slug));
  return (
    <Link href={`/lists/${list.id}`} className="tile block">
      <span aria-hidden="true" className="flex h-44 overflow-hidden rounded-[28px] bg-mist md:h-52">
        {shown.map(({ slug }, index) => (
          <span key={slug} className="flex flex-1 items-end justify-center overflow-hidden" style={{ background: fields[index] }}><Bottle slug={slug} height={170} className="h-32 w-auto max-w-none md:h-40" /></span>
        ))}
      </span>
      <span className="mt-3 block font-display text-3xl leading-none wrap-anywhere">{list.title}</span>
      <span className="mt-1 block text-soft">{list.scents.length === 1 ? "1 scent" : `${list.scents.length} scents`}</span>
    </Link>
  );
}
