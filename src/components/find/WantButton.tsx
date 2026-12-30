"use client";

import { startTransition, useEffect, useOptimistic, useRef } from "react";
import { addWantAction, undoWantAction } from "@/app/actions";
import { useSave } from "../useSave";

/**
 * Turns into "On your wishlist" with Undo, in the same spot. Both versions are always laid out on
 * top of each other and one is invisible, so the space is reserved and nothing around them moves.
 */
export function WantButton({ slug, name, wanted }: { slug: string; name: string; wanted: boolean }) {
  const { busy, error, save } = useSave();
  // Answers the tap at once, and falls back to the saved state by itself if saving fails.
  const [shown, setShown] = useOptimistic(wanted);
  const add = useRef<HTMLButtonElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const tapped = useRef(false);

  // The tapped button has just disappeared, so keyboard focus moves to the one that took its place.
  // Undo has no transition, because it can't take focus until it is fully visible.
  useEffect(() => {
    if (tapped.current) (shown ? undo : add).current?.focus();
  }, [shown]);

  function change(next: boolean) {
    if (busy) return;
    tapped.current = true;
    startTransition(async () => {
      setShown(next);
      await save(() => (next ? addWantAction(slug) : undoWantAction(slug)));
    });
  }

  return (
    <div>
      <div className="grid items-center justify-items-start">
        <button ref={add} type="button" className={`btn btn-line col-start-1 row-start-1 ${shown ? "invisible" : ""}`} onClick={() => change(true)}>
          Add to wishlist<span className="sr-only">: {name}</span>
        </button>
        <span className={`col-start-1 row-start-1 flex min-h-[50px] flex-wrap items-center gap-x-3 font-semibold transition-none ${shown ? "" : "invisible"}`}>
          On your wishlist
          <button ref={undo} type="button" className="link min-w-11 transition-none" onClick={() => change(false)}>
            Undo<span className="sr-only">, take {name} off your wishlist</span>
          </button>
        </span>
      </div>
      {error && <p role="alert" className="mt-2 font-semibold">{error}</p>}
    </div>
  );
}
