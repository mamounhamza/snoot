"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { importItemsAction } from "@/app/actions";
import { importProblem, matchListInSlices, splitLines, type ImportLine } from "@/domain/importList";
import { canBeRanked, LABEL_TEXT, LABELS, type Label } from "@/domain/labels";
import { Bottle, Swatch } from "./Bottle";
import { ErrorNote } from "./Page";
import { LabelPicker } from "./Pickers";
import { ScentName, type Scent } from "./ScentName";
import { useSave } from "./useSave";

/** One pasted line that could be added. `slug` is null while nobody has said which scent it is. */
interface Row { line: string; options: Scent[]; slug: string | null; on: boolean; label: Label | null }
interface Review { found: Row[]; unsure: Row[]; missing: string[]; skipped: Scent[] }
interface Done { added: { scent: Scent; label: Label }[]; missing: string[] }

const inside = "mx-auto w-full max-w-6xl px-4 md:px-8";

function sort(lines: ImportLine<Scent>[], have: ReadonlySet<string>): Review {
  const review: Review = { found: [], unsure: [], missing: [], skipped: [] };
  const seen = new Set<string>();
  for (const result of lines) {
    if (result.status === "missing") review.missing.push(result.line);
    else if (result.status === "unsure") review.unsure.push({ line: result.line, options: result.options, slug: null, on: true, label: null });
    else if (!seen.has(result.scent.slug)) {
      // Two spellings of one scent are one bottle on the shelf.
      seen.add(result.scent.slug);
      if (have.has(result.scent.slug)) review.skipped.push(result.scent);
      else review.found.push({ line: result.line, options: [result.scent], slug: result.scent.slug, on: true, label: null });
    }
  }
  return review;
}

/** Everything happens in the browser until the last button, so looking a list up never saves anything. */
export function PasteList({ scents, have }: { scents: Scent[]; have: string[] }) {
  const [text, setText] = useState("");
  const [review, setReview] = useState<Review | null>(null);
  /** How many lines are looked up so far, or null when not looking. */
  const [progress, setProgress] = useState<number | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  // Each step replaces the last one, so the reader and the keyboard start again at its heading.
  const heading = useRef<HTMLHeadingElement>(null);
  const step = done ? "done" : review ? "review" : "paste";
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  if (done) return <Finished done={done} heading={heading} />;
  if (review) {
    return <Check review={review} setReview={setReview} have={have} heading={heading} onBack={() => setReview(null)} onDone={setDone} />;
  }

  const problem = importProblem(text);
  const count = splitLines(text).length;

  async function lookUp(event: React.FormEvent) {
    event.preventDefault();
    if (count === 0 || problem || progress !== null) return;
    setProgress(0);
    const lines = await matchListInSlices(scents, text, setProgress);
    setReview(sort(lines, new Set(have)));
    setProgress(null);
  }

  return (
    <div className="pb-20">
      <header className="bg-[#9bd0f5]">
        <div className={`${inside} flex items-end justify-between gap-4 pt-6 md:pt-10`}>
          <div className="min-w-0 pb-8 md:pb-14">
            <Link href="/add" className="link">Add one instead</Link>
            <h1 ref={heading} tabIndex={-1} className="mt-2 text-6xl outline-none md:text-8xl">Paste your list</h1>
            <p className="mt-6 max-w-md text-lg">Got one in your notes app? Drop it here and skip the typing.</p>
          </div>
          <span aria-hidden="true" className="hidden flex-none items-end md:flex">
            <Bottle slug="lattafa-khamrah-edp" height={230} /><Bottle slug="creed-aventus-edp" height={300} /><Bottle slug="guerlain-shalimar-edp" height={210} className="hidden lg:block" />
          </span>
        </div>
      </header>
      <form className={`${inside} grid max-w-3xl! gap-4 pt-8 md:pt-12`} onSubmit={(event) => void lookUp(event)}>
        <label className="grid gap-2">
          <span className="font-semibold">One scent per line</span>
          <textarea value={text} onChange={(event) => setText(event.target.value)} rows={9} readOnly={progress !== null} autoComplete="off" autoCorrect="off" spellCheck={false}
            aria-describedby="paste-help" aria-invalid={problem !== null} className="field py-4! text-lg!" placeholder={"Dior Sauvage EDT\nKhamrah\nBaccarat Rouge 540"} />
        </label>
        <p id="paste-help" className="text-soft">Adding the brand and the strength helps when names repeat. Nothing is saved until you say so.</p>
        {problem && <ErrorNote>{problem}</ErrorNote>}
        <div><button type="submit" className="btn btn-main" disabled={count === 0 || problem !== null || progress !== null}>{progress !== null ? `Looked up ${progress} of ${count}` : count > 0 && !problem ? `Look up ${scentCount(count)}` : "Look them up"}</button></div>
      </form>
    </div>
  );
}

