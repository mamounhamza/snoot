"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { matchupSlug } from "@/domain/matchup";
import type { Scent } from "./ScentName";

/** Native menus: they group by brand, support typing to jump, and work well on phones. */
export function MatchupPicker({ scents }: { scents: Scent[] }) {
  const router = useRouter();
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const brands = Map.groupBy(scents, (scent) => scent.brand);

  const menu = (label: string, value: string, onChange: (slug: string) => void, taken: string) => (
    <label className="grid gap-2">
      <span className="text-sm text-smoke">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} required className="field">
        <option value="">Choose one</option>
        {[...brands].map(([brand, items]) => (
          <optgroup key={brand} label={brand}>
            {items.map((scent) => <option key={scent.slug} value={scent.slug} disabled={scent.slug === taken}>{scent.name}{scent.concentration && `, ${scent.concentration}`}</option>)}
          </optgroup>
        ))}
      </select>
    </label>
  );

  return (
    <form className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end" onSubmit={(event) => { event.preventDefault(); router.push(`/matchups/${matchupSlug(first, second)}`); }}>
      {menu("First fragrance", first, setFirst, second)}
      {menu("Second fragrance", second, setSecond, first)}
      <button type="submit" className="btn btn-line">Compare</button>
    </form>
  );
}
