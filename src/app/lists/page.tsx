import type { Metadata } from "next";
import { ListCard } from "@/components/lists/ListCard";
import { NewList } from "@/components/lists/NewList";
import { Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { listOwnLists, LIST_TITLE_MAX } from "@/server/scentLists";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Your lists" };

export default async function ListsPage() {
  const user = await requireUser();
  const lists = await listOwnLists(getDb(), user.id);
  return (
    <Page wide title="Your lists" intro="Group scents any way you like: by mood, by season, by who you stole them from.">
      <NewList max={LIST_TITLE_MAX} />
      {lists.length > 0 && <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2">{lists.map((list) => <li key={list.id}><ListCard list={list} /></li>)}</ul>}
    </Page>
  );
}
