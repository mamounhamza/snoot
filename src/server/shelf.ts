import type { CollectionEntry, ShelfEntry } from "@/domain/collection";
import { isOwned } from "@/domain/labels";
import { allNotes } from "@/domain/notes";
import { favoriteNotes } from "@/domain/recommend";
import { buildWantList, type WantRow } from "@/domain/wantList";
import { listCollection } from "./collection";
import { listDupes } from "./dupes";
import { listFragrances } from "./fragrances";
import type { Db } from "./lists";
import { listWears } from "./wears";

/** The owner's own collection page: every entry with its notes and last wear, and the facts for the want list. */
export async function loadShelf(db: Db, userId: string): Promise<{ entries: ShelfEntry[]; wants: WantRow[] }> {
  const [collection, wears, catalog] = await Promise.all([listCollection(db, userId), listWears(db, userId), listFragrances(db, userId)]);
  const scents = new Map(catalog.map((scent) => [scent.slug, scent]));
  const lastWorn = new Map<string, string>();
  // Newest first, so the first one seen for each scent is the last time it was worn.
  for (const { fragranceId, wornOn } of wears) if (!lastWorn.has(fragranceId)) lastWorn.set(fragranceId, wornOn);

  const entries = collection.map((entry) => {
    const scent = scents.get(entry.slug);
    return { ...entry, scentNotes: scent ? allNotes(scent.notes) : [], lastWorn: lastWorn.get(entry.fragranceId) ?? null };
  });

  const withScent = (keep: (entry: CollectionEntry) => boolean) => collection.filter(keep).flatMap((entry) => {
    const scent = scents.get(entry.slug);
    return scent ? [{ entry, scent }] : [];
  });
  const wanted = withScent((entry) => entry.label === "want").map(({ entry, scent }) => ({ scent, addedAt: entry.addedAt }));
  if (wanted.length === 0) return { entries, wants: [] };

  const everything = catalog.map((scent) => scent.notes);
  const ranked = withScent((entry) => entry.score !== null).map(({ entry, scent }) => ({ score: entry.score!, notes: scent.notes }));
  const wants = buildWantList({
    wanted, everything,
    owned: withScent((entry) => isOwned(entry.label)).map(({ scent }) => scent),
    pairs: await listDupes(db),
    favorites: favoriteNotes(ranked, everything),
  });
  return { entries, wants };
}
