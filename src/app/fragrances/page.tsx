import type { Metadata } from "next";
import Link from "next/link";
import { CatalogList } from "@/components/CatalogList";
import { DiscoverTabs } from "@/components/Navigation";
import { getDb } from "@/db/client";
import { checkedFirst } from "@/domain/catalog";
import { listFragrances } from "@/server/fragrances";

export const metadata: Metadata = {
  title: "All fragrances",
  description: "Browse designer, niche and Middle Eastern fragrances, and compare any two.",
  alternates: { canonical: "/fragrances" },
};

export default async function CatalogPage() {
  const scents = await listFragrances(getDb(), null);
  return (
    <div className="pb-20 pt-6 md:pt-10">
      <header className="mx-auto mb-6 w-full max-w-6xl px-4 md:mb-8 md:px-8">
        <DiscoverTabs />
        <h1 className="text-6xl leading-[0.9] md:text-8xl">All {scents.length.toLocaleString("en-US")} of them</h1>
        <p className="mt-4 text-lg text-soft">Each color is what the scent mostly smells of. The ones we’ve looked up come first.</p>
        <Link href="/houses" className="link">Browse by house, A to Z</Link>
      </header>
      {/* Named one by one, so note lists and who submitted a scent never reach the browser. */}
      <CatalogList scents={checkedFirst(scents).map(({ slug, name, brand, concentration, segment, seasons, priceUsd, sizeMl }) => (
        { slug, name, brand, concentration, segment, seasons, priceUsd, sizeMl }
      ))} />
    </div>
  );
}
