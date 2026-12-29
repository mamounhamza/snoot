import Link from "next/link";
import { NoteLink } from "@/components/Notes";
import { capitalize } from "@/domain/labels";
import { WALL } from "./examples";
import styles from "./landing.module.css";

const SIZES = {
  big: "font-display text-[2.6rem] leading-none px-2 py-2 md:text-7xl md:px-5 md:py-3",
  medium: "font-display text-2xl leading-none px-1 py-1.5 md:text-4xl md:px-3 md:py-3",
  small: "text-base md:text-lg md:px-1",
};

/** The headline sits in the middle of the wall, as if it were one more thing to pick. */
export function NoteWall() {
  const middle = Math.floor(WALL.length / 2);
  const chips = (part: typeof WALL) => (
    <ul className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2.5">
      {part.map(([note, size]) => (
        <li key={note}><NoteLink note={note}><span className={SIZES[size]}>{capitalize(note)}</span></NoteLink></li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="notes-title" className={`${styles.wall} px-2 py-14 md:px-6 md:py-24`}>
      {chips(WALL.slice(0, middle))}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-2 py-10 text-center md:py-14">
        <h2 id="notes-title" className="text-[3.25rem] leading-[0.95] md:text-8xl">What do you want to smell like?</h2>
        <p className="max-w-md text-balance text-lg">Tap a note you love, or tell us a few and we’ll name some bottles.</p>
        <Link href="/find" className="btn btn-main">Find by notes</Link>
      </div>
      {chips(WALL.slice(middle))}
    </section>
  );
}
