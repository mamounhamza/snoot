import Link from "next/link";
import { matchupSlug, type MatchupResult } from "@/domain/matchup";
import { fieldPair } from "@/domain/palette";
import { Bottle } from "./Bottle";

interface Side { slug: string; name: string; brand: string }

/** Two scents meeting on their own colors, the same picture as the full matchup. */
export function MatchupRow({ a, b, result }: { a: Side; b: Side; result: MatchupResult | null }) {
  const colors = fieldPair(a.slug, b.slug);
  return (
    <li>
      <Link href={`/matchups/${matchupSlug(a.slug, b.slug)}`} prefetch={false} className="tile flex items-center gap-4 py-3 hover:bg-mist md:gap-6">
        <span className="flex flex-none overflow-hidden rounded-[14px]">
          {[a, b].map((side, index) => (
            <span key={side.slug} style={{ background: colors[index] }} className="flex h-20 w-14 items-end justify-center overflow-hidden md:h-24 md:w-24">
              <span className="stage"><Bottle slug={side.slug} height={66} className="md:h-20 md:w-auto" /></span>
            </span>
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-tight wrap-anywhere md:text-xl">{a.name} vs {b.name}</span>
          <span className="mt-1 block text-sm text-soft md:text-base">{result ? describe(a, b, result) : `${a.brand} and ${b.brand}`}</span>
        </span>
      </Link>
    </li>
  );
}

function describe(a: Side, b: Side, result: MatchupResult): string {
  if (result.status === "waiting") return "Not enough votes yet";
  if (result.percentA === result.percentB) return `Owners are split evenly, ${result.total} votes`;
  const [winner, percent] = result.percentA > result.percentB ? [a, result.percentA] : [b, result.percentB];
  return `${percent}% of owners say ${winner.name}, ${result.total} votes`;
}
