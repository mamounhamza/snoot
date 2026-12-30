import type { Metadata } from "next";
import Link from "next/link";
import { AddList } from "@/components/AddList";
import { Page } from "@/components/Page";
import { STARTERS } from "@/config/app";
import { getDb } from "@/db/client";
import { bestKnownFirst } from "@/server/catalogOrder";
import { listCollection } from "@/server/collection";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Add a fragrance" };

export default async function AddPage() {
  const user = await requireUser();
  const [all, mine] = await Promise.all([listFragrances(getDb(), user.id), listCollection(getDb(), user.id)]);
  const owned = new Map(mine.map((entry) => [entry.slug, entry]));
  const scents = bestKnownFirst(all).map((fragrance) => {
    const entry = owned.get(fragrance.slug);
    return { ...toScent(fragrance), label: entry?.label ?? null, score: entry?.score ?? null };
  });
  // You came to add something new, so what you already have goes to the end. Bottles many people
  // own come first, so a new shelf can start without typing. The sort keeps the rest in order.
  const place = (scent: (typeof scents)[number]) => (scent.label !== null ? 2 : STARTERS.includes(scent.slug) ? 0 : 1);
  scents.sort((a, b) => place(a) - place(b));
  return <Page title="Add a fragrance" action={<Link href="/add/paste" className="link">Paste a list</Link>}><AddList scents={scents} /></Page>;
}
