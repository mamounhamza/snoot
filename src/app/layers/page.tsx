import type { Metadata } from "next";
import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import { sprayOrder } from "@/components/LayersWell";
import { EmptyShelf, Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { fieldPair } from "@/domain/palette";
import { bestLayersOnShelf } from "@/server/layers";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Layer your shelf" };

export default async function LayersPage() {
  const user = await requireUser();
  const { pairs, owned } = await bestLayersOnShelf(getDb(), user.id);

  if (pairs.length === 0) {
    return (
      <Page title="Layer your shelf">
        <EmptyShelf title={owned < 2 ? "It takes two" : "No clear match yet"}>
          <p>{owned < 2 ? "Add at least two bottles you own, and we’ll find what to wear together." : "Your bottles are too alike, too strong together, or we don’t know enough of their notes."}</p>
          <Link href="/add" className="btn btn-main">Add a fragrance</Link>
        </EmptyShelf>
      </Page>
    );
  }

  return (
    <div className="pb-20">
      <header className="mx-auto w-full max-w-6xl px-4 pb-8 pt-6 md:px-8 md:pt-12">
        <h1 className="text-5xl md:text-7xl">Layer your shelf</h1>
        <p className="mt-3 max-w-prose text-lg text-soft">Two of yours, worn together. Worked out from their notes, not by smell, so try one spray of each first.</p>
      </header>
      <ul className="grid gap-1 lg:grid-cols-2">
        {pairs.map(({ scent, partner, why, first }) => {
          // The one to spray first stands on the left.
          const [left, right] = first === "partner" ? [partner, scent] : [scent, partner];
          const fields = fieldPair(left.slug, right.slug);
          return (
            <li key={scent.slug} className="flex flex-col">
              <div aria-hidden="true" className="grid grid-cols-2">
                {[left, right].map(({ slug }, index) => (
                  <span key={slug} className="stage flex h-52 items-end justify-center overflow-hidden md:h-72" style={{ background: fields[index] }}>
                    <Bottle slug={slug} height={260} className="h-44 w-auto md:h-64" />
                  </span>
                ))}
              </div>
              <div className="flex-1 bg-mist px-4 py-6 md:px-8">
                <h2 className="text-3xl leading-none wrap-anywhere md:text-4xl">
                  <Link href={`/collection/${left.slug}`} prefetch={false} className="hover:underline">{left.name}</Link> and <Link href={`/collection/${right.slug}`} prefetch={false} className="hover:underline">{right.name}</Link>
                </h2>
                <p className="mt-1 text-soft">{left.brand === right.brand ? left.brand : `${left.brand} and ${right.brand}`}</p>
                <p className="mt-3 max-w-prose text-lg">{why} {sprayOrder(first, scent.name, partner.name)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
