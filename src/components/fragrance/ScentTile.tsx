import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import type { Scent } from "@/components/ScentName";
import { fieldOf } from "@/domain/palette";

/** One fragrance as a small poster. The big one fills two columns, and two rows on wider screens. */
export function ScentTile({ scent, big = false, note }: { scent: Scent; big?: boolean; note?: string }) {
  const hasLongWord = scent.name.split(" ").some((word) => word.length > 9);
  const bigSize = hasLongWord ? "text-4xl lg:text-5xl" : "text-5xl lg:text-6xl";
  return (
    <Link href={`/fragrances/${scent.slug}`} prefetch={false} style={{ background: fieldOf(scent.slug) }}
      className={`tile relative flex h-full flex-col justify-between gap-3 overflow-hidden focus-visible:z-10 focus-visible:-outline-offset-4 ${big ? "min-h-[400px] p-5 md:p-6" : "min-h-[270px] p-3 min-[360px]:p-4"}`}>
      <span className="block">
        <span className={`block font-display leading-[0.95] wrap-anywhere ${big ? bigSize : "text-[clamp(1.25rem,6.2vw,1.5rem)]"}`}>{scent.name}</span>
        <span className={`mt-1.5 block leading-tight ${big ? "" : "text-sm"}`}>
          {scent.brand}{scent.concentration && `, ${scent.concentration}`}
        </span>
        {note && <span className="mt-2 block text-sm font-semibold leading-tight">{note}</span>}
      </span>
      <span className={`stage flex justify-end ${big ? "-mb-5 -mr-3 md:-mb-6" : "-mb-4 -mr-2"}`}>
        <Bottle slug={scent.slug} height={big ? 320 : 150} className={big ? "h-[250px] w-auto md:h-[330px]" : ""} />
      </span>
    </Link>
  );
}