const scentCount = (count: number) => (count === 1 ? "1 scent" : `${count} scents`);
type HeadingRef = React.RefObject<HTMLHeadingElement | null>;

function Check({ review, setReview, have, heading, onBack, onDone }: {
  review: Review; setReview: (next: Review) => void; have: string[]; heading: HeadingRef; onBack: () => void; onDone: (done: Done) => void;
}) {
  const [labelForAll, setLabelForAll] = useState<Label>("full_bottle");
  const { busy, error, save } = useSave();
  const { found, unsure, missing, skipped } = review;

  const change = (group: "found" | "unsure", index: number, next: Partial<Row>) =>
    setReview({ ...review, [group]: review[group].map((row, at) => (at === index ? { ...row, ...next } : row)) });

  // A Map, because two lines can end up as the same scent. The first one wins.
  const chosen = new Map<string, { scent: Scent; label: Label }>();
  for (const row of [...found, ...unsure]) {
    const scent = row.on && row.options.find(({ slug }) => slug === row.slug);
    if (scent && !have.includes(scent.slug) && !chosen.has(scent.slug)) chosen.set(scent.slug, { scent, label: row.label ?? labelForAll });
  }
  const canAdd = found.length + unsure.length > 0;

  async function add() {
    const saved = await save(() => importItemsAction([...chosen].map(([slug, { label }]) => ({ slug, label }))));
    if (saved) onDone({ added: saved.data.map((slug) => chosen.get(slug)!), missing });
  }

  return (
    <div className="pt-6 md:pt-10">
      <header className={inside}>
        <button type="button" onClick={onBack} className="link">Change the list</button>
        <h1 ref={heading} tabIndex={-1} className="mt-2 text-6xl outline-none md:text-8xl">{title(review)}</h1>
        <p className="mt-6 text-lg">{summary(review)}</p>
        {canAdd && (
          <div className="mt-6 grid gap-3">
            <h2 className="text-2xl md:text-3xl">What are these?</h2>
            <LabelPicker current={labelForAll} onPick={setLabelForAll} disabled={busy} />
            <p className="text-soft">That’s for all of them. Change the odd one out below.</p>
          </div>
        )}
      </header>

      <div className={`${inside} grid gap-14 pb-12 pt-12`}>
        {found.length > 0 && (
          <Group title="Found" count={found.length}>
            <ul className="self-start divide-y divide-line border-y border-line">
              {found.map((row, index) => (
                <li key={row.slug} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:flex-nowrap">
                  <label className="flex min-w-0 flex-1 basis-60 items-center gap-3">
                    <input type="checkbox" checked={row.on} onChange={(event) => change("found", index, { on: event.target.checked })} className="size-6 flex-none" />
                    <Swatch slug={row.slug!} size={64} faded={!row.on} />
                    <ScentName scent={row.options[0]} />
                  </label>
                  {/* Under the name on a phone, at the end of the row when there is space. */}
                  {row.on && <span className="ml-28 sm:ml-auto"><LabelSelect row={row} fallback={labelForAll} name={row.options[0].name} onChange={(label) => change("found", index, { label })} /></span>}
                </li>
              ))}
            </ul>
          </Group>
        )}
        {unsure.length > 0 && (
          <Group title="Which one?" count={unsure.length}>
            <ul className="self-start divide-y divide-line border-y border-line">
              {unsure.map((row, index) => (
                <li key={row.line} className="py-5">
                  <fieldset>
                    <legend className="mb-3 text-lg wrap-anywhere">You wrote <strong className="font-semibold">“{row.line}”</strong></legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {row.options.map((scent) => {
                        const already = have.includes(scent.slug);
                        return (
                          <label key={scent.slug} className={`flex min-h-20 items-center gap-3 rounded-[14px] border-[1.5px] p-1.5 pr-4 ${already ? "border-line" : "border-edge hover:border-ink has-checked:border-ink has-checked:bg-mist"}`}>
                            <Swatch slug={scent.slug} size={64} faded={already} />
                            <span className="min-w-0 flex-1"><ScentName scent={scent} />{already && <span className="text-sm text-leaf">In your collection</span>}</span>
                            <input type="radio" name={`line-${index}`} checked={row.slug === scent.slug} disabled={already} onChange={() => change("unsure", index, { slug: scent.slug })} className="size-5 flex-none" />
                          </label>
                        );
                      })}
                      <label className="flex min-h-14 items-center gap-3 rounded-[14px] border-[1.5px] border-edge px-4 hover:border-ink">
                        <span className="flex-1">{row.options.length === 1 ? "Not this one" : "None of these"}</span>
                        <input type="radio" name={`line-${index}`} checked={row.slug === null} onChange={() => change("unsure", index, { slug: null })} className="size-5 flex-none" />
                      </label>
                    </div>
                    {row.slug && (
                      <div className="mt-3">
                        <LabelSelect row={row} fallback={labelForAll} name={row.options.find(({ slug }) => slug === row.slug)!.name} onChange={(label) => change("unsure", index, { label })} />
                      </div>
                    )}
                  </fieldset>
                </li>
              ))}
            </ul>
          </Group>
        )}
        {missing.length > 0 && <Missing lines={missing} />}
        {skipped.length > 0 && (
          <Group title="Already yours" count={skipped.length}>
            <p className="max-w-prose text-lg md:pt-1">{skipped.map(({ name }) => name).join(", ")}. We’ll leave {skipped.length === 1 ? "it" : "them"} as {skipped.length === 1 ? "it is" : "they are"}.</p>
          </Group>
        )}
      </div>

      {canAdd && (
        // Above the tabs on a phone. A long list shouldn't need scrolling to the end.
        <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-line bg-paper py-3 md:bottom-0">
          <div className={`${inside} grid gap-3 sm:flex sm:items-center`}>
            <button type="button" className="btn btn-main" disabled={busy || chosen.size === 0} onClick={() => void add()}>
              {chosen.size === 0 ? "Nothing picked yet" : `Add ${chosen.size} to my collection`}
            </button>
            {error && <ErrorNote>{error}</ErrorNote>}
          </div>
        </div>
      )}
    </div>
  );
}

