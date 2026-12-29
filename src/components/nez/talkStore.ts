import type { NezAnswer } from "@/domain/nez";

export interface Turn { said: string; answer: NezAnswer }

/**
 * Keeps the talk while the tab is open, so opening a perfume and coming back doesn't lose it.
 * It stays in this browser tab and is gone when the tab closes.
 */
const KEY = "nez-talk";
const NOTHING: Turn[] = [];
let talk: Turn[] | null = null;
const listeners = new Set<() => void>();

function load(): Turn[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) && saved.every((turn) => typeof turn?.said === "string" && Array.isArray(turn?.answer?.picks)) ? saved : NOTHING;
  } catch {
    return NOTHING;
  }
}

export const readTalk = () => (talk ??= load());
export const emptyTalk = () => NOTHING;

export function saveTalk(next: Turn[]) {
  talk = next;
  // Private windows can refuse storage. The talk then lives until the page is reloaded.
  try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((listener) => listener());
}

export function watchTalk(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
