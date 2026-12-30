"use client";

import { clearPassedAction } from "@/app/actions";
import { useSave } from "../useSave";

/** The two answers to a scent someone passed on. Either way it leaves the list. */
export function PassedAnswers({ handle, slug, scent }: { handle: string; slug: string; scent: string }) {
  const { busy, error, save } = useSave();
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} className="btn btn-main" onClick={() => void save(() => clearPassedAction(handle, slug, true))}>Add to wishlist<span className="sr-only">: {scent}</span></button>
        <button type="button" disabled={busy} className="btn btn-line" onClick={() => void save(() => clearPassedAction(handle, slug, false))}>Not for me<span className="sr-only">: {scent}</span></button>
      </div>
      {error && <p role="alert" className="mt-2 font-semibold">{error}</p>}
    </div>
  );
}
