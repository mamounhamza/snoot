"use client";

import { useState } from "react";
import { ErrorNote } from "../Page";

const FORMATS = [
  { id: "story", title: "Story", height: 1920 },
  { id: "square", title: "Square", height: 1080 },
] as const;

export function YearShare({ year }: { year: number }) {
  return <div className="grid items-start gap-14 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:gap-20">{FORMATS.map((format) => <YearPicture key={format.id} year={year} {...format} />)}</div>;
}

function YearPicture({ year, id, title, height }: { year: number } & (typeof FORMATS)[number]) {
  const [error, setError] = useState<string | null>(null);
  const address = `/api/share?year=${year}&format=${id}`;
  const fileName = `my-${year}-in-scent-${id}.png`;

  /** Opens the phone's own share menu where there is one. Otherwise the download link does the job. */
  async function share() {
    setError(null);
    try {
      const response = await fetch(address);
      if (!response.ok) throw new Error("No image");
      const file = new File([await response.blob()], fileName, { type: "image/png" });
      if (!navigator.canShare?.({ files: [file] })) return setError("This browser can’t share images. Download it instead.");
      await navigator.share({ files: [file] });
    } catch (problem) {
      // Closing the share menu isn't a failure.
      if ((problem as Error).name !== "AbortError") setError("Sharing didn’t work. Download it instead.");
    }
  }

  return (
    <section aria-label={title} className="grid gap-4">
      <h3 className="font-display text-3xl leading-none">{title}</h3>
      {/* Private and made on request, so the image optimizer must not store a copy. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={address} width={1080} height={height} loading="lazy" alt={`Your ${year} in scent, ${title.toLowerCase()} size`} onError={() => setError("The image didn’t load. Reload the page to try again.")} className="h-auto w-full rounded-[14px] border border-line bg-mist" />
      <div className="flex flex-wrap gap-3">
        <a href={address} download={fileName} className="btn btn-main">Download</a>
        <button type="button" onClick={share} className="btn btn-line">Share</button>
      </div>
      {error && <ErrorNote>{error}</ErrorNote>}
    </section>
  );
}
