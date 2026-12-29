import { Bottle } from "@/components/Bottle";
import { fieldPair } from "@/domain/palette";
import type { DupePair } from "@/server/dupes";
import { PriceTag } from "./PriceTag";

/** The original and its dupe, each filling its own half of the screen. */
export function FaceOff({ pair: { original, dupe } }: { pair: DupePair }) {
  const fields = fieldPair(original.slug, dupe.slug);
  return (
    <div className="relative z-20 flex min-h-140 md:min-h-170">
      {[original, dupe].map((scent, index) => (
        <div key={scent.slug} style={{ background: fields[index] }}
          className={`flex min-w-0 flex-1 flex-col justify-between gap-5 overflow-hidden px-4 pt-6 md:px-8 md:pt-10 ${index === 0 ? "md:pl-[max(2rem,calc(50vw-34rem))]" : "md:pr-[max(2rem,calc(50vw-34rem))]"}`}>
          <div>
            <p className="text-sm md:text-base">{index === 0 ? "The original" : "The dupe"}</p>
            <p className="mt-2 font-display text-2xl leading-none wrap-anywhere md:text-5xl">{scent.name}</p>
            <p className="mt-2 text-sm md:text-base">{scent.brand}</p>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-5 lg:flex-row">
            <div className="lg:pt-6"><PriceTag of={scent} size="text-5xl min-[360px]:text-6xl lg:text-8xl" /></div>
            <div className="flex flex-none items-end justify-center">
              <Bottle eager slug={scent.slug} height={420} className="h-60! w-auto! md:h-80! xl:h-105!" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Every pair after the first. The side the page is about was just shown, so only the new one gets a poster. */
export function NextFace({ pair, show }: { pair: DupePair; show: "original" | "dupe" }) {
  const scent = pair[show];
  const [originalField, dupeField] = fieldPair(pair.original.slug, pair.dupe.slug);
  return (
    <div className="relative z-20" style={{ background: show === "dupe" ? dupeField : originalField }}>
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 overflow-hidden px-4 pt-8 md:min-h-120 md:flex-row md:px-8 md:pt-12">
        <div className="min-w-0 md:pb-12">
          <h2 className="text-5xl md:text-6xl lg:text-8xl">Or {scent.name}</h2>
          <p className="mt-3 text-lg">{scent.brand}</p>
          <div className="mt-6"><PriceTag of={scent} size="text-6xl md:text-8xl" /></div>
        </div>
        <div className="flex flex-none items-end justify-end"><Bottle slug={scent.slug} height={420} className="h-64! w-auto! md:h-80! lg:h-105!" /></div>
      </div>
    </div>
  );
}
