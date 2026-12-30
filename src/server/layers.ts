import type { CollectionEntry } from "@/domain/collection";
import { isOwned } from "@/domain/labels";
import { bestLayers, layersFor, type Layer } from "@/domain/layering";
import type { NotePyramid } from "@/domain/notes";
import { listCollection } from "./collection";
import { listFragrances } from "./fragrances";
import type { Db } from "./lists";

export type LayerEntry = CollectionEntry & { notes: NotePyramid };

/** What someone owns with its notes, and every note list to weigh them against. */
async function loadOwned(db: Db, userId: string) {
  const [collection, catalog] = await Promise.all([listCollection(db, userId), listFragrances(db, userId)]);
  const notes = new Map(catalog.map((scent) => [scent.id, scent.notes]));
  const owned = collection.flatMap((entry): LayerEntry[] => {
    const own = notes.get(entry.fragranceId);
    return own && isOwned(entry.label) ? [{ ...entry, notes: own }] : [];
  });
  return { owned, everything: [...notes.values()] };
}

/** What on their shelf goes with one scent. `others` is how many bottles there were to choose from. */
export async function layersOnShelf(db: Db, userId: string, target: { id: string; notes: NotePyramid }): Promise<{ layers: Layer<LayerEntry>[]; others: number }> {
  const { owned, everything } = await loadOwned(db, userId);
  const others = owned.filter((entry) => entry.fragranceId !== target.id);
  return { layers: layersFor(target, others, everything), others: others.length };
}

export async function bestLayersOnShelf(db: Db, userId: string) {
  const { owned, everything } = await loadOwned(db, userId);
  return { pairs: bestLayers(owned, everything), owned: owned.length };
}
