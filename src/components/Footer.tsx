import Link from "next/link";
import { app } from "@/config/app";
import { PRICES_CHECKED } from "@/domain/price";

/** On phones the tab bar covers the bottom of the page for members, so the footer keeps that space free. */
export function Footer({ aboveTabs }: { aboveTabs: boolean }) {
  return (
    <footer className={`bg-ink text-paper ${aboveTabs ? "pb-24 md:pb-0" : ""}`}>
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:px-8">
        <div>
          <p className="font-display text-5xl leading-none">{app.name}</p>
          <p className="mt-4 max-w-md text-sm text-line">
            Prices are from {PRICES_CHECKED}. Notes can be wrong, so check before you buy. The bottles are our own drawings.
            {" "}{app.name} isn’t connected to any brand shown here.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-flow-col grid-rows-4 content-start justify-start gap-x-12 md:gap-x-8">
          <Link href="/find" className="link">Find a scent</Link>
          <Link href="/dupes" className="link">Dupes</Link>
          <Link href="/ask" className="link">Ask Nez</Link>
          <Link href="/fragrances" className="link">All fragrances</Link>
          <Link href="/houses" className="link">Houses</Link>
          <Link href="/matchups" className="link">Matchups</Link>
          <Link href="/privacy" className="link">Privacy</Link>
          <Link href="/terms" className="link">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
