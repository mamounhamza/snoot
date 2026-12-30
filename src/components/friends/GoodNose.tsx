"use client";

import { startTransition, useOptimistic } from "react";
import { goodNoseAction } from "@/app/actions";
import { SnootMark } from "../icons";
import { useSave } from "../useSave";

export function GoodNose({ handle, name, slug, scent, given, count }: { handle: string; name: string; slug: string; scent: string; given: boolean; count: number }) {
  const { busy, error, save } = useSave();
  // Answers the tap at once, and falls back to the saved state by itself if saving fails.
  const [shown, setShown] = useOptimistic({ given, count });
  return (
    <div>
      <button type="button" aria-pressed={shown.given} aria-label={`Good nose, ${name}, for ${scent}`} className="tag pl-2" onClick={() => {
        if (busy) return;
        startTransition(async () => {
          setShown({ given: !shown.given, count: shown.count + (shown.given ? -1 : 1) });
          await save(() => goodNoseAction(handle, slug, !shown.given));
        });
      }}>
        <SnootMark size={28} />Good nose{shown.count > 0 && <span>{shown.count}</span>}
      </button>
      {error && <p role="alert" className="mt-2 font-semibold">{error}</p>}
    </div>
  );
}
