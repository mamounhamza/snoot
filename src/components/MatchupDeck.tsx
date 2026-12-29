"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState, useTransition } from "react";
import { applyVoteAction, voteAction } from "@/app/actions";
import { matchupSlug } from "@/domain/matchup";
import type { RankingOffer } from "@/server/votes";
import { Duel, Notches, type Side } from "./Duel";
import { ErrorNote } from "./Page";
import { OfferNote } from "./OfferNote";
import type { Scent } from "./ScentName";

interface Pair { a: Scent; b: Scent }

export function MatchupDeck({ deck }: { deck: Pair[] }) {
  const router = useRouter();
  const [dealing, startDealing] = useTransition();
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<{ pair: Pair; detail: RankingOffer } | null>(null);
  const saving = useRef<Promise<unknown>>(Promise.resolve());
  const pair = deck[index];

  const pick = useCallback((side: Side) => {
    const [winner, loser] = side === "left" ? [pair.a, pair.b] : [pair.b, pair.a];
    setIndex((current) => current + 1);
    setVotes((current) => current + 1);
    setOffer(null);
    setError(null);
    saving.current = saving.current.then(async () => {
      const result = await voteAction(winner.slug, loser.slug).catch(() => ({ ok: false as const, message: "You seem to be offline." }));
      if (result.ok) {
        if (result.data) setOffer({ pair, detail: result.data });
      } else {
        setVotes((current) => current - 1);
        setError(`${winner.name} vs ${loser.name} wasn't saved. ${result.message}`);
      }
    });
  }, [pair]);

  /** One transition, so the old first pair never flashes before the new deck arrives. */
  const dealAgain = () => startDealing(async () => {
    await saving.current;
    startDealing(() => {
      router.refresh();
      setIndex(0);
      setVotes(0);
      setOffer(null);
    });
  });

  const skip = useCallback(() => setIndex((current) => current + 1), []);

  return (
    <div className="grid gap-4">
      <Notches done={index} total={deck.length} label={`${index} of ${deck.length} matchups done`} />
      {pair ? (
        <Duel key={index} question="Which do you like more?" left={pair.a} right={pair.b} onPick={pick} onTie={skip}>
          <Link href={`/matchups/${matchupSlug(pair.a.slug, pair.b.slug)}`} className="link">See the matchup</Link>
        </Duel>
      ) : (
        <div className="rise grid justify-items-center gap-5 py-12 text-center">
          <h2 className="text-4xl">{votes === 0 ? "That’s all of them" : `${votes} ${votes === 1 ? "vote" : "votes"} cast`}</h2>
          <p className="max-w-sm text-smoke">Your votes count for as long as you own both fragrances.</p>
          <button type="button" onClick={dealAgain} disabled={dealing} className="btn btn-lamp">{dealing ? "Dealing" : "Deal another round"}</button>
        </div>
      )}
      <div aria-live="polite" className="min-h-24">
        {error && <ErrorNote>{error}</ErrorNote>}
        {offer && <OfferNote key={matchupSlug(offer.pair.a.slug, offer.pair.b.slug)} offer={offer.detail} onClose={() => setOffer(null)}
          onAccept={() => applyVoteAction(offer.pair.a.slug, offer.pair.b.slug)} />}
      </div>
    </div>
  );
}
