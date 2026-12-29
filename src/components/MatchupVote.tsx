"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { applyVoteAction, voteAction } from "@/app/actions";
import type { RankingOffer } from "@/server/votes";
import { Duel, type Side } from "./Duel";
import { OfferNote } from "./OfferNote";
import { ErrorNote } from "./Page";
import type { Scent } from "./ScentName";

export function MatchupVote({ a, b, signedIn, missing, startVote }: {
  a: Scent; b: Scent; signedIn: boolean; missing: Scent[]; startVote: Side | null;
}) {
  const router = useRouter();
  const [vote, setVote] = useState(startVote);
  const [attempt, setAttempt] = useState(0);
  const [offer, setOffer] = useState<RankingOffer | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canVote = signedIn && missing.length === 0;

  const pick = useCallback(async (side: Side) => {
    setAttempt((current) => current + 1);
    setError(null);
    setOffer(null);
    if (!canVote) return setNote("vote");
    const before = vote;
    setVote(side);
    const [winner, loser] = side === "left" ? [a, b] : [b, a];
    const result = await voteAction(winner.slug, loser.slug).catch(() => ({ ok: false as const, message: "You seem to be offline. Try again." }));
    if (!result.ok) {
      setVote(before);
      return setError(result.message);
    }
    setNote("saved");
    setOffer(result.data);
    router.refresh();
  }, [a, b, canVote, router, vote]);

  return (
    <div>
      <Duel key={attempt} question="Which do you like more?" left={a} right={b} current={vote} onPick={pick} />
      <div aria-live="polite" className="mx-auto mt-5 grid max-w-3xl justify-items-center gap-3 px-4 text-center text-lg">
        {error && <ErrorNote>{error}</ErrorNote>}
        {canVote ? (
          <p className="text-soft">{note === "saved" ? "Vote saved. You can change it any time." : vote ? "You’ve voted. Tap the other one to change it." : "You own both, so your vote counts."}</p>
        ) : signedIn ? (
          <>
            <p className={note ? "font-semibold" : "text-soft"}>Only owners vote. You haven’t marked {missing.map((scent) => scent.name).join(" or ")} as owned.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {missing.map((scent) => <Link key={scent.slug} href={`/collection/${scent.slug}`} className="btn btn-line">I own {scent.name}</Link>)}
            </div>
          </>
        ) : (
          <>
            <p className={note ? "font-semibold" : "text-soft"}>Own both? Sign in and your vote counts.</p>
            <Link href="/sign-up" className="btn btn-main">Create an account</Link>
          </>
        )}
        {offer && <div className="w-full text-left"><OfferNote offer={offer} onClose={() => setOffer(null)} onAccept={() => applyVoteAction(a.slug, b.slug)} /></div>}
      </div>
    </div>
  );
}
