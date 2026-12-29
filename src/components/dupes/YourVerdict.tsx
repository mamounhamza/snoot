import Link from "next/link";
import { fieldPair } from "@/domain/palette";
import { formatScore } from "@/domain/ranking";
import type { Verdict } from "@/domain/verdict";

/** What this person's own ranking says about the pair. Private to them, and never shown as a rating. */
export function YourVerdict({ verdict, original, dupe }: { verdict: Verdict; original: { slug: string; name: string }; dupe: { slug: string; name: string } }) {
  if (verdict.kind === "one") {
    const next = verdict.rankNext === original.slug ? original : dupe;
    return (
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-y border-line py-7">
        <p className="max-w-xl text-lg md:text-xl">{verdict.text}</p>
        <Link href={`/rank/${next.slug}`} prefetch={false} className="btn btn-main">Rank {next.name}</Link>
      </div>
    );
  }
  const fields = fieldPair(original.slug, dupe.slug);
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-x-20">
      <h3 className="font-display text-4xl leading-none text-balance md:text-5xl">{verdict.text.replace(/(\d+) place/, "$1\u00a0place")}</h3>
      <dl className="grid grid-cols-2 overflow-hidden rounded-[28px]">
        {[original, dupe].map(({ slug, name }, index) => (
          <div key={slug} style={{ background: fields[index] }} className="flex min-w-0 flex-col justify-between gap-6 p-5 md:p-7">
            <dt className="font-semibold leading-tight">You gave {name}</dt>
            <dd className="font-display text-7xl leading-[0.8] md:text-8xl">{formatScore(verdict.scores[index])}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
