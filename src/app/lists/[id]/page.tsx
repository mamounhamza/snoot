import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ScentTile } from "@/components/fragrance/ScentTile";
import { ListEditor } from "@/components/lists/ListEditor";
import { getDb } from "@/db/client";
import { fieldRow } from "@/domain/palette";
import { listFragrances } from "@/server/fragrances";
import { readOwnProfile } from "@/server/profiles";
import { toScent } from "@/server/scent";
import { LIST_TITLE_MAX, readList } from "@/server/scentLists";
import { currentUser } from "@/server/session";

const load = cache(async (id: string) => (await readList(getDb(), id, (await currentUser())?.id ?? null)) ?? notFound());

export async function generateMetadata({ params }: PageProps<"/lists/[id]">): Promise<Metadata> {
  const list = await load((await params).id);
  // Shared by link, not offered to search engines.
  return { title: list.title, robots: { index: false } };
}

export default async function ListPage({ params }: PageProps<"/lists/[id]">) {
  const list = await load((await params).id);
  const all = await listFragrances(getDb(), null);
  const user = list.mine ? await currentUser() : null;
  const page = user && (await readOwnProfile(getDb(), user.id));
  const bySlug = new Map(all.map((scent) => [scent.slug, scent]));
  const scents = list.scents.flatMap(({ slug }) => bySlug.get(slug) ?? []);
  const fields = fieldRow(scents.map(({ slug }) => slug));
  const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";
  return (
    <div className="pb-20">
      <header className={`${inside} pb-8 pt-6 md:pt-10`}>
        {list.mine ? <Link href="/lists" className="link">Your lists</Link> : <Link href={`/u/${list.handle}`} className="link">{list.owner}’s page</Link>}
        <h1 className="mt-2 text-6xl md:text-8xl">{list.title}</h1>
        <p className="mt-3 text-lg">{list.mine ? "" : `By ${list.owner}. `}{scents.length === 1 ? "1 scent" : `${scents.length} scents`}{list.mine && (list.seenByOthers ? ", on your public page" : ", only you can see it")}</p>
      </header>
      {scents.length > 0 ? (
        <ul className="grid grid-cols-2 md:grid-cols-4">
          {scents.map((scent, index) => <li key={scent.slug}><ScentTile scent={{ ...toScent(scent), priceUsd: scent.priceUsd, sizeMl: scent.sizeMl }} field={fields[index]} /></li>)}
        </ul>
      ) : <p className={`${inside} text-lg text-soft`}>{list.mine ? "Nothing on it yet. Add the first one below." : "Nothing on it yet."}</p>}
      {list.mine && (
        <div className={`${inside} pt-14`}>
          <ListEditor id={list.id} title={list.title} isPublic={list.isPublic} pageOn={page?.isPublic ?? false} onList={scents.map(({ slug }) => slug)} scents={all.map(toScent)} max={LIST_TITLE_MAX} />
        </div>
      )}
    </div>
  );
}
