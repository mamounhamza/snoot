import Link from "next/link";
import { NoteLink, NoteMark } from "@/components/Notes";
import { notesOrigin } from "@/components/fragrance/words";
import { CLOSENESS_TEXT, pricePerMl } from "@/domain/dupes";
import { matchupSlug } from "@/domain/matchup";
import { allNotes, type Note } from "@/domain/notes";
import { fieldPair } from "@/domain/palette";
import { PRICES_CHECKED } from "@/domain/price";
import type { DupePair } from "@/server/dupes";
import type { Fragrance } from "@/server/fragrances";

/** Everything known about one pair: what it saves, how it differs, its notes, who says so, and what to do next. */
export function PairDetails({ pair, about, action }: { pair: DupePair; about: "original" | "dupe"; action: { href: string; text: string } }) {
  const { original, dupe } = pair;
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-x-20">
      <div className="grid content-start gap-10">
        <div>
          <h3 className="font-display text-4xl leading-none md:text-5xl">{CLOSENESS_TEXT[pair.closeness]}</h3>
          <p className="mt-3 text-lg">{pair.difference ?? "Nobody has told us how they differ. Try it on skin before you commit."}</p>
        </div>
        <CostPerMl pair={pair} />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href={action.href} className="btn btn-main">{action.text}</Link>
          <Link href={`/matchups/${matchupSlug(original.slug, dupe.slug)}`} prefetch={false} className="link">Own both? Vote</Link>
          <Link href={`/fragrances/${pair[about].slug}`} prefetch={false} className="link">About {pair[about].name}</Link>
        </div>
      </div>
      <div className="grid content-start gap-10">
        <NotesCompared pair={pair} />
        <div>
          <h3 className="text-lg font-semibold">Where people compare them</h3>
          <ul className="flex flex-wrap gap-x-6">
            {pair.sources.map((source) => (
              <li key={source}><a href={source} target="_blank" rel="nofollow noopener" className="link">{siteName(source)}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function siteName(url: string): string {
  const { hostname, pathname } = new URL(url);
  const site = hostname.replace(/^www\./, "");
  if (site === "tiktok.com") return "TikTok";
  if (site !== "reddit.com") return site;
  const group = /^\/r\/(\w+)/.exec(pathname)?.[1];
  return group ? `Reddit, r/${group}` : "Reddit";
}

/** Bars whose lengths are the prices per ml. Left out when a price is missing. */
function CostPerMl({ pair: { original, dupe, saving } }: { pair: DupePair }) {
  const [full, less] = [pricePerMl(original), pricePerMl(dupe)];
  if (full === null || less === null) {
    return <p className="text-soft">We don’t have both prices yet, so we can’t say what you’d save.</p>;
  }
  const fields = fieldPair(original.slug, dupe.slug);
  const most = Math.max(full, less);
  return (
    <div>
      <h3 className="font-display text-4xl leading-none md:text-5xl">{saving === null ? "Not cheaper per ml" : `${saving}% less per ml`}</h3>
      <dl className="mt-5 grid gap-4">
        {([[original.name, full], [dupe.name, less]] as const).map(([name, cost], index) => (
          <div key={index}>
            <dt className="text-sm">{name}</dt>
            <dd className="mt-1 flex items-center gap-3">
              <span aria-hidden="true" className="h-12 rounded-[14px]" style={{ width: `${(cost / most) * 78}%`, background: fields[index] }} />
              <span className="font-semibold">${cost.toFixed(2)}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-soft">Worked out from prices we looked up in {PRICES_CHECKED}. Shops differ.</p>
    </div>
  );
}

function NotesCompared({ pair: { original, dupe, shared } }: { pair: DupePair }) {
  const [inOriginal, inDupe] = [allNotes(original.notes), allNotes(dupe.notes)];
  if (inOriginal.length === 0 || inDupe.length === 0) {
    return <p className="text-soft">We don’t have both note lists, so there’s nothing to line up yet.</p>;
  }
  // Some dupes share the original's name.
  const label = ({ brand, name }: Fragrance) => (original.name === dupe.name ? `${brand} ${name}` : name);
  const only = (notes: Note[]) => notes.filter((note) => !shared.includes(note));
  return (
    <div>
      <h3 className="font-display text-4xl leading-none md:text-5xl">{shared.length === 0 ? "No listed notes in common" : `${shared.length} ${shared.length === 1 ? "note" : "notes"} in common`}</h3>
      {shared.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{shared.map((note) => <NoteLink key={note} note={note} />)}</div>}
      <dl className="mt-7 grid grid-cols-2 gap-5">
        {([[label(original), only(inOriginal)], [label(dupe), only(inDupe)]] as const).map(([name, notes], index) => (
          <div key={index}>
            <dt className="font-semibold leading-tight">Only in {name}</dt>
            <dd className="mt-2.5 flex flex-wrap gap-1.5">{notes.length === 0 ? "Nothing" : notes.map((note) => <NoteMark key={note} note={note} />)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-soft">{notesOrigin(original, dupe)} Matching lists don’t promise a matching smell.</p>
    </div>
  );
}
