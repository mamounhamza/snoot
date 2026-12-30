import Link from "next/link";
import type { Layer } from "@/domain/layering";
import type { LayerEntry } from "@/server/layers";
import { Swatch } from "./Bottle";

/** "Spray Khamrah first, it’s the heavier one." */
export function sprayOrder(first: Layer<unknown>["first"], name: string, partner: string): string {
  if (first === null) return "They weigh about the same, so start with either.";
  return `Spray ${first === "this" ? name : partner} first. It’s the heavier one.`;
}

/** Beside a scent you have: what else on your shelf to wear with it, and why. */
export function LayersWell({ name, layers, others }: { name: string; layers: Layer<LayerEntry>[]; others: number }) {
  return (
    <aside aria-labelledby="layers" className="grid content-start gap-4 rounded-[28px] bg-mist p-5 md:p-6">
      <h2 id="layers" className="text-3xl">Layers well with</h2>
      {layers.length > 0 ? (
        <>
          <ul className="grid gap-5">
            {layers.map(({ partner, why, first }) => (
              <li key={partner.slug} className="flex gap-4">
                <Swatch slug={partner.slug} size={84} />
                <div className="min-w-0">
                  <Link href={`/collection/${partner.slug}`} prefetch={false} className="font-display text-2xl leading-none underline decoration-[1.5px] underline-offset-4 wrap-anywhere">{partner.name}</Link>
                  <p className="mt-0.5 text-sm text-soft">{partner.brand}</p>
                  <p className="mt-1.5 leading-snug">{why} {sprayOrder(first, name, partner.name)}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-soft">Worked out from their notes, not by smell. Try one spray of each first.</p>
          <Link href="/layers" className="link justify-self-start">Best pairs on your shelf</Link>
        </>
      ) : others === 0 ? (
        <>
          <p>Nothing yet, because it’s the only bottle on your shelf. Add another one you own and we’ll look for a match.</p>
          <Link href="/add" className="link justify-self-start">Add a fragrance</Link>
        </>
      ) : <p>Nothing on your shelf is a clear match. The others are too alike, too strong together, or we don’t know enough of their notes.</p>}
    </aside>
  );
}
