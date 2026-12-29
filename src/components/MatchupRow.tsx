import Link from "next/link";
import { matchupSlug, type MatchupResult } from "@/domain/matchup";
import { Bottle } from "./Bottle";

interface Side { slug: string; name: string; brand: string }

export function MatchupRow({ a, b, result }: { a: Side; b: Side; result: MatchupResult | null }) {
  return (
    <li>
      <Link href={`/matchups/${matchupSlug(a.slug, b.slug)}`} prefetch={false} className="flex min-h-20 items-center gap-4 py-2 hover:bg-alcove">
        <span className="flex"><Bottle slug={a.slug} height={56} /><Bottle slug={b.slug} height={56} /></span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{a.name} vs {b.name}</span>
          <span className="block text-sm text-smoke">{result ? describe(a, b, result) : `${a.brand} and ${b.brand}`}</span>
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
