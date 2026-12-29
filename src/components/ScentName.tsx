export interface Scent {
  slug: string;
  name: string;
  brand: string;
  concentration: string | null;
}

export function ScentName({ scent, size = "text-lg", onColor = false }: { scent: Scent; size?: string; onColor?: boolean }) {
  return (
    <span className="block min-w-0">
      <span className={`block font-semibold leading-tight ${size}`}>{scent.name}</span>
      <span className={`block text-sm ${onColor ? "" : "text-soft"}`}>
        {scent.brand}
        {scent.concentration && `, ${scent.concentration}`}
      </span>
    </span>
  );
}
