import Link from "next/link";
import { hasUncheckedNotes, notesOrigin } from "@/components/fragrance/words";
import { Bottle } from "@/components/Bottle";
import { NoteMark } from "@/components/Notes";
import { sharedNotes } from "@/domain/dupes";
import { fieldOf } from "@/domain/palette";
import { aboutPrice, fragranticaSearch } from "@/domain/price";
import type { Fragrance } from "@/server/fragrances";

/** For a scent with no known dupe. These only share notes, and the text must keep saying so. */
export function ClosestByNotes({ target, closest }: { target: Fragrance; closest: Fragrance[] }) {
  return (
    <section aria-labelledby="closest">
      <h2 id="closest" className="text-5xl md:text-7xl">Closest by notes</h2>
      <p className="mb-8 mt-4 max-w-prose text-lg">
        {closest.length > 0
          ? "These come from houses known for dupes, and they list some of the same notes. That’s all we know. They are not known dupes of it, so treat them as a hunch."
          : "We couldn’t find a scent from a dupe house that lists enough of the same notes, so we won’t guess."}
      </p>
      <ul className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-3">
        {closest.map((scent) => (
          <li key={scent.slug}>
            <Link href={`/fragrances/${scent.slug}`} prefetch={false} className="tile block rounded-[28px]">
              <span className="flex h-80 flex-col justify-between overflow-hidden rounded-[28px] px-5 pt-5" style={{ background: fieldOf(scent.slug) }}>
                <span>
                  <span className="block font-display text-3xl leading-none wrap-anywhere">{scent.name}</span>
                  <span className="mt-1.5 block">{scent.brand}</span>
                </span>
                <span className="stage flex justify-center"><Bottle slug={scent.slug} height={210} /></span>
              </span>
              <span className="mt-3 block px-1 font-semibold">{aboutPrice(scent) ?? "No price found yet"}</span>
              <span className="mt-2 flex flex-wrap items-center gap-1.5 px-1">
                <span className="mr-1 text-sm">Both list</span>
                {sharedNotes(target.notes, scent.notes).map((note) => <NoteMark key={note} note={note} />)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {closest.length > 0 && [target, ...closest].some(hasUncheckedNotes) && <p className="mt-8 max-w-prose text-sm text-soft">{notesOrigin(target, ...closest)}</p>}
      <a href={fragranticaSearch(target.brand, target.name)} target="_blank" rel="nofollow noopener" className="link mt-8">Look up {target.name} on Fragrantica</a>
    </section>
  );
}
