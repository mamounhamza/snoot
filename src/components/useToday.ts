"use client";

import { useSyncExternalStore } from "react";

function localToday(): string {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}

/** Checks again when the page comes back into view, in case it stayed open past midnight. */
function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

/** The date where the person is. Null while the server renders, because the server can't know it. */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, localToday, () => null);
}
