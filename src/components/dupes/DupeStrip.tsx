import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import { CLOSENESS_TEXT } from "@/domain/dupes";
import { fieldRow } from "@/domain/palette";
import { aboutPrice } from "@/domain/price";
import type { DupePair } from "@/server/dupes";

/**
 * The other half of each pair, for a page that already shows one half. It has no heading of its own.
 * "viewing" says which half the page is about: an original lists its dupes, a dupe lists its originals.
 */
export function DupeStrip({ pairs, viewing }: { pairs: DupePair[]; viewing: "original" | "dupe" }) {
  if (pairs.length === 0) return null;
  // These stand side by side, so their colors only have to differ from each other.
  const fields = fieldRow(pairs.map((pair) => (viewing === "original" ? pair.dupe : pair.original).slug));
  return (
    <ul className={`grid gap-3 ${pairs.length > 1 ? "md:grid-cols-2" : ""}`}>
      {pairs.map((pair, index) => {
        const other = viewing === "original" ? pair.dupe : pair.original;
        const price = aboutPrice(other);
        return (
          <li key={other.slug}>
            <Link href={`/dupes/${pair.original.slug}`} prefetch={false}
              className="tile flex h-full min-h-56 items-stretch justify-between gap-2 overflow-hidden rounded-[28px] pl-5 pr-3"
              style={{ background: fields[index] }}>
              <span className="flex min-w-0 flex-1 flex-col justify-between gap-4 py-5">
                <span>
                  <span className="block font-display text-3xl leading-none wrap-anywhere">{other.name}</span>
                  <span className="mt-1.5 block">{other.brand}</span>
                </span>
                <span>
                  {pair.saving !== null && (
                    <span className="block font-semibold">{viewing === "original" ? `${pair.saving}% less per ml` : `The dupe is ${pair.saving}% less per ml`}</span>
                  )}
                  <span className="block text-sm">{[CLOSENESS_TEXT[pair.closeness], price].filter(Boolean).join(". ")}</span>
                </span>
              </span>
              <span className="stage flex flex-none items-end"><Bottle slug={other.slug} height={190} /></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
