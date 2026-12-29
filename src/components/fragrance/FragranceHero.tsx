import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { fitName, linesOf } from "@/components/fit";
import type { Scent } from "@/components/ScentName";
import { slugify } from "@/domain/matchup";
import { fieldOf } from "@/domain/palette";
import { TravelingBottle } from "./TravelingBottle";

/** On a phone the bottle stands under the name, so this is how tall the name may get before it runs over the cap. */
const PHONE_ROOM = "max(600px, 100svh - 150px) - min(470px, 58svh) - 64px";
const LINE = 0.86;

/** The whole first screen: one color, one name, one bottle standing on the bottom edge. */
export function FragranceHero({ scent, children }: { scent: Scent; children: ReactNode }) {
  // Many short words stack into a tall block, which has to stay clear of the button below.
  const words = scent.name.split(" ").length;
  const largest = words > 4 ? "7rem" : words > 2 ? "9rem" : "12rem";
  const size = fitName(scent.name, largest);
  const sizes = { "--size": size, "--phone-size": `min(${size}, calc((${PHONE_ROOM}) / ${(LINE * linesOf(scent.name)).toFixed(2)}))` } as CSSProperties;
  return (
    <div style={{ background: fieldOf(scent.slug) }} className="overflow-hidden">
      <div className="relative mx-auto flex h-[max(600px,calc(100svh-150px))] w-full max-w-6xl flex-col px-4 pt-7 md:h-[max(560px,calc(100svh-100px))] md:px-8 md:pt-12">
        <div className="@container relative z-10 md:w-1/2 xl:w-[62%]">
          <Link href={`/houses/${slugify(scent.brand)}`} className="link -my-2 text-lg font-semibold md:text-2xl">{scent.brand}</Link>
          <h1 style={sizes} className="mt-2 text-(length:--phone-size) leading-[0.86] md:text-(length:--size)">{scent.name}</h1>
          {scent.concentration && <p className="mt-4 text-lg md:mt-6">{scent.concentration}</p>}
        </div>
        <div className="relative z-10 mt-auto max-w-[62%] pb-6 md:pb-12">{children}</div>
        <div className="rise pointer-events-none absolute bottom-0 -right-14 md:right-0">
          <TravelingBottle eager slug={scent.slug} height={620} className="h-[min(470px,58svh)] w-auto md:h-[min(720px,84svh,62vw)]" />
        </div>
      </div>
    </div>
  );
}
