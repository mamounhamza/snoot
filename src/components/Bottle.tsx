import { BOTTLE_ASPECT, bottleDataUri } from "@/domain/bottle";
import { fieldOf } from "@/domain/palette";

/** Decorative, so it has empty alt text. The name is always written next to it. */
export function Bottle({ slug, height, className = "" }: { slug: string; height: number; className?: string }) {
  return (
    // An inline drawing gains nothing from the image optimizer.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={bottleDataUri(slug)} alt="" width={Math.round(height * BOTTLE_ASPECT)} height={height} className={`max-w-none ${className}`} draggable={false} />
  );
}

/** A small bottle on the color of its scent, for lists. */
export function Swatch({ slug, size = 64, faded = false }: { slug: string; size?: number; faded?: boolean }) {
  return (
    <span className="swatch" style={{ width: size, height: size, background: fieldOf(slug) }}>
      <Bottle slug={slug} height={Math.round(size * 0.86)} className={faded ? "opacity-50" : ""} />
    </span>
  );
}
