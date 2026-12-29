import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { YearView } from "@/components/wear/YearView";
import { getDb } from "@/db/client";
import { parseYear } from "@/domain/wear";
import { requireUser } from "@/server/session";
import { listWears, readYear } from "@/server/wears";

export const metadata: Metadata = { title: "Your year in scent" };

export default async function YearPage({ params }: PageProps<"/wear/year/[year]">) {
  const today = new Date().toISOString().slice(0, 10);
  const year = parseYear((await params).year, today);
  if (year === null) notFound();
  const user = await requireUser();
  const [data, wears] = await Promise.all([readYear(getDb(), user.id, year), listWears(getDb(), user.id)]);
  const loggedYears = [...new Set(wears.map((wear) => Number(wear.wornOn.slice(0, 4))))];
  return <YearView data={data} otherYears={loggedYears.filter((other) => other !== year)} />;
}
