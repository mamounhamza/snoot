import type { Metadata } from "next";
import { AddList } from "@/components/AddList";
import { Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { listCollection } from "@/server/collection";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Add a fragrance" };

export default async function AddPage() {
  const user = await requireUser();
  const [all, mine] = await Promise.all([listFragrances(getDb(), user.id), listCollection(getDb(), user.id)]);
  const owned = new Map(mine.map((entry) => [entry.slug, entry]));
  const scents = all.map((fragrance) => {
    const entry = owned.get(fragrance.slug);
    return { ...toScent(fragrance), label: entry?.label ?? null, score: entry?.score ?? null };
  });
  return <Page title="Add a fragrance"><AddList scents={scents} /></Page>;
}
