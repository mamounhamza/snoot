export interface Scent {
  slug: string;
  name: string;
  brand: string;
  concentration: string | null;
}

export function ScentName({ scent, size = "text-lg" }: { scent: Scent; size?: string }) {
  return (
    <span className="block min-w-0">
      <span className={`block font-semibold leading-tight ${size}`}>{scent.name}</span>
      <span className="block text-sm text-smoke">
        {scent.brand}
        {scent.concentration && `, ${scent.concentration}`}
      </span>
    </span>
  );
}
