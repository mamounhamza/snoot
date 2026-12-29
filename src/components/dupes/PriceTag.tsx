import type { Priced } from "@/domain/dupes";

/** The price as a headline. Every size says "about", because shops differ and prices move. */
export function PriceTag({ of, size = "text-5xl" }: { of: Priced; size?: string }) {
  if (of.priceUsd === null || of.sizeMl === null) return <span className="block text-sm">No price found yet</span>;
  return (
    <span className="block">
      <span className="block text-sm">About</span>
      <span className={`mt-1.5 block font-display leading-[0.9] ${size}`}>${of.priceUsd}</span>
      <span className="mt-1.5 block text-sm">for {of.sizeMl} ml</span>
    </span>
  );
}
