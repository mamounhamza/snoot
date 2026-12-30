export interface Searchable {
  name: string;
  brand: string;
  concentration?: string | null;
}

/** People type "edt" far more often than the full words. */
function concentrationWords(concentration: string): string {
  const initials = concentration.split(" ").map((word) => word[0]).join("");
  return `${concentration} ${initials}`;
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Edit distance that counts swapped neighbors ("suavage") as one typo. */
export function editDistance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

/** Short words get no typos, or "no" would match half the catalog. */
function allowedTypos(length: number): number {
  if (length <= 3) return 0;
  return length <= 6 ? 1 : 2;
}

const wordCache = new WeakMap<Searchable, { name: string[]; all: string[] }>();

/** Splitting names is the slow part of a search, so each fragrance is split only once. */
function wordsOf(item: Searchable) {
  let words = wordCache.get(item);
  if (!words) {
    const name = normalize(item.name).split(" ");
    const rest = normalize(`${item.brand} ${concentrationWords(item.concentration ?? "")}`).split(" ");
    words = { name, all: [...new Set([...name, ...rest])] };
    wordCache.set(item, words);
  }
  return words;
}

/** Lower is better, null means no match. */
function wordCost(query: string, word: string): number | null {
  if (word === query) return 0;
  if (word.startsWith(query)) return 1;
  if (query.length >= 3 && word.includes(query)) return 2;
  const allowed = allowedTypos(query.length);
  // A length gap is at least that many typos, so most words are ruled out without the slow check.
  if (allowed === 0 || query.length - word.length > allowed) return null;
  // Comparing against a prefix too lets a typo match before the word is finished.
  const distance = Math.min(editDistance(query, word), editDistance(query, word.slice(0, query.length)));
  return distance <= allowed ? 3 + distance : null;
}

/**
 * What fans type instead of the full name. Written the way `normalize` leaves them.
 * No "ch" for Carolina Herrera: results change while people type, and "ch" is usually on its way to "Chanel".
 */
const NICKNAMES = new Map(Object.entries({
  ysl: "yves saint laurent", jpg: "jean paul gaultier", mfk: "maison francis kurkdjian", pdm: "parfums de marly", tf: "tom ford", lv: "louis vuitton",
  ck: "calvin klein", "d g": "dolce gabbana", dg: "dolce gabbana", mmm: "maison margiela", jhag: "juliette has a gun", adp: "acqua di parma",
  vlixer: "velixir", vlixir: "velixir", velixer: "velixir", "blu de": "bleu de", br540: "baccarat rouge 540", bdc: "bleu de chanel", adg: "acqua di gio", git: "green irish tweed", smw: "silver mountain water",
  cdnim: "club de nuit intense man", cdni: "club de nuit intense", cdn: "club de nuit", lveb: "la vie est belle", swy: "stronger with you", lnh: "la nuit de lhomme", lndl: "la nuit de lhomme",
  ofg: "oud for greatness", tdh: "terre dhermes", ck1: "ck one", "one million": "1 million", "paco rabanne": "rabanne",
}));
const LONGEST_NICKNAME = 2;

export function spellOut(text: string): string {
  const words = normalize(text).split(" ");
  const full: string[] = [];
  for (let at = 0; at < words.length; ) {
    let used = 0;
    for (let length = LONGEST_NICKNAME; length > 0 && !used; length--) {
      const meant = NICKNAMES.get(words.slice(at, at + length).join(" "));
      if (meant) { full.push(meant); used = length; }
    }
    if (!used) full.push(words[at]);
    at += used || 1;
  }
  return full.join(" ");
}

/** Every typed word must match some word in the name or brand. Best matches come first. */
export function searchFragrances<T extends Searchable>(items: readonly T[], query: string): T[] {
  const typed = normalize(query);
  if (!typed) return [...items];
  const full = spellOut(typed);
  // "No5", "n5" and "number 5" all mean "No. 5", and "santal33" is missing a space.
  const spaced = full.replace(/\b(?:number|no|n) ?(\d+)\b/g, "no $1").replace(/([a-z]{3,})(\d+)/g, "$1 $2");
  // And "9 pm" is written "9PM".
  const joined = full.replace(/\b(\d+) (?=[a-z])/g, "$1");
  // The first reading that finds something wins, so a nickname never hides a real name.
  for (const reading of new Set([spaced, full, typed, joined])) {
    const found = matching(items, reading.split(" "));
    if (found.length > 0) return found;
  }
  return [];
}

/** "Dupe for Aventus" and "smells like Aventus" typed into a box that already searches for dupes. */
export const withoutDupeWords = (query: string) =>
  normalize(query).replace(/\b(?:(?:dupes?|clones?|copy|alternatives?)(?: (?:for|of|to))?|(?:smells?|something|anything) like|similar to|cheap(?:er)?)\b/g, " ").replace(/\s+/g, " ").trim();

function matching<T extends Searchable>(items: readonly T[], queryWords: readonly string[]): T[] {

  // Brands and words like "eau" repeat all over the catalog, so each different word is compared once.
  const known = queryWords.map(() => new Map<string, number | null>());
  const costOf = (index: number, word: string) => {
    let cost = known[index].get(word);
    if (cost === undefined) known[index].set(word, (cost = wordCost(queryWords[index], word)));
    return cost;
  };

  const matches: { item: T; cost: number; order: number }[] = [];
  items.forEach((item, order) => {
    const words = wordsOf(item);
    let total = 0;
    for (let index = 0; index < queryWords.length; index++) {
      let best = Infinity;
      for (const word of words.all) best = Math.min(best, costOf(index, word) ?? Infinity);
      if (best === Infinity) return;
      total += best;
    }
    // Among equal matches, prefer names the query covers more fully.
    matches.push({ item, cost: total + words.name.length / 100, order });
  });
  return matches.sort((a, b) => a.cost - b.cost || a.order - b.order).map((match) => match.item);
}
