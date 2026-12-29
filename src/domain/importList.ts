import { slugify } from "./matchup";
import { searchFragrances, type Searchable, spellOut } from "./search";

export const MAX_IMPORT_LINES = 200;
export const MAX_IMPORT_CHARACTERS = 20_000;

/** One pasted line. "exact" is safe to add, "unsure" needs the person to pick, "missing" isn't in the catalog. */
export type ImportLine<T> =
  | { status: "exact"; line: string; scent: T }
  | { status: "unsure"; line: string; options: T[] }
  | { status: "missing"; line: string };

const OPTIONS_SHOWN = 5;
/** The longest entry in the catalog has 14 words, brand and strength included. Longer lines are no fragrance, and every extra word makes the search slower. */
const MAX_WORDS = 20;

/** Drops list markers, sizes and the word "by", which say nothing about which scent it is. */
function clean(line: string): string {
  return line
    .replace(/^\s*(?:[-*•·–—]+\s*|\d{1,3}[.)]\s+)/, "")
    .replace(/\b\d+(?:[.,]\d+)?\s*(?:ml|fl\.?\s*oz|oz)\b\.?/gi, " ")
    .replace(/\s+by\s+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** One entry per line, without blanks and repeats. */
export function splitLines(text: string): string[] {
  const seen = new Map<string, string>();
  for (const raw of text.split(/\r?\n/)) {
    const line = clean(raw);
    const key = slugify(line);
    if (key && !seen.has(key)) seen.set(key, line);
  }
  return [...seen.values()];
}

export function importProblem(text: string): string | null {
  if (text.length > MAX_IMPORT_CHARACTERS) return `That’s a lot of text. Paste up to ${MAX_IMPORT_CHARACTERS.toLocaleString("en-US")} characters at a time.`;
  const lines = splitLines(text).length;
  if (lines > MAX_IMPORT_LINES) return `That’s ${lines} scents. Paste up to ${MAX_IMPORT_LINES} at a time.`;
  return null;
}

const wordsOf = (text: string) => slugify(text).split("-").filter(Boolean);

interface Known<T> { scent: T; name: string[]; all: ReadonlySet<string> }

/**
 * Splits every name once, then answers one line at a time, so a page can pause between lines.
 * Like the index of a book, `byWord` leads from a word straight to the scents that have it. A line typed in
 * full only looks at the few scents sharing its rarest word. A misspelled line still searches the whole catalog.
 */
export function createMatcher<T extends Searchable>(scents: readonly T[]): (line: string) => ImportLine<T> {
  const byWord = new Map<string, Known<T>[]>();
  const byFirstWord = new Map<string, Known<T>[]>();
  const file = (index: Map<string, Known<T>[]>, word: string, known: Known<T>) => {
    const list = index.get(word);
    if (list) list.push(known);
    else index.set(word, [known]);
  };
  for (const scent of scents) {
    const name = wordsOf(scent.name);
    const strength = wordsOf(scent.concentration ?? "");
    // "EDP" is typed far more often than the full words.
    const all = new Set([...name, ...wordsOf(scent.brand), ...strength, strength.map((word) => word[0]).join("")]);
    const known = { scent, name, all };
    for (const word of all) file(byWord, word, known);
    if (name.length > 0) file(byFirstWord, name[0], known);
  }

  /** Every word was typed in full and the whole name is there, so "Khamrah" is Khamrah and not Khamrah Qahwa. */
  function exactMatches(typed: readonly string[]): T[] {
    const rarest = typed.map((word) => byWord.get(word) ?? []).reduce((a, b) => (b.length < a.length ? b : a));
    return rarest
      .filter(({ name, all }) => name.every((word) => typed.includes(word)) && typed.every((word) => all.has(word)))
      .map(({ scent }) => scent);
  }

  /** "My old Black Opium" finds nothing because of the extra words, yet a whole name is in there. The longest one wins, so not "Black". */
  function wholeNamesIn(typed: readonly string[]): T[] {
    const inside = [...new Set(typed)].flatMap((word) => byFirstWord.get(word) ?? [])
      .filter(({ name }) => name.join("").length >= 4 && name.every((word) => typed.includes(word)));
    const longest = Math.max(0, ...inside.map(({ name }) => name.length));
    return inside.filter(({ name }) => name.length === longest).map(({ scent }) => scent);
  }

  return (line) => {
    const typed = wordsOf(line);
    if (typed.length === 0 || typed.length > MAX_WORDS) return { status: "missing", line };
    const exact = exactMatches(typed);
    if (exact.length === 1) return { status: "exact", line, scent: exact[0] };
    if (exact.length > 1) return { status: "unsure", line, options: exact.slice(0, OPTIONS_SHOWN) };

    // "YSL Black Opium" is clear once YSL is spelled out. A nickname is still a guess, so the person confirms it.
    const full = wordsOf(spellOut(line));
    const meant = full.length > 0 ? exactMatches(full) : [];
    if (meant.length > 0) return { status: "unsure", line, options: meant.slice(0, OPTIONS_SHOWN) };

    // Typos, half names, or only a brand. The search copes with those, but it can be wrong, so the person decides.
    const close = searchFragrances(scents, line);
    const options = close.length > 0 ? close : wholeNamesIn(typed);
    return options.length > 0 ? { status: "unsure", line, options: options.slice(0, OPTIONS_SHOWN) } : { status: "missing", line };
  };
}

export function matchList<T extends Searchable>(scents: readonly T[], text: string): ImportLine<T>[] {
  return splitLines(text).map(createMatcher(scents));
}

/** Longest stretch of work before the browser gets a turn. Under this, taps and scrolling still feel instant. */
const SLICE_MS = 30;

/**
 * The same answers as matchList, for the page. A misspelled line takes a few hundredths of a second, so 200 of
 * them in one go would freeze the screen. This stops for a moment whenever a slice is used up.
 */
export async function matchListInSlices<T extends Searchable>(scents: readonly T[], text: string, onProgress: (done: number) => void): Promise<ImportLine<T>[]> {
  const match = createMatcher(scents);
  const results: ImportLine<T>[] = [];
  let sliceStart = performance.now();
  for (const line of splitLines(text)) {
    results.push(match(line));
    if (performance.now() - sliceStart < SLICE_MS) continue;
    onProgress(results.length);
    await new Promise((resolve) => setTimeout(resolve, 0));
    sliceStart = performance.now();
  }
  return results;
}
