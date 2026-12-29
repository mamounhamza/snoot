import { abstractBottle } from "@/domain/bottle";
import { portraitSvg } from "@/domain/bottles";

/** The bottle drawn to resemble the real one, or an abstract bottle for scents people add themselves. */
export const bottleSvg = (slug: string) => portraitSvg(slug) ?? abstractBottle(slug);

export const bottleDataUri = (slug: string) => `data:image/svg+xml,${encodeURIComponent(bottleSvg(slug))}`;
