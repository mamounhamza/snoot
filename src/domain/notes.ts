/**
 * The note vocabulary. Houses describe the same smell in many ways ("Calabrian bergamot",
 * "bergamot zest"), so every note is stored under one plain name. Without that,
 * two fragrances could never be compared.
 */
export const NOTE_GROUPS = {
  citrus: ["bergamot", "lemon", "orange", "blood orange", "mandarin", "grapefruit", "lime", "yuzu", "neroli", "petitgrain", "citron"],
  fruity: ["apple", "pear", "peach", "apricot", "plum", "pineapple", "blackcurrant", "raspberry", "strawberry", "cherry", "lychee", "melon", "watermelon", "mango", "coconut", "fig", "red berries", "blackberry", "pomegranate", "quince", "rhubarb", "dates", "banana", "passion fruit", "tropical fruits"],
  floral: ["rose", "jasmine", "orange blossom", "tuberose", "iris", "violet", "lily of the valley", "ylang-ylang", "peony", "freesia", "magnolia", "gardenia", "geranium", "osmanthus", "heliotrope", "lily", "honeysuckle", "orchid", "carnation", "lotus", "hedione", "mimosa", "cyclamen", "hibiscus", "white flowers"],
  green: ["lavender", "mint", "sage", "rosemary", "basil", "thyme", "artemisia", "juniper", "tea", "green notes", "fern", "violet leaf", "galbanum", "hay", "aldehydes", "tarragon", "cypress", "pine", "fir", "ivy"],
  spicy: ["cinnamon", "cardamom", "black pepper", "pink pepper", "sichuan pepper", "saffron", "nutmeg", "clove", "ginger", "star anise", "cumin", "coriander", "licorice", "spices"],
  sweet: ["vanilla", "caramel", "chocolate", "coffee", "praline", "honey", "tonka bean", "almond", "marshmallow", "sugar", "rum", "cognac", "whisky", "milk", "cream", "hazelnut", "pistachio", "candied fruit"],
  woody: ["sandalwood", "cedar", "vetiver", "patchouli", "oud", "birch", "guaiac wood", "cashmeran", "papyrus", "oakmoss", "moss", "akigalawood", "mahogany", "oak", "driftwood", "woody notes"],
  warm: ["amber", "ambergris", "benzoin", "labdanum", "myrrh", "frankincense", "opoponax", "tolu balsam", "tobacco", "leather", "suede", "styrax", "resins", "smoke", "incense"],
  fresh: ["sea notes", "salt", "water notes", "ozone", "musk", "ambrette", "ambroxan", "iso e super", "castoreum", "civet", "powdery notes", "mineral notes"],
} as const;

export type NoteGroup = keyof typeof NOTE_GROUPS;
export type Note = (typeof NOTE_GROUPS)[NoteGroup][number];

export const NOTE_GROUP_NAMES = Object.keys(NOTE_GROUPS) as NoteGroup[];
export const NOTES = Object.values(NOTE_GROUPS).flat() as Note[];

const groupByNote = new Map<string, NoteGroup>(
  NOTE_GROUP_NAMES.flatMap((group) => NOTE_GROUPS[group].map((note) => [note, group] as const)),
);

export function isNote(text: string): text is Note {
  return groupByNote.has(text);
}

export function groupOf(note: Note): NoteGroup {
  return groupByNote.get(note)!;
}

/** What you smell first, then for hours, then last. Houses that publish no order only fill "heart". */
export interface NotePyramid { top: Note[]; heart: Note[]; base: Note[] }

export const NO_NOTES: NotePyramid = { top: [], heart: [], base: [] };

export function allNotes({ top, heart, base }: NotePyramid): Note[] {
  return [...new Set([...top, ...heart, ...base])];
}

/**
 * How much each note tells you about a fragrance. Bergamot and musk are in almost everything,
 * so sharing them means little. Saffron is rare, so sharing it means a lot.
 * This is "inverse document frequency", the same idea search engines use for rare words.
 */
export function noteWeights(pyramids: readonly NotePyramid[]): (note: Note) => number {
  const seen = new Map<Note, number>();
  for (const pyramid of pyramids) {
    for (const note of allNotes(pyramid)) seen.set(note, (seen.get(note) ?? 0) + 1);
  }
  return (note) => Math.log((pyramids.length + 1) / ((seen.get(note) ?? 0) + 1)) + 1;
}
