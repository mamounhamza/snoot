import type { YearGrid } from "@/domain/wear";
import { fieldOf } from "@/domain/palette";

/** A row per month and a cell per day, in the color of what was worn. Decorative unless it gets a label. */
export function YearQuilt({ grid, label, className = "" }: { grid: YearGrid; label?: string; className?: string }) {
  return (
    <div role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={`grid grid-rows-12 gap-0.5 ${className}`}>
      {grid.map((days, month) => (
        // Always 31 columns, so the days of short months still line up.
        <div key={month} className="grid min-h-0 grid-cols-[repeat(31,minmax(0,1fr))] gap-0.5">
          {days.map((slugs, day) => (
            <span key={day} className="flex bg-mist">
              {slugs.map((slug) => <span key={slug} className="flex-1" style={{ background: fieldOf(slug) }} />)}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
