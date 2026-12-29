import { costPerWear, whatIsMissing } from "@/domain/costPerWear";

/** For the owner's own page only. The price someone paid must never reach a public page or an image. */
export function WearCost({ pricePaidCents, wears, usedUp }: { pricePaidCents: number | null; wears: number; usedUp: boolean }) {
  const cost = costPerWear(pricePaidCents, wears);
  return (
    <section aria-label="Cost per wear" className="border-b border-line py-6 md:py-8">
      {cost.status === "waiting" ? <p className="text-soft">{whatIsMissing(cost)}</p> : (
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-display text-6xl leading-none md:text-7xl">{cost.each}</span>
          <span className="text-lg">per logged wear{usedUp ? " in the end" : " so far"}, {cost.wears} wears. <span className="text-soft">Only you see this.</span></span>
        </p>
      )}
    </section>
  );
}
