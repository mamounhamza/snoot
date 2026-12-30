"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type KeyboardEvent } from "react";
import { askNezAction } from "@/app/ask/actions";
import { MAX_TURNS, MAX_WORDS, type BasicReason, type NezPick } from "@/domain/nez";
import { fieldOf } from "@/domain/palette";
import { PRICES_CHECKED } from "@/domain/price";
import { Bottle } from "../Bottle";
import { DiscoverTabs } from "../Navigation";
import { NezFace } from "./NezFace";
import { STARTERS } from "./starters";
import { emptyTalk, readTalk, saveTalk, watchTalk } from "./talkStore";

const FOLLOW_UPS = ["Cheaper, please", "Less sweet", "Show me others"];

/** "off" says nothing here, because the note at the bottom of the page covers it. */
const BASIC_NOTE: Record<Exclude<BasicReason, "off">, string> = {
  guest: "This was the simple Nez, who only matches notes.",
  trouble: "The AI didn’t answer, so this one is matched on notes only.",
};

/** `say` fills in the first question without asking it, so opening a link never costs an AI answer. */
export function NezTalk({ live, signedIn, say = "" }: { live: boolean; signedIn: boolean; say?: string }) {
  const talk = useSyncExternalStore(watchTalk, readTalk, emptyTalk);
  const [text, setText] = useState(say);
  const [asking, setAsking] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const newest = useRef<HTMLLIElement>(null);
  const [answered, setAnswered] = useState(0);
  const started = talk.length > 0 || asking !== null;
  const full = talk.length >= MAX_TURNS;

  // Bring a fresh answer into view and move the reading position there, but not when an old talk is reopened.
  useEffect(() => {
    if (answered > 0) newest.current?.focus();
  }, [answered]);

  async function ask(words: string) {
    const said = words.trim();
    if (!said || asking) return;
    setAsking(said);
    setError(null);
    try {
      const result = await askNezAction({ said, before: talk.map((turn) => ({ said: turn.said, picks: turn.answer.picks.map((pick) => pick.slug) })) });
      if (result.ok) {
        saveTalk([...talk, { said, answer: result.data }]);
        setText("");
        setAnswered((count) => count + 1);
      } else {
        setText(said);
        setError(result.message);
      }
    } catch {
      setText(said);
      setError("No connection. Try again in a moment.");
    } finally {
      setAsking(null);
    }
  }

  return (
    <div className="pb-20">
      <div className="bg-[#ff9d7a]">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-5 md:px-8 md:pb-12 md:pt-8">
          <DiscoverTabs />
          <div className={`flex items-center gap-5 md:gap-8 ${started ? "" : "pb-2 pt-2 md:pt-6"}`}>
            <span className="flex-none"><NezFace size={started ? 72 : 104} thinking={asking !== null} /></span>
            <h1 className={started ? "text-4xl md:text-5xl" : "text-[clamp(2.75rem,13vw,3.5rem)] md:text-8xl"}>{started ? "Nez" : "Tell Nez the vibe"}</h1>
          </div>
          {!started && (
            <>
              <p className="mt-5 max-w-xl text-lg md:text-xl">A mood, a memory, a person, a budget. Nez picks up to three perfumes that fit and tells you why.</p>
              <div className="mt-6"><AskBox text={text} setText={setText} onAsk={ask} busy={asking !== null} label="What are you after?" /></div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {STARTERS.map((starter) => <li key={starter}><button type="button" className="tag text-left" onClick={() => ask(starter)}>{starter}</button></li>)}
              </ul>
            </>
          )}
        </div>
      </div>

      {started && (
        <ol aria-label="Your talk with Nez">
          {talk.map((turn, index) => (
            <li key={index} ref={index === talk.length - 1 ? newest : undefined} tabIndex={-1} className="scroll-mt-4 outline-none">
              <div className="mx-auto max-w-6xl px-4 pb-6 pt-10 md:px-8 md:pt-14">
                <p className="text-soft"><span className="font-semibold text-ink">You:</span> {turn.said}</p>
                <p className="mt-4 max-w-4xl font-display text-3xl leading-[1.12] md:text-5xl md:leading-[1.08]">{turn.answer.reply}</p>
                {turn.answer.reason && turn.answer.reason !== "off" && (
                  <p className="mt-3 text-soft">
                    {BASIC_NOTE[turn.answer.reason]}{" "}
                    {turn.answer.reason === "guest" && <Link href="/sign-in" className="link">Sign in to talk to the AI</Link>}
                  </p>
                )}
              </div>
              {turn.answer.picks.length > 0 && <Picks picks={turn.answer.picks} />}
            </li>
          ))}
        </ol>
      )}

      <div role="status" className={asking ? "mx-auto max-w-6xl px-4 pt-10 md:px-8 md:pt-14" : "sr-only"}>
        {asking && <><p className="text-soft"><span className="font-semibold text-ink">You:</span> {asking}</p><p className="waiting mt-4 font-display text-3xl md:text-5xl">Sniffing around…</p></>}
      </div>

      <div className="mx-auto max-w-6xl px-4 md:px-8">
        {error && <p role="alert" className="mt-6 font-semibold text-alarm">{error}</p>}
        {started && !asking && (
          <div className="mt-10">
            {full ? <p className="text-lg">We’ve covered a lot. Start a new talk and I’ll have a clear nose.</p> : (
              <>
                <AskBox text={text} setText={setText} onAsk={ask} busy={false} label="Not quite? Tell Nez" outlined />
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {FOLLOW_UPS.map((words) => <button key={words} type="button" className="tag" onClick={() => ask(words)}>{words}</button>)}
                </div>
              </>
            )}
            <button type="button" className={full ? "btn btn-main mt-4" : "link mt-3"} onClick={() => { saveTalk([]); setText(""); setError(null); }}>Start a new talk</button>
          </div>
        )}
        <p className="mt-10 max-w-prose text-sm text-soft">
          {live && signedIn && "Nez is an AI, run by Claude. What you type here is sent to Anthropic, without your name or your shelf, so leave personal details out. "}
          {live && !signedIn && "With an account, Nez is an AI run by Claude. As a guest you get simple note matching, and nothing you type leaves this site. "}
          {live ? "Nez goes by listed notes, some of them unchecked, and hasn’t smelled a thing." : "Nez isn’t an AI. It matches your words to listed notes, and some of those lists are unchecked."} Prices are rough and were checked in {PRICES_CHECKED}.
        </p>
      </div>
    </div>
  );
}

