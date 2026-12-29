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

/** Every typed word must match some word in the name or brand. Best matches come first. */
export function searchFragrances<T extends Searchable>(items: readonly T[], query: string): T[] {
  const queryWords = normalize(query).split(" ").filter(Boolean);
  if (queryWords.length === 0) return [...items];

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
