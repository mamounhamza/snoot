import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { GuestTry } from "@/components/GuestTry";
import { STARTERS } from "@/config/app";
import { getDb } from "@/db/client";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { currentUser } from "@/server/session";

export const metadata: Metadata = { title: "Rank three fragrances" };

export default async function TryPage() {
  if (await currentUser()) redirect("/add");
  const order = (slug: string) => (STARTERS.includes(slug) ? STARTERS.indexOf(slug) : STARTERS.length);
  const scents = (await listFragrances(getDb(), null)).map(toScent).sort((a, b) => order(a.slug) - order(b.slug));
  return <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6"><GuestTry scents={scents} /></div>;
}
