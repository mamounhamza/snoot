import type { Metadata } from "next";
import Link from "next/link";
import { EmptyShelf, Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { capitalize } from "@/domain/labels";
import { groupOf } from "@/domain/notes";
import { GROUP_COLORS } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import { tasteNotes, tasteProfile, type TasteNote, type TasteRow } from "@/domain/taste";
import { listCollection } from "@/server/collection";
import { listFragrances } from "@/server/fragrances";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Your taste" };

export default async function TastePage() {
  const user = await requireUser();
  const [entries, catalog] = await Promise.all([listCollection(getDb(), user.id), listFragrances(getDb(), user.id)]);
  const profile = tasteProfile(entries);
  const notesOf = new Map(catalog.map(({ slug, notes }) => [slug, notes]));
  const ranked = entries.flatMap(({ slug, score }) => {
    const notes = notesOf.get(slug);
    return score !== null && notes ? [{ score, notes }] : [];
  });
  const favorites = tasteNotes(ranked, [...notesOf.values()]);
  const left = profile.status === "waiting" ? profile.needed - profile.ranked : 0;

  if (favorites.length === 0 && profile.status === "waiting") {
    return (
      <Page title="Your taste">
        <EmptyShelf title={`${left} more to rank`}>
          <p>With {profile.needed} ranked fragrances, this page shows which notes, brands, seasons and scent families you score highest.</p>
          <Link href="/add" className="btn btn-main">Add a fragrance</Link>
        </EmptyShelf>
      </Page>
    );
  }

  const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";
  return (
    <div className="pb-20 pt-6 md:pt-10">
      <header className={inside}>
        <h1 className="max-w-4xl text-5xl md:text-8xl">{favorites.length > 0 ? `You have a thing for ${favorites[0].note}.` : "Your taste"}</h1>
      </header>
      {favorites.length > 0 && (
        <>
          <NoteCircles favorites={favorites} />
          <div className={`${inside} mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-5`}>
            <p className="max-w-xl text-soft">
              The bigger the circle, the more that note pulls your scores up. Rare notes pull harder, so a common one had to earn its place.
            </p>
            <Link href={`/find?love=${encodeURIComponent(favorites.map(({ note }) => note).join(","))}`} className="btn btn-main">Find more like this</Link>
          </div>
        </>
      )}
      <section className={`${inside} mt-16 md:mt-24`} aria-labelledby="averages">
        <h2 id="averages" className="text-4xl md:text-6xl">What you score highest</h2>
        {profile.status === "waiting" ? (
          <>
            <p className="mt-3 max-w-prose text-lg text-soft">Rank {left} more to see your best brands, seasons and scent families. Fewer than {profile.needed} would be guessing.</p>
            <Link href="/add" className="btn btn-line mt-6">Add a fragrance</Link>
          </>
        ) : (
          <>
            <p className="mt-3 max-w-prose text-lg text-soft">Your average score, from {profile.ranked} ranked fragrances. Anything with only one fragrance is left out.</p>
            <div className="mt-10 grid gap-12 md:grid-cols-3 md:gap-10">
              <Averages title="Brands" rows={profile.brands} />
              <Averages title="Seasons" rows={profile.seasons} />
              <Averages title="Scent families" rows={profile.families} />
            </div>
          </>
        )}
      </section>
    </div>
  );
}

/**
 * Place and size of each circle, strongest first, for phones and then for wide screens. The unit is
 * 1% of the drawing's width (cqw), so the arrangement keeps its shape on every screen.
 */
const CIRCLES = [
  "left-[-8cqw] top-0 size-[88cqw] text-[12cqw] md:left-[-1cqw] md:top-[1cqw] md:size-[42cqw] md:text-[5.8cqw]",
  "left-[51cqw] top-[75cqw] size-[52cqw] text-[7cqw] md:left-[41.5cqw] md:top-[1.5cqw] md:size-[29cqw] md:text-[4cqw]",
  "left-[4cqw] top-[90cqw] size-[44cqw] text-[6cqw] md:left-[38cqw] md:top-[30.5cqw] md:size-[22cqw] md:text-[3cqw]",
  "left-[41cqw] top-[127cqw] size-[38cqw] text-[max(20px,5.2cqw)] md:left-[72cqw] md:top-[6cqw] md:size-[22cqw] md:text-[3cqw]",
  "left-[4cqw] top-[136cqw] size-[36cqw] text-[max(20px,5.2cqw)] md:left-[65.5cqw] md:top-[30.5cqw] md:size-[19cqw] md:text-[max(20px,2.6cqw)]",
];

function NoteCircles({ favorites }: { favorites: TasteNote[] }) {
  return (
    <div className="@container mx-auto mt-6 max-w-[1400px] md:mt-4">
      <ol aria-label="Your favorite notes" className="relative h-[173cqw] md:h-[53cqw]">
        {favorites.map(({ note, count, averageScore }, index) => (
          <li key={note} className={`rise absolute ${CIRCLES[index]}`}>
            <Link href={`/find?love=${encodeURIComponent(note)}`} prefetch={false} style={{ background: GROUP_COLORS[groupOf(note)].field }}
              className="flex size-full flex-col items-center justify-center rounded-full p-[8%] text-center transition-transform hover:scale-[1.03] focus-visible:rounded-full">
              <span className="font-display leading-none">{capitalize(note)}</span>
              <span className={`mt-2 leading-tight ${index === 0 ? "text-base md:text-xl" : "text-[13px] md:text-base"}`}>
                {count} {count === 1 ? "scent" : "scents"}, <span className="whitespace-nowrap">average {formatScore(averageScore)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Averages({ title, rows }: { title: string; rows: TasteRow[] }) {
  return (
    <section>
      <h3 className="mb-5 text-xl font-semibold">{title}</h3>
      {rows.length === 0 ? <p className="text-soft">Nothing appears twice yet.</p> : (
        <ol className="grid gap-5">
          {rows.map((row) => (
            <li key={row.name}>
              <span className="flex items-end justify-between gap-4">
                <span className="min-w-0 pb-1"><span className="block text-lg font-semibold leading-tight">{capitalize(row.name)}</span><span className="text-sm text-soft">{row.count} fragrances</span></span>
                <span className="font-display text-4xl leading-none">{formatScore(row.averageScore)}</span>
              </span>
              <span aria-hidden="true" className="mt-2 block h-2 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-ink" style={{ width: `${row.averageScore * 10}%` }} />
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
