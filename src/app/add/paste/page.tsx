import type { Metadata } from "next";
import { PasteList } from "@/components/PasteList";
import { getDb } from "@/db/client";
import { listCollection } from "@/server/collection";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Paste your list" };

export default async function PastePage() {
  const user = await requireUser();
  const [all, mine] = await Promise.all([listFragrances(getDb(), user.id), listCollection(getDb(), user.id)]);
  return <PasteList scents={all.map(toScent)} have={mine.map((entry) => entry.slug)} />;
}
