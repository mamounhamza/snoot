import { BOTTLE_ASPECT } from "@/domain/bottle";
import { fieldOf } from "@/domain/palette";
import { photoOf } from "@/domain/photos";

/** Up to this height a photo's small version is still sharp on a phone screen. */
const SMALL = 100;

/**
 * Decorative, so it has empty alt text. The name is always written next to it.
 * Browsers fetch it only once it comes near the screen. A hero sets "eager" to be fetched first.
 */
export function Bottle({ slug, height, className = "", eager = false }: { slug: string; height: number; className?: string; eager?: boolean }) {
  const size = height <= SMALL && photoOf(slug) ? "?small" : "";
  return (
    // A small vector drawing gains nothing from the image optimizer.
    // Width and height keep its place free, so nothing jumps when a lazy one arrives.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/bottles/${slug}.svg${size}`} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined}
      width={Math.round(height * BOTTLE_ASPECT)} height={height} className={`max-w-none ${className}`} draggable={false} />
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
