"use client";

import { useState } from "react";
import type { ActionResult } from "@/app/actions";
import { REACTION_TEXT } from "@/domain/ranking";
import type { RankingOffer } from "@/server/votes";
import { ErrorNote } from "./Page";
import { useSave } from "./useSave";

/** A vote never changes the list by itself. This asks. */
export function OfferNote({ offer, onAccept, onClose }: {
  offer: RankingOffer; onAccept: () => Promise<ActionResult<void>>; onClose: () => void;
}) {
  const { busy, error, save } = useSave();
  const [moved, setMoved] = useState(false);
  if (moved) return <p className="rounded-[28px] bg-mist px-6 py-5 text-lg font-semibold">{offer.winner} is now just above {offer.loser} on your list.</p>;
  return (
    <div className="rise grid gap-4 rounded-[28px] bg-mist px-6 py-5">
      <p className="text-lg">
        Your list has {offer.loser} above {offer.winner}. Want it to match your vote?
        {offer.joins && ` ${offer.winner} would move to “${REACTION_TEXT[offer.joins]}”.`}
      </p>
      {error && <ErrorNote>{error}</ErrorNote>}
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={busy} className="btn btn-main" onClick={async () => { if (await save(onAccept)) setMoved(true); }}>Update my list</button>
        <button type="button" disabled={busy} className="link px-2" onClick={onClose}>Leave it</button>
      </div>
    </div>
  );
}
