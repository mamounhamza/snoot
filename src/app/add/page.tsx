import type { Metadata } from "next";
import Link from "next/link";
import { AddList } from "@/components/AddList";
import { Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { checkedFirst } from "@/domain/catalog";
import { listCollection } from "@/server/collection";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Add a fragrance" };

export default async function AddPage() {
  const user = await requireUser();
  const [all, mine] = await Promise.all([listFragrances(getDb(), user.id), listCollection(getDb(), user.id)]);
  const owned = new Map(mine.map((entry) => [entry.slug, entry]));
  const scents = checkedFirst(all).map((fragrance) => {
    const entry = owned.get(fragrance.slug);
    return { ...toScent(fragrance), label: entry?.label ?? null, score: entry?.score ?? null };
  });
  // You came to add something new, so what you already have goes to the end. The sort keeps the rest in order.
  scents.sort((a, b) => Number(a.label !== null) - Number(b.label !== null));
  return <Page title="Add a fragrance" action={<Link href="/add/paste" className="link">Paste a list</Link>}><AddList scents={scents} /></Page>;
}
