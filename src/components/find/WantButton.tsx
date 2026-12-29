"use client";

import { setLabelAction } from "@/app/actions";
import { useSave } from "../useSave";

export function WantButton({ slug, name, wanted }: { slug: string; name: string; wanted: boolean }) {
  const { busy, error, save } = useSave();
  if (wanted) return <p className="flex min-h-11 items-center font-semibold">On your want list</p>;
  return (
    <>
      <button type="button" className="btn btn-line" disabled={busy} onClick={() => save(() => setLabelAction(slug, "want"))}>
        Want to try<span className="sr-only"> {name}</span>
      </button>
      {error && <p role="alert" className="mt-2 font-semibold">{error}</p>}
    </>
  );
}
