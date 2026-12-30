import { SharePicture } from "../SharePicture";

const FORMATS = [
  { id: "story", title: "Story", height: 1920 },
  { id: "square", title: "Square", height: 1080 },
] as const;

export function YearShare({ year }: { year: number }) {
  return (
    <div className="grid items-start gap-14 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:gap-20">
      {FORMATS.map(({ id, title, height }) => (
        <section key={id} aria-label={title} className="grid gap-4">
          <h3 className="font-display text-3xl leading-none">{title}</h3>
          <SharePicture address={`/api/share?year=${year}&format=${id}`} fileName={`my-${year}-in-scent-${id}.png`} width={1080} height={height} alt={`Your ${year} in scent, ${title.toLowerCase()} size`} />
        </section>
      ))}
    </div>
  );
}
