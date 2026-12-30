import "server-only";
import picked from "@/db/seed/notes.json" with { type: "json" };
import { checkedFirst } from "@/domain/catalog";

/** The famous scents and known dupes the catalog began with, chosen by hand. */
const wellKnown = new Set(picked.map(({ slug }) => slug));

/** What people are most likely looking for comes first, then everything with a source, then the rest. */
export function bestKnownFirst<T extends { slug: string; sourceUrl: string | null }>(scents: readonly T[]): T[] {
  const ordered = checkedFirst(scents);
  return [...ordered.filter(({ slug }) => wellKnown.has(slug)), ...ordered.filter(({ slug }) => !wellKnown.has(slug))];
}
