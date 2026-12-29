export interface Searchable {
  name: string;
  brand: string;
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

/** Lower is better, null means no match. */
function wordCost(query: string, word: string): number | null {
  if (word === query) return 0;
  if (word.startsWith(query)) return 1;
  if (query.length >= 3 && word.includes(query)) return 2;
  const allowed = allowedTypos(query.length);
  if (allowed === 0) return null;
  // Comparing against a prefix too lets a typo match before the word is finished.
  const distance = Math.min(editDistance(query, word), editDistance(query, word.slice(0, query.length)));
  return distance <= allowed ? 3 + distance : null;
}

/** Every typed word must match some word in the name or brand. Best matches come first. */
export function searchFragrances<T extends Searchable>(items: readonly T[], query: string): T[] {
  const queryWords = normalize(query).split(" ").filter(Boolean);
  if (queryWords.length === 0) return [...items];

  const matches: { item: T; cost: number; order: number }[] = [];
  items.forEach((item, order) => {
    const nameWords = normalize(item.name).split(" ");
    const words = [...nameWords, ...normalize(item.brand).split(" ")];
    let total = 0;
    for (const queryWord of queryWords) {
      const costs = words.map((word) => wordCost(queryWord, word)).filter((cost) => cost !== null);
      if (costs.length === 0) return;
      total += Math.min(...costs);
    }
    // Among equal matches, prefer names the query covers more fully.
    matches.push({ item, cost: total + nameWords.length / 100, order });
  });
  return matches.sort((a, b) => a.cost - b.cost || a.order - b.order).map((match) => match.item);
}
