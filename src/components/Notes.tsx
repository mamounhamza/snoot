import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { capitalize } from "@/domain/labels";
import { groupOf, type Note, type NotePyramid } from "@/domain/notes";
import { GROUP_COLORS } from "@/domain/palette";

const colorOf = (note: Note) => ({ "--note": GROUP_COLORS[groupOf(note)].field }) as CSSProperties;

/** A note you can switch on and off. */
export function NoteToggle({ note, on, onClick }: { note: Note; on: boolean; onClick: () => void }) {
  return <button type="button" className="tag note" style={colorOf(note)} aria-pressed={on} onClick={onClick}>{capitalize(note)}</button>;
}

/** A note that leads to everything else that has it. */
export function NoteLink({ note, children }: { note: Note; children?: ReactNode }) {
  return <Link href={`/find?love=${encodeURIComponent(note)}`} prefetch={false} className="tag note" style={colorOf(note)}>{children ?? capitalize(note)}</Link>;
}

/** A note as a plain label, for inside links and small cards. */
export function NoteMark({ note }: { note: Note }) {
  return <span className="inline-block rounded-full px-2.5 py-0.5 text-sm" style={{ background: GROUP_COLORS[groupOf(note)].field }}>{capitalize(note)}</span>;
}

const LAYERS = [["top", "At first"], ["heart", "After an hour"], ["base", "At the end of the day"]] as const;

/** Notes in the order you smell them. A house that publishes no order gets one plain list. */
export function PyramidView({ notes }: { notes: NotePyramid }) {
  const flat = notes.top.length === 0 && notes.base.length === 0;
  const rows = flat ? [["heart", "Notes"]] as const : LAYERS;
  return (
    <dl className="grid gap-5">
      {rows.filter(([layer]) => notes[layer].length > 0).map(([layer, title]) => (
        <div key={layer} className="grid gap-2 md:grid-cols-[11rem_1fr] md:items-start">
          <dt className="font-semibold md:pt-2.5">{title}</dt>
          <dd className="flex flex-wrap gap-2">{notes[layer].map((note) => <NoteLink key={note} note={note} />)}</dd>
        </div>
      ))}
    </dl>
  );
}
