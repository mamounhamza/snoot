import Link from "next/link";
import { NezFace } from "../nez/NezFace";
import { STARTERS } from "../nez/starters";

/** Introduces Nez. Each wish opens /ask with the words filled in, ready to send. */
export function NezBand() {
  return (
    <section aria-labelledby="nez-title" className="overflow-hidden bg-[#9ad0f5]">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 px-4 py-14 md:grid-cols-[1fr_1.35fr] md:items-center md:px-8 md:py-24">
        <div>
          <NezFace size={112} />
          <h2 id="nez-title" className="mt-5 text-[3.25rem] leading-[0.95] md:text-[min(7vw,5rem)]">Or just describe a vibe.</h2>
          <p className="mt-5 max-w-md text-lg">A mood, a memory, a person, a budget. Nez picks up to three perfumes that fit and tells you why.</p>
          <Link href="/ask" className="btn btn-main mt-6">Ask Nez</Link>
        </div>
        <ul className="grid gap-3">
          {STARTERS.map((wish, index) => (
            <li key={wish} className={index % 2 ? "md:pl-16" : "md:pr-16"}>
              <Link href={`/ask?say=${encodeURIComponent(wish)}`} className="block rounded-2xl bg-paper px-6 py-5 font-display text-2xl leading-tight hover:bg-ink hover:text-paper md:text-3xl">{wish}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
