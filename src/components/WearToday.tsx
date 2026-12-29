"use client";

import { logWearAction, removeWearAction } from "@/app/actions";
import { WearIcon } from "./icons";
import { ErrorNote } from "./Page";
import { useSave } from "./useSave";
import { useToday } from "./useToday";

/** One tap to log, one more to take it back. */
export function WearToday({ slug, days }: { slug: string; days: string[] }) {
  const today = useToday();
  const { busy, error, save } = useSave();
  const worn = today !== null && days.includes(today);
  return (
    <div className="grid justify-items-start gap-3">
      <button type="button" aria-pressed={worn} disabled={busy || !today} className={`btn ${worn ? "border-[1.5px] border-patina text-patina" : "btn-line"}`}
        onClick={() => today && void save(() => (worn ? removeWearAction(slug, today) : logWearAction(slug, today)))}>
        <WearIcon size={20} />
        {worn ? "Worn today" : "Wore this today"}
      </button>
      {error && <ErrorNote>{error}</ErrorNote>}
    </div>
  );
}
