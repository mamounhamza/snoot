import Link from "next/link";
import type { CSSProperties } from "react";
import { Bottle } from "@/components/Bottle";
import { fieldOf } from "@/domain/palette";
import { EXAMPLE_SHELF } from "./examples";

/** Each place loses this much: width on a phone, column height and bottle height on a desktop. */
const LESS = { width: 7, column: 14, bottle: 30 };

const sizes = (index: number) => ({
  "--width": `${100 - index * LESS.width}%`,
  "--column": `${100 - index * LESS.column}%`,
  "--bottle": `${320 - index * LESS.bottle}px`,
}) as CSSProperties;

/** A ranked shelf as steps: they run down the page on a phone and across it on a desktop, under the headline. */
export function ShelfSteps() {
  return (
    <section aria-labelledby="shelf-title" className="relative pt-14 md:pt-24">
      <div className="px-4 pb-8 md:px-8 lg:absolute lg:right-0 lg:top-24 lg:z-10 lg:w-3/5 lg:pb-0">
        <h2 id="shelf-title" className="text-[3.25rem] leading-[0.95] md:text-[min(5.6vw,6.5rem)] md:whitespace-nowrap">Your shelf, settled.</h2>
        <div className="mt-4 flex flex-col items-start gap-x-8 gap-y-5 md:flex-row md:items-center">
          <p className="max-w-md text-lg leading-snug">
            A few quick choices put everything you own in order. This one’s an example. Yours will be better, obviously.
          </p>
          <Link href="/try" className="btn btn-line flex-none">Start your shelf</Link>
        </div>
      </div>
      <ol aria-label="Example shelf" className="lg:flex lg:h-[52rem] lg:items-end">
        {EXAMPLE_SHELF.map((scent, index) => (
          <li key={scent.slug} style={{ background: fieldOf(scent.slug), ...sizes(index) }}
            className="flex h-28 w-[var(--width)] items-end gap-3 overflow-hidden pl-4 md:pl-8 lg:h-[var(--column)] lg:w-auto lg:flex-1 lg:flex-col lg:items-stretch lg:gap-0 lg:pl-0">
            <span className="w-11 flex-none self-center font-display text-6xl leading-none lg:w-auto lg:self-start lg:px-6 lg:pt-6 lg:text-7xl">{index + 1}</span>
            <span className="order-last min-w-0 flex-1 self-center pr-2 lg:order-none lg:mt-3 lg:flex-none lg:self-start lg:px-6">
              <span className="block font-semibold leading-tight lg:text-xl">{scent.name}</span>
              <span className="block text-sm">{scent.brand}</span>
            </span>
            <span className="flex flex-none justify-center lg:mt-auto">
              <Bottle slug={scent.slug} height={260} className="h-[6.25rem] w-auto lg:h-[min(var(--bottle),25vw)]" />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
