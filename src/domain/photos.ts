import credits from "./photos.json" with { type: "json" };

/** A real, openly licensed photo of a bottle. The license asks for the name, the license and a note on what changed. */
export interface BottlePhoto {
  slug: string;
  title: string;
  author: string;
  license: string;
  /** Public domain photos have no license page. */
  licenseUrl: string | null;
  source: string;
  /** The size of our cutout in pixels. */
  width: number;
  height: number;
}

export const bottlePhotos: readonly BottlePhoto[] = credits;

const bySlug = new Map(bottlePhotos.map((photo) => [photo.slug, photo]));
export const photoOf = (slug: string) => bySlug.get(slug);
