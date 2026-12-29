interface Placed { slug: string; name: string; rank: number | null; score: number | null }

export type Verdict =
  | { kind: "both"; text: string; scores: [original: number, dupe: number] }
  | { kind: "one"; text: string; rankNext: string };

/**
 * What your own ranking says about a dupe pair. It only ever talks about "you":
 * one person's order is not a rating, and it says nothing about how alike the two smell.
 */
export function yourVerdict(original: Placed | undefined, dupe: Placed | undefined, slugs: { original: string; dupe: string }): Verdict | null {
  const hasOriginal = original?.rank != null && original.score !== null;
  const hasDupe = dupe?.rank != null && dupe.score !== null;
  if (hasOriginal && hasDupe) {
    const [first, second] = original.rank! < dupe.rank! ? [original, dupe] : [dupe, original];
    const gap = second.rank! - first.rank!;
    const text = gap === 0 ? `You put ${original.name} and ${dupe.name} level` : `You put ${first.name} ${gap} ${gap === 1 ? "place" : "places"} above ${second.name}`;
    return { kind: "both", text, scores: [original.score!, dupe.score!] };
  }
  if (hasOriginal) return { kind: "one", text: "You’ve ranked the original. Rank this one to see how it does with you.", rankNext: slugs.dupe };
  if (hasDupe) return { kind: "one", text: "You’ve ranked the dupe. Rank the original to see how it does with you.", rankNext: slugs.original };
  return null;
}
