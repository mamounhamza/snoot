"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { Wish } from "@/domain/recommend";
import { wishFromParams, wishToUrl } from "./wishUrl";

/**
 * The address bar is the only place the wish is kept, so links and the back button just work.
 * Changing it this way updates the page without asking the server again.
 */
export function useWish() {
  const params = useSearchParams();
  const wish = useMemo(() => wishFromParams(params), [params]);

  /** Taps get their own step in the history. Typing doesn't, or going back would undo it letter by letter. */
  function change(next: (now: Wish) => Wish, step: "new step" | "same step" = "new step") {
    // Read at the moment of the change, because a delayed one may run after a newer one.
    const now = wishFromParams(new URLSearchParams(window.location.search));
    const url = wishToUrl(next(now));
    if (url === wishToUrl(now)) return;
    if (step === "new step") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  }
  return { wish, change };
}
