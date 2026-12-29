import { readFileSync } from "node:fs";
import path from "node:path";
import { abstractBottle, BOTTLE_HEIGHT, BOTTLE_WIDTH } from "@/domain/bottle";
import { portraitSvg } from "@/domain/bottles";
import { photoOf } from "@/domain/photos";

/** The bottle drawn to resemble the real one, or an abstract bottle for scents people add themselves. */
export const drawnBottleSvg = (slug: string) => portraitSvg(slug) ?? abstractBottle(slug);

/** Room left around a photo, so it stands about as large as the drawings next to it. */
const PHOTO_WIDTH = BOTTLE_WIDTH - 44;
const PHOTO_HEIGHT = BOTTLE_HEIGHT - 28;

const photos = new Map<string, string>();

/** The photo inside a drawing-sized frame, standing on the same floor, so every page can treat both alike. */
function photoSvg(slug: string, small: boolean): string | undefined {
  const photo = photoOf(slug);
  if (!photo) return undefined;
  const file = `${small ? "small/" : ""}${photo.slug}.webp`;
  let svg = photos.get(file);
  if (!svg) {
    const scale = Math.min(PHOTO_WIDTH / photo.width, PHOTO_HEIGHT / photo.height);
    const [width, height] = [photo.width * scale, photo.height * scale].map((size) => Number(size.toFixed(2)));
    const data = readFileSync(path.join(process.cwd(), "assets/photos", file)).toString("base64");
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-BOTTLE_WIDTH / 2} ${-BOTTLE_HEIGHT} ${BOTTLE_WIDTH} ${BOTTLE_HEIGHT}" width="${Math.round((320 * BOTTLE_WIDTH) / BOTTLE_HEIGHT)}" height="320"><image x="${-width / 2}" y="${-height}" width="${width}" height="${height}" href="data:image/webp;base64,${data}"/></svg>`;
    photos.set(file, svg);
  }
  return svg;
}

/** `small` only matters for photos. A drawing is sharp at any size. */
export const bottleSvg = (slug: string, small = false) => photoSvg(slug, small) ?? drawnBottleSvg(slug);

/** Shared images leave the site, where nothing would credit a photographer, so they always use the drawing. */
export const bottleDataUri = (slug: string) => `data:image/svg+xml,${encodeURIComponent(drawnBottleSvg(slug))}`;
