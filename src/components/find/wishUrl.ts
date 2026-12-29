import { SEASONS, SEGMENTS } from "@/domain/labels";
import { isNote, type Note } from "@/domain/notes";
import type { Wish } from "@/domain/recommend";

const HIGHEST_PRICE = 9999;

/** Anyone can type anything into an address, so every value is checked and unknown ones are dropped. */
export function wishFromParams(params: { get(name: string): string | null }): Wish {
  const notes = (name: string): Note[] => [...new Set((params.get(name) ?? "").split(",").filter(isNote))];
  const oneOf = <T extends string>(options: readonly T[], value: string | null) => options.find((option) => option === value) ?? null;
  const avoid = notes("avoid");
  const max = params.get("max") ?? "";
  return {
    love: notes("love").filter((note) => !avoid.includes(note)),
    avoid,
    season: oneOf(SEASONS, params.get("season")),
    segment: oneOf(SEGMENTS, params.get("house")),
    maxPrice: /^\d{1,4}$/.test(max) && Number(max) > 0 ? Math.min(Number(max), HIGHEST_PRICE) : null,
  };
}

/** Written by hand because URLSearchParams would turn every comma into %2C. */
export function wishToUrl({ love, avoid, season, segment, maxPrice }: Wish): string {
  const list = (notes: Note[]) => notes.map((note) => note.replaceAll(" ", "+")).join(",");
  const parts = [
    love.length > 0 && `love=${list(love)}`,
    avoid.length > 0 && `avoid=${list(avoid)}`,
    season && `season=${season}`,
    maxPrice !== null && `max=${maxPrice}`,
    segment && `house=${segment}`,
  ].filter(Boolean);
  return parts.length > 0 ? `/find?${parts.join("&")}` : "/find";
}
