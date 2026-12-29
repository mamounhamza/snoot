/** After one or two wears the number is mostly the price again, which says nothing. */
export const COST_MINIMUM_WEARS = 3;

export type CostPerWear =
  | { status: "ready"; each: string; wears: number }
  | { status: "waiting"; needsPrice: boolean; wearsLeft: number };

/** Uses only the price the person typed in, never the catalog's. No currency is stored, so the number has no symbol. */
export function costPerWear(pricePaidCents: number | null, wears: number): CostPerWear {
  if (pricePaidCents === null || wears < COST_MINIMUM_WEARS) {
    return { status: "waiting", needsPrice: pricePaidCents === null, wearsLeft: Math.max(0, COST_MINIMUM_WEARS - wears) };
  }
  return { status: "ready", each: (pricePaidCents / 100 / wears).toFixed(2), wears };
}

/** One line that names exactly what is missing. */
export function whatIsMissing({ needsPrice, wearsLeft }: Extract<CostPerWear, { status: "waiting" }>): string {
  const wears = wearsLeft === 1 ? "1 more wear" : `${wearsLeft} more wears`;
  const steps = [needsPrice && "add the price you paid", wearsLeft > 0 && `log ${wears}`].filter(Boolean).join(" and ");
  return `${steps.charAt(0).toUpperCase()}${steps.slice(1)} to see what each wear costs you.`;
}
