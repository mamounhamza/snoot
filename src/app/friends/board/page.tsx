import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/db/client";
import { placeOnBoard, type BoardSort } from "@/domain/match";
import { readBoard } from "@/server/friends";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Friends board" };

const SORTS: Record<BoardSort, { tab: string; unit: [string, string] }> = {
  thisMonth: { tab: "This month", unit: ["ranked", "ranked"] },
  ranked: { tab: "All time", unit: ["ranked", "ranked"] },
  houses: { tab: "Most houses", unit: ["house", "houses"] },
};

export default async function BoardPage({ searchParams }: PageProps<"/friends/board">) {
  const user = await requireUser();
  const { by } = await searchParams;
  const sort: BoardSort = by === "ranked" || by === "houses" ? by : "thisMonth";
  const rows = placeOnBoard(await readBoard(getDb(), user.id), sort);
  const top = Math.max(1, ...rows.map((row) => row[sort]));
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
      <h1 className="text-6xl md:text-8xl">Who’s sniffing most</h1>
      <p className="mt-3 text-lg text-soft">You and the people you follow.</p>
      <nav aria-label="Count" className="my-6 flex flex-wrap gap-2">
        {(Object.keys(SORTS) as BoardSort[]).map((option) => (
          <Link key={option} href={option === "thisMonth" ? "/friends/board" : `/friends/board?by=${option}`} aria-current={option === sort ? "page" : undefined} className="tag">{SORTS[option].tab}</Link>
        ))}
      </nav>
      <ol className="grid gap-3">
        {rows.map((row) => (
          <li key={row.person.id} className="relative flex min-h-20 items-center gap-4 overflow-hidden rounded-[14px] bg-mist px-4 py-3 md:min-h-24 md:px-6">
            {/* The bar behind each name is their share of the leader's count. */}
            <span aria-hidden="true" className="absolute inset-y-0 left-0" style={{ width: `${(row[sort] / top) * 100}%`, background: row.you ? "#ffd84a" : "#ffb0d2" }} />
            <span className="relative w-8 font-display text-3xl md:text-4xl"><span className="sr-only">Place </span>{row.place}</span>
            <span className="relative min-w-0 flex-1 text-lg font-semibold wrap-anywhere">
              {row.you ? "You" : <Link href={`/u/${row.person.handle}`} className="inline-block py-2 underline decoration-[1.5px] underline-offset-4">{row.person.name}</Link>}
            </span>
            <span className="relative text-right"><span className="font-display text-4xl leading-none md:text-5xl">{row[sort]}</span> <span className="text-sm">{SORTS[sort].unit[row[sort] === 1 ? 0 : 1]}</span></span>
          </li>
        ))}
      </ol>
      {rows.length === 1 && <p className="mt-6 text-lg">Winning is easy alone. <Link href="/friends/people" className="link">Add a friend</Link></p>}
    </div>
  );
}
