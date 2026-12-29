import type { CSSProperties, ReactNode } from "react";
import { Bottle } from "@/components/Bottle";
import type { Scent } from "@/components/ScentName";
import { fieldOf } from "@/domain/palette";

/** Roughly how wide a heavy Bodoni letter is, as a share of the font size. Rounded up, so words never break. */
function letterWidth(letter: string): number {
  if (/[mwMW]/.test(letter)) return 1.02;
  if (/[A-Z&]/.test(letter)) return 0.84;
  return /[ijltfrs.,'’1]/.test(letter) ? 0.46 : 0.62;
}

/** Sets the name as large as its widest word allows. Long names also shrink, to save lines. */
function nameSizes(name: string): CSSProperties {
  const widest = Math.max(2, ...name.split(" ").map((word) => [...word].reduce((sum, letter) => sum + letterWidth(letter), 0)));
  const fit = (screenShare: number, biggest: number) => Math.min(biggest, screenShare / widest, (biggest * 22) / (name.length + 8));
  // Three or more short words stack into a tall block, which has to stay clear of the button.
  const wide = fit(54, name.split(" ").length > 2 ? 11 : 15);
  // The text column stops growing at a 1280px screen, so the letters stop there too (1vw is 12.8px).
  return { "--phone": `${fit(88, 25).toFixed(1)}vw`, "--wide": `min(${wide.toFixed(1)}vw, ${Math.round(wide * 12.8)}px)` } as CSSProperties;
}

/** The whole first screen: one color, one name, one bottle standing on the bottom edge. */
export function FragranceHero({ scent, children }: { scent: Scent; children: ReactNode }) {
  return (
    <div style={{ background: fieldOf(scent.slug) }} className="overflow-hidden">
      <div className="relative mx-auto flex h-[max(600px,calc(100svh-150px))] w-full max-w-6xl flex-col px-4 pt-7 md:h-[max(560px,calc(100svh-100px))] md:px-8 md:pt-12">
        <div className="relative z-10 md:max-w-[62%]">
          <p className="text-lg font-semibold md:text-2xl">{scent.brand}</p>
          <h1 style={nameSizes(scent.name)} className="mt-2 text-(length:--phone) leading-[0.86] md:text-(length:--wide)">{scent.name}</h1>
          {scent.concentration && <p className="mt-4 text-lg md:mt-6">{scent.concentration}</p>}
        </div>
        <div className="relative z-10 mt-auto max-w-[62%] pb-6 md:pb-12">{children}</div>
        <div className="rise pointer-events-none absolute bottom-0 -right-14 md:right-0">
          <Bottle slug={scent.slug} height={620} className="h-[min(470px,58svh)] w-auto md:h-[min(720px,84svh)]" />
        </div>
      </div>
    </div>
  );
}
