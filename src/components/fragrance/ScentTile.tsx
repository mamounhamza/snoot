import Link from "next/link";
import { Bottle } from "@/components/Bottle";
import { fitName } from "@/components/fit";
import type { Scent } from "@/components/ScentName";
import type { Priced } from "@/domain/dupes";
import { fieldOf } from "@/domain/palette";
import { aboutPrice } from "@/domain/price";
import { TravelingBottle } from "./TravelingBottle";

/**
 * One fragrance as a small poster: name, house, then price, always in that order.
 * The big one fills two columns, and two rows on wider screens.
 * "travels" lets its bottle move into the next page. Leave it off where a scent can appear twice.
 */
export function ScentTile({ scent, big = false, note, field = fieldOf(scent.slug), travels = false }: {
  scent: Scent & Partial<Priced>; big?: boolean; note?: string; field?: string; travels?: boolean;
}) {
  const price = aboutPrice({ priceUsd: scent.priceUsd ?? null, sizeMl: scent.sizeMl ?? null });
  const Picture = travels ? TravelingBottle : Bottle;
  return (
    <Link href={`/fragrances/${scent.slug}`} prefetch={false} style={{ background: field }}
      className={`tile relative flex h-full flex-col justify-between gap-3 overflow-hidden focus-visible:z-10 focus-visible:-outline-offset-4 ${big ? "min-h-[400px] p-5 md:p-6" : "min-h-[270px] p-3 min-[360px]:p-4"}`}>
      <span className="@container block">
        <span style={{ fontSize: fitName(scent.name, big ? "4rem" : "1.5rem") }} className="block font-display leading-[0.95] wrap-anywhere">{scent.name}</span>
        <span className={`mt-1.5 block leading-tight ${big ? "" : "text-sm"}`}>
          {scent.brand}{scent.concentration && `, ${scent.concentration}`}
        </span>
        {price && <span className={`mt-1 block leading-tight ${big ? "" : "text-sm"}`}>{price}</span>}
        {note && <span className="mt-2 block text-sm font-semibold leading-tight">{note}</span>}
      </span>
      <span className={`stage flex justify-end ${big ? "-mb-5 -mr-3 md:-mb-6" : "-mb-4 -mr-2"}`}>
        <Picture slug={scent.slug} height={big ? 320 : 150} className={big ? "h-[250px] w-auto md:h-[330px]" : ""} />
      </span>
    </Link>
  );
}
