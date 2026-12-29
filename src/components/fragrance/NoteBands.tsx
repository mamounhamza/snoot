import Link from "next/link";
import { capitalize } from "@/domain/labels";
import { groupOf, type NotePyramid } from "@/domain/notes";
import { GROUP_COLORS } from "@/domain/palette";

const LAYERS = [["top", "At first"], ["heart", "After an hour"], ["base", "At the end of the day"]] as const;

/** Lines the first column up with the centered text above it, while its color still reaches the screen edge. */
const FIRST_COLUMN = "md:pl-[max(2rem,calc(50vw-34rem))]";

/**
 * Every note as a stripe in the color of its group, in the order you smell them.
 * Neighbors from the same group merge into one block, so a mostly woody scent looks mostly woody.
 * A house that publishes no order fills only "heart", which then runs the full width.
 */
export function NoteBands({ notes }: { notes: NotePyramid }) {
  const layers = LAYERS.filter(([layer]) => notes[layer].length > 0);
  const flat = layers.length === 1;

  return (
    <div className={`flex flex-col gap-y-8 ${flat ? "" : "md:min-h-[540px] md:flex-row"}`}>
      {layers.map(([layer, title], index) => (
        <section key={layer} aria-labelledby={flat ? "notes" : `notes-${layer}`} className="flex flex-1 flex-col">
          {!flat && (
            <h3 id={`notes-${layer}`} className={`px-4 pb-3 text-lg font-semibold ${index === 0 ? FIRST_COLUMN : "md:pl-6"}`}>{title}</h3>
          )}
          <ul className="flex flex-1 flex-col">
            {notes[layer].map((note) => (
              <li key={note} className="flex flex-1">
                <Link href={`/find?love=${encodeURIComponent(note)}`} prefetch={false} style={{ background: GROUP_COLORS[groupOf(note)].field }}
                  className={`group flex min-h-[72px] w-full items-center px-4 font-display text-[2.1rem] leading-none focus-visible:-outline-offset-4 md:min-h-24 md:text-[clamp(1.75rem,3.4vw,3.5rem)] ${index === 0 ? FIRST_COLUMN : "md:pl-6"}`}>
                  <span className="transition-transform group-hover:translate-x-2 motion-reduce:transform-none">{capitalize(note)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
