import { fieldPair } from "@/domain/palette";

export const HALF_LEFT = "px-4 md:pl-[max(2rem,calc(50vw-34rem))] md:pr-8";
export const HALF_RIGHT = "px-4 md:pl-8 md:pr-[max(2rem,calc(50vw-34rem))]";

/**
 * Both names on their colors, stuck to the top while the details scroll under it.
 * Hidden from screen readers, because everything below it names the scent itself.
 */
export function NameBar({ a, b, className = "" }: { a: { slug: string; name: string }; b: { slug: string; name: string }; className?: string }) {
  const fields = fieldPair(a.slug, b.slug);
  return (
    <div aria-hidden="true" className={`sticky top-0 flex ${className}`}>
      {[a, b].map(({ slug, name }, index) => (
        <p key={slug} style={{ background: fields[index] }} className={`flex h-14 min-w-0 flex-1 items-center font-semibold md:text-lg ${index === 0 ? HALF_LEFT : HALF_RIGHT}`}>
          <span className="line-clamp-2 leading-tight">{name}</span>
        </p>
      ))}
    </div>
  );
}
