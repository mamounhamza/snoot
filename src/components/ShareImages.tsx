import { SharePicture } from "./SharePicture";

const FORMATS = [
  { id: "story", title: "Story", width: 1080, height: 1920 },
  { id: "square", title: "Square", width: 1080, height: 1080 },
] as const;

export function ShareImages() {
  return (
    <div className="grid items-start gap-14 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:gap-20">
      {FORMATS.map(({ id, title, width, height }) => (
        <section key={id} aria-labelledby={`${id}-title`} className="grid w-full gap-4">
          <h2 id={`${id}-title`} className="text-3xl">{title}</h2>
          <SharePicture address={`/api/share?format=${id}`} fileName={`my-top-five-${id}.png`} width={width} height={height} alt={`Your top fragrances, ${title.toLowerCase()} size`} />
        </section>
      ))}
    </div>
  );
}
