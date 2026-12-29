export const LABELS = ["full_bottle", "decant", "sample", "used_up", "tried", "want"] as const;
export type Label = (typeof LABELS)[number];

/** A used up bottle is history: it keeps its rank and wears, but isn't suggested, compared or voted with. */
export const OWNED_LABELS = ["full_bottle", "decant", "sample"] as const satisfies readonly Label[];

export const LABEL_TEXT: Record<Label, string> = {
  full_bottle: "Full bottle",
  decant: "Decant",
  sample: "Sample",
  used_up: "Used up",
  tried: "Tried it",
  want: "Want to try",
};

export function isOwned(label: Label): boolean {
  return (OWNED_LABELS as readonly Label[]).includes(label);
}

/** Whether someone may have paid for it, so its cost per wear means something. */
export function wasBought(label: Label): boolean {
  return isOwned(label) || label === "used_up";
}

export function canBeRanked(label: Label): boolean {
  return label !== "want";
}

export const SEASONS = ["spring", "summer", "fall", "winter"] as const;
export type Season = (typeof SEASONS)[number];

export const OCCASIONS = ["everyday", "work", "evening", "special"] as const;
export type Occasion = (typeof OCCASIONS)[number];

export const FAMILIES = [
  "amber", "aquatic", "aromatic", "chypre", "citrus", "floral",
  "fruity", "gourmand", "leather", "musk", "oud", "spicy", "woody",
] as const;
export type Family = (typeof FAMILIES)[number];

export const SEGMENTS = ["designer", "niche", "middle_eastern"] as const;
export type Segment = (typeof SEGMENTS)[number];
export const SEGMENT_TEXT: Record<Segment, string> = {
  designer: "Designer",
  niche: "Niche",
  middle_eastern: "Middle Eastern",
};

export const CONCENTRATIONS = [
  "Eau de Cologne", "Eau de Toilette", "Eau de Parfum", "Parfum", "Extrait de Parfum", "Perfume Oil",
] as const;
export type Concentration = (typeof CONCENTRATIONS)[number];

export function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
