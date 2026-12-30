import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ScentWall, WALL_PAGE } from "@/components/fragrance/ScentWall";
import { getDb } from "@/db/client";
import { pagesFromParam } from "@/domain/catalog";
import { listHouses } from "@/domain/houses";
import { SEGMENT_TEXT } from "@/domain/labels";
import { slugify } from "@/domain/matchup";
import { bestKnownFirst } from "@/server/catalogOrder";
import { listFragrances } from "@/server/fragrances";

/** Shared by the page and its metadata, so the database is read once. */
const loadHouse = cache(async (slug: string) => {
  const all = await listFragrances(getDb(), null);
  const scents = bestKnownFirst(all.filter((scent) => slugify(scent.brand) === slug));
  if (scents.length === 0) notFound();
  const houses = listHouses(all);
  const place = houses.findIndex((house) => house.slug === slug);
  return { brand: scents[0].brand, scents, before: houses[place - 1], after: houses[place + 1] };
});

export async function generateMetadata({ params }: PageProps<"/houses/[house]">): Promise<Metadata> {
  const { house } = await params;
  const { brand, scents } = await loadHouse(house);
  const title = `${brand} fragrances`;
  const description = scents.length === 1 ? `${scents[0].name} by ${brand}: notes, matchups and similar scents.` : `${scents.length} ${brand} fragrances, with notes, matchups and similar scents.`;
  const url = `/houses/${house}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function HousePage({ params, searchParams }: PageProps<"/houses/[house]">) {
  const { house } = await params;
  const { brand, scents, before, after } = await loadHouse(house);
  const { page } = await searchParams;
  const pages = pagesFromParam(typeof page === "string" ? page : null);
  // Picked by name, so nothing else in the row reaches the browser.
  const shown = scents.slice(0, pages * WALL_PAGE).map(({ slug, name, brand, concentration, priceUsd, sizeMl }) => ({ slug, name, brand, concentration, priceUsd, sizeMl }));
  const segment = scents[0].segment;

  return (
    <div className="pb-20">
      <header className="mx-auto w-full max-w-6xl px-4 pb-8 pt-2 md:px-8 md:pb-12">
        <Link href="/houses" className="link">All houses</Link>
        <h1 className="mt-2 text-6xl leading-[0.9] md:text-9xl">{brand}</h1>
        <p className="mt-4 text-lg text-soft">
          {scents.length === 1 ? "One scent" : `${scents.length} scents`} in our catalog{segment && `. ${SEGMENT_TEXT[segment]} house`}.
        </p>
      </header>
      <ScentWall scents={shown} sameColor />
      {shown.length < scents.length && (
        <div className="px-4 pt-10 text-center">
          <Link href={`/houses/${house}?page=${pages + 1}`} replace scroll={false} prefetch={false} className="btn btn-main">Show more</Link>
          <p className="mt-3 text-sm text-soft">{shown.length} of {scents.length}</p>
        </div>
      )}
      <nav aria-label="Next houses" className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-x-8 px-4 pt-10 md:px-8 md:pt-14">
        {before ? <Link href={`/houses/${before.slug}`} prefetch={false} className="link">Before it: {before.brand}</Link> : <span />}
        {after && <Link href={`/houses/${after.slug}`} prefetch={false} className="link">After it: {after.brand}</Link>}
      </nav>
    </div>
  );
}
