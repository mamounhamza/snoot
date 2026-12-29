"use client";

import { useState } from "react";
import type { ActionResult } from "@/app/actions";

/** Runs a server action while tracking whether it's busy and what went wrong. Returns null on failure. */
export function useSave() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save<T>(work: () => Promise<ActionResult<T>>): Promise<{ data: T } | null> {
    setBusy(true);
    setError(null);
    try {
      const result = await work();
      if (result.ok) return { data: result.data };
      setError(result.message);
    } catch {
      setError("You seem to be offline. Try again.");
    } finally {
      setBusy(false);
    }
    return null;
  }

  return { busy, error, save };
}
