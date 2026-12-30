import type { Metadata } from "next";
import Link from "next/link";
import { DiscoverTabs } from "@/components/Navigation";
import { getDb } from "@/db/client";
import { colorBar, letterOf, listHouses } from "@/domain/houses";
import { listFragrances } from "@/server/fragrances";
import styles from "./houses.module.css";
import { groupBy } from "@/domain/groupBy";

const title = "Fragrance houses, A to Z";
const description = "Every perfume house in the catalog, with all of its fragrances we know.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/houses" }, openGraph: { title, description, url: "/houses" } };

const anchor = (letter: string) => (letter === "0–9" ? "digits" : letter.toLowerCase());

export default async function HousesPage() {
  const houses = listHouses(await listFragrances(getDb(), null));
  const letters = [...groupBy(houses, (house) => letterOf(house.brand))];
  return (
    <div className="pb-20 pt-6 md:pt-10">
      <header className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <DiscoverTabs />
        <h1 className="text-6xl leading-[0.9] md:text-8xl">{houses.length} houses</h1>
        <p className="mt-4 text-lg text-soft">The colors are what each house mostly makes.</p>
        <Link href="/fragrances" className="link">See every scent instead</Link>
      </header>
      <nav aria-label="Letters" className="sticky top-0 z-10 mt-4 border-b border-line bg-paper">
        <ul className="mx-auto flex w-full max-w-6xl overflow-x-auto px-2 md:px-6 lg:justify-between">
          {letters.map(([letter]) => (
            <li key={letter} className="flex-none">
              <a href={`#${anchor(letter)}`} className="flex h-14 min-w-11 items-center justify-center whitespace-nowrap px-2 font-semibold hover:underline focus-visible:-outline-offset-4">{letter}</a>
            </li>
          ))}
        </ul>
      </nav>
      {letters.map(([letter, group]) => (
        <section key={letter} aria-labelledby={anchor(letter)} className="pt-10 md:pt-16">
          <h2 id={anchor(letter)} className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 pb-3 text-7xl leading-[0.8]! md:px-8 md:pb-5 md:text-9xl">{letter}</h2>
          <ul className={styles.list}>
            {group.map(({ slug, brand, count, colors }) => (
              <li key={slug}>
                <Link href={`/houses/${slug}`} prefetch={false} style={{ background: colorBar(colors) }} className={styles.house}>
                  <span className={`font-display ${styles.name}`}>{brand}</span>
                  <span className="text-lg font-semibold">{count}<span className="sr-only"> {count === 1 ? "scent" : "scents"}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