function AskBox({ text, setText, onAsk, busy, label, outlined = false }: {
  text: string; setText: (text: string) => void; onAsk: (text: string) => void; busy: boolean; label: string; outlined?: boolean;
}) {
  const id = useId();
  const submit = (event: FormEvent) => { event.preventDefault(); onAsk(text); };
  // Enter sends, as in any chat. Shift and Enter makes a new line.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); onAsk(text); }
  };
  return (
    <form onSubmit={submit} className={`rounded-[28px] bg-paper p-5 has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-offset-3 has-[textarea:focus-visible]:outline-ink md:p-7 ${outlined ? "border-[1.5px] border-ink" : ""}`}>
      <label htmlFor={id} className="font-semibold">{label}</label>
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <textarea id={id} value={text} onChange={(event) => setText(event.target.value)} onKeyDown={onKeyDown} rows={1} maxLength={MAX_WORDS} autoComplete="off"
          placeholder="Rainy bookshop, old paper, a bit of whisky" enterKeyHint="send"
          className="mt-2 block min-h-18 w-full flex-1 md:min-h-14 resize-none field-sizing-content bg-transparent text-2xl font-semibold leading-snug outline-none placeholder:font-normal placeholder:text-soft md:text-3xl" />
        <button type="submit" className="btn btn-main flex-none" disabled={busy || !text.trim()}>Ask Nez</button>
      </div>
    </form>
  );
}

function Picks({ picks }: { picks: NezPick[] }) {
  return (
    <ul className={`grid gap-1.5 ${picks.length === 3 ? "md:grid-cols-3" : picks.length === 2 ? "md:grid-cols-2" : ""}`}>
      {picks.map((pick) => (
        <li key={pick.slug}>
          <article className="tile rise relative flex h-full gap-3 overflow-hidden px-4 pt-6 md:min-h-[560px] md:flex-col md:justify-between md:px-8 md:pt-8" style={{ background: fieldOf(pick.slug) }}>
            <div className="min-w-0 flex-1 pb-6 md:flex-none md:pb-0">
              <h2 className="text-[2rem] md:text-5xl">
                <Link href={`/fragrances/${pick.slug}`} prefetch={false} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-6 focus-visible:after:outline-ink">{pick.name}</Link>
              </h2>
              <p className="mt-2">{pick.brand}{pick.priceUsd !== null && `, about $${pick.priceUsd}`}</p>
              <p className="mt-3 font-semibold leading-snug md:text-lg">{pick.why}</p>
            </div>
            <span className="flex w-32 flex-none items-end justify-center self-end md:w-auto md:self-center"><Bottle slug={pick.slug} height={300} className="stage h-[170px] w-auto md:h-[300px]" /></span>
          </article>
        </li>
      ))}
    </ul>
  );
}
