import type { Metadata } from "next";
import Link from "next/link";
import { FindView, type FindScent } from "@/components/find/FindView";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import type { Label } from "@/domain/labels";
import { allNotes } from "@/domain/notes";
import { favoriteNotes } from "@/domain/recommend";
import { listCollection } from "@/server/collection";
import { listDupes } from "@/server/dupes";
import { listFragrances } from "@/server/fragrances";
import { currentUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Find a scent by its notes",
  description: "Say what you want to smell like, in your own words, and get perfumes that fit, with the reason for each.",
};

export default async function FindPage() {
  const db = getDb();
  const user = await currentUser();
  const [everything, pairs, shelf] = await Promise.all([listFragrances(db, null), listDupes(db), user ? listCollection(db, user.id) : []]);

  // Only dupes with a known price, cheapest first, because the page offers them as "or about $30".
  const dupesOf = new Map<string, string[]>();
  for (const { original, dupe } of [...pairs].filter((pair) => pair.dupe.priceUsd !== null).sort((a, b) => a.dupe.priceUsd! - b.dupe.priceUsd!)) {
    dupesOf.set(original.slug, [...(dupesOf.get(original.slug) ?? []), dupe.slug]);
  }

  // The browser does the matching, so it gets the whole catalog, but only the parts it needs.
  const scents = everything.filter(({ notes }) => allNotes(notes).length > 0)
    .map(({ slug, name, brand, concentration, segment, seasons, notes, priceUsd, sizeMl }): FindScent =>
      ({ slug, name, brand, concentration, segment, seasons, notes, priceUsd, sizeMl, dupes: dupesOf.get(slug) ?? [] }));

  const notesBySlug = new Map(scents.map((scent) => [scent.slug, scent.notes]));
  const ranked = shelf.flatMap(({ slug, score }) => {
    const notes = notesBySlug.get(slug);
    return score !== null && notes ? [{ score, notes }] : [];
  });
  const labels: Record<string, Label> = Object.fromEntries(shelf.map((item) => [item.slug, item.label]));

  return (
    <>
      {!user && (
        <aside aria-label="New here" className="bg-ink text-paper">
          <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-4 py-1 md:px-8">
            <span className="hidden sm:block">Find scents, then rank the ones you own.</span>
            <Link href="/welcome" className="link flex min-h-11 items-center">New here? See how {app.name} works</Link>
          </p>
        </aside>
      )}
      <FindView scents={scents} favorites={favoriteNotes(ranked, scents.map((scent) => scent.notes))} labels={user ? labels : null} />
    </>
  );
}
