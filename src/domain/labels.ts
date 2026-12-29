export const LABELS = ["full_bottle", "decant", "sample", "tried", "want"] as const;
export type Label = (typeof LABELS)[number];

export const OWNED_LABELS = ["full_bottle", "decant", "sample"] as const satisfies readonly Label[];

export const LABEL_TEXT: Record<Label, string> = {
  full_bottle: "Full bottle",
  decant: "Decant",
  sample: "Sample",
  tried: "Tried it",
  want: "Want to try",
};

export function isOwned(label: Label): boolean {
  return (OWNED_LABELS as readonly Label[]).includes(label);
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
