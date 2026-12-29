import { pricePerMl, sharedNotes, type Priced } from "./dupes";
import { capitalize, SEASONS, SEGMENT_TEXT, type Season, type Segment } from "./labels";
import { allNotes, type Note, type NotePyramid } from "./notes";
import { aboutPrice } from "./price";

export interface OnPaperScent extends Priced {
  concentration: string | null;
  segment: Segment | null;
  families: readonly string[];
  seasons: readonly Season[];
  notes: NotePyramid;
}

export interface Fact { term: string; a: string; b: string }

export interface OnPaper {
  shared: Note[];
  onlyA: Note[];
  onlyB: Note[];
  /** Facts that match say nothing about which to pick, so they shrink to one line. */
  same: string[];
  different: Fact[];
}

export function compareOnPaper(a: OnPaperScent, b: OnPaperScent): OnPaper {
  const shared = sharedNotes(a.notes, b.notes);
  const only = (notes: NotePyramid) => allNotes(notes).filter((note) => !shared.includes(note));
  const describe = (scent: OnPaperScent): [term: string, value: string | null, missing: string][] => {
    const perMl = pricePerMl(scent);
    return [
      ["Strength", scent.concentration, "Not listed"],
      ["Often worn in", list(SEASONS.filter((season) => scent.seasons.includes(season))), "Not listed"],
      ["Scent family", list([...scent.families].sort()), "Not listed"],
      ["Kind of house", scent.segment && SEGMENT_TEXT[scent.segment], "Not listed"],
      ["Price", aboutPrice(scent), "No price yet"],
      ["Per ml", perMl === null ? null : `$${perMl.toFixed(2)}`, "No price yet"],
    ];
  };

  const same: string[] = [];
  const different: Fact[] = [];
  const factsB = describe(b);
  describe(a).forEach(([term, valueA, missing], index) => {
    const valueB = factsB[index][1];
    if (valueA === null && valueB === null) return;
    if (valueA === valueB) same.push(valueA!);
    else if (term !== "Per ml" || (valueA !== null && valueB !== null)) different.push({ term, a: valueA ?? missing, b: valueB ?? missing });
  });
  return { shared, onlyA: only(a.notes), onlyB: only(b.notes), same, different };
}

function list(words: readonly string[]): string | null {
  return words.length === 0 ? null : capitalize(words.join(", "));
}
