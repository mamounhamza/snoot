import type { Scent } from "@/components/ScentName";
import type { Priced } from "@/domain/dupes";
import { ScentTile } from "./ScentTile";

/**
 * One big tile and eight small ones fill whole rows at 2, 4 and 6 columns, so the wall never has holes.
 * The big one switches sides in every second set.
 */
const SET = 9;
export const WALL_PAGE = SET * 4;
const isBig = (index: number) => index % SET === (Math.floor(index / SET) % 2 === 0 ? 0 : 4);

/** Too few for a set: the columns, and how wide the first tile must be to leave no hole. */
const FEW: Record<number, [columns: string, first: string]> = {
  1: ["grid-cols-1", ""], 2: ["grid-cols-2", ""], 3: ["grid-cols-2 md:grid-cols-3", "col-span-2 md:col-span-1"],
  4: ["grid-cols-2 md:grid-cols-4", ""], 5: ["grid-cols-2 md:grid-cols-3", "col-span-2"], 6: ["grid-cols-2 md:grid-cols-3", ""],
  7: ["grid-cols-2 md:grid-cols-4", "col-span-2"], 8: ["grid-cols-2 md:grid-cols-4", ""],
};

/** "sameColor" adds thin gaps, which on a wall of one color show which name belongs to which bottle. */
export function ScentWall({ scents, sameColor = false }: { scents: (Scent & Priced)[]; sameColor?: boolean }) {
  const fullSets = Math.floor(scents.length / SET) * SET;
  const [columns, first] = FEW[scents.length] ?? ["grid-cols-2 md:grid-cols-4 lg:grid-cols-6", ""];
  const spanOf = (index: number) => {
    if (fullSets === 0) return index === 0 ? first : "";
    if (index < fullSets) return isBig(index) ? "col-span-2 md:row-span-2" : "";
    // On a phone the last tile takes the whole row when it would stand there alone.
    return index === scents.length - 1 && (scents.length - fullSets) % 2 === 1 ? "max-md:col-span-2" : "";
  };
  return (
    <ul className={`grid ${columns} ${sameColor ? "gap-1" : ""}`}>
      {scents.map((scent, index) => (
        <li key={scent.slug} className={spanOf(index)}>
          <ScentTile scent={scent} big={index < fullSets ? isBig(index) : scents.length <= 2} travels />
        </li>
      ))}
    </ul>
  );
}