function title({ found, unsure, skipped }: Review): string {
  if (found.length > 0) return `${found.length} ready to add`;
  if (unsure.length > 0) return "Help us out here";
  return skipped.length > 0 ? "Nothing new here" : "None of these ring a bell";
}

/** Accounts for every other line, so nobody wonders where the rest of the list went. */
function summary({ unsure, missing, skipped }: Review): string {
  const rest = [
    unsure.length > 0 && `${unsure.length} ${unsure.length === 1 ? "needs" : "need"} a closer look`,
    missing.length > 0 && `${missing.length} ${missing.length === 1 ? "isn’t" : "aren’t"} in our catalog`,
    skipped.length > 0 && `${skipped.length} ${skipped.length === 1 ? "is" : "are"} already in your collection`,
  ].filter(Boolean);
  return rest.length > 0 ? `${rest.join(", ")}.` : "We know every single one.";
}

function Group({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  return (
    <section className="md:grid md:grid-cols-[14rem_1fr] md:gap-8">
      <div className="mb-4"><h2 className="text-3xl">{title}</h2><p className="mt-1 text-soft">{count} {count === 1 ? "line" : "lines"}</p></div>
      {children}
    </section>
  );
}

function LabelSelect({ row, fallback, name, onChange }: { row: Row; fallback: Label; name: string; onChange: (label: Label) => void }) {
  return (
    <select aria-label={`What you have of ${name}`} value={row.label ?? fallback} onChange={(event) => onChange(LABELS.find((label) => label === event.target.value)!)} className="field w-auto!">
      {LABELS.map((label) => <option key={label} value={label}>{LABEL_TEXT[label]}</option>)}
    </select>
  );
}

/** Links open a new tab, because leaving would throw away the rest of the list. */
function Missing({ lines }: { lines: string[] }) {
  return (
    <Group title="Not in our catalog" count={lines.length}>
      <ul className="self-start divide-y divide-line border-y border-line">
        {lines.map((line) => (
          <li key={line} className="flex items-center justify-between gap-4 py-2">
            <span className="min-w-0 text-lg wrap-anywhere">{line}</span>
            <a href={`/submit?name=${encodeURIComponent(line.slice(0, 80))}`} target="_blank" rel="noopener" className="link flex-none">Add it yourself<span className="sr-only">: {line} (opens a new tab)</span></a>
          </li>
        ))}
      </ul>
    </Group>
  );
}

function Finished({ done: { added, missing }, heading }: { done: Done; heading: HeadingRef }) {
  const first = added.find(({ label }) => canBeRanked(label))?.scent;
  return (
    <div className="pb-20">
      <div className="overflow-hidden bg-[#8fd6a4]">
        <div className={`${inside} pt-10 md:pt-16`}>
          <h1 ref={heading} tabIndex={-1} className="text-6xl outline-none md:text-8xl">{added.length === 0 ? "You had them all" : `${added.length} added`}</h1>
          <p className="mt-4 text-lg">{first ? "On your shelf, not ranked yet. Start with the first one." : added.length > 0 ? "Waiting on your want list." : "Nothing changed."}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {first && <Link href={`/rank/${first.slug}`} className="btn btn-main">Rank the first one</Link>}
            <Link href={!first && added.length > 0 ? "/collection?show=want" : "/collection"} className="btn btn-line">See my collection</Link>
          </div>
          <div aria-hidden="true" className="mt-10 flex h-40 items-end gap-4 md:h-56">
            {added.slice(0, 10).map(({ scent }) => <Bottle key={scent.slug} slug={scent.slug} height={220} className="h-full w-auto flex-none" />)}
          </div>
        </div>
      </div>
      {missing.length > 0 && <div className={`${inside} pt-12`}><Missing lines={missing} /></div>}
    </div>
  );
}
