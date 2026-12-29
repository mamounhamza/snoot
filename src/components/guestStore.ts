"use client";

import { useSyncExternalStore } from "react";
import { guestGroups, NO_PROGRESS, type GuestProgress } from "@/domain/guest";

const KEY = "guest-progress";
const CHANGED = "guest-progress-changed";

let cachedText: string | null = null;
let cached: GuestProgress = NO_PROGRESS;

function read(): GuestProgress {
  const text = localStorage.getItem(KEY);
  if (text === cachedText) return cached;
  cachedText = text;
  try {
    const parsed = JSON.parse(text ?? "null") as GuestProgress | null;
    if (parsed) guestGroups(parsed.done);
    cached = parsed ?? NO_PROGRESS;
  } catch {
    // Saved by an older version or edited by hand. Starting over beats crashing.
    cached = NO_PROGRESS;
  }
  return cached;
}

export function saveGuest(progress: GuestProgress | null) {
  if (progress) localStorage.setItem(KEY, JSON.stringify(progress));
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Null while the server renders, because only the browser knows the saved progress. */
export function useGuest(): GuestProgress | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
