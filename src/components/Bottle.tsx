import { BOTTLE_ASPECT, bottleDataUri } from "@/domain/bottle";

/** Decorative, so it has empty alt text. The name is always written next to it. */
export function Bottle({ slug, height, className = "" }: { slug: string; height: number; className?: string }) {
  return (
    // An inline drawing gains nothing from the image optimizer.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={bottleDataUri(slug)} alt="" width={Math.round(height * BOTTLE_ASPECT)} height={height} className={`max-w-none ${className}`} draggable={false} />
  );
}
