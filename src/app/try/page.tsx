import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { GuestTry } from "@/components/GuestTry";
import { getDb } from "@/db/client";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { currentUser } from "@/server/session";

export const metadata: Metadata = { title: "Rank three fragrances" };

export default async function TryPage() {
  if (await currentUser()) redirect("/add");
  const scents = (await listFragrances(getDb(), null)).map(toScent);
  return <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6"><GuestTry scents={scents} /></div>;
}
