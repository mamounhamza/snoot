"use client";

import { useState } from "react";
import { ErrorNote } from "./Page";

const FORMATS = [
  { id: "story", title: "Story", width: 1080, height: 1920 },
  { id: "square", title: "Square", width: 1080, height: 1080 },
] as const;

export function ShareImages() {
  return <div className="grid items-start gap-14 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:gap-20">{FORMATS.map((format) => <ShareImage key={format.id} {...format} />)}</div>;
}

function ShareImage({ id, title, width, height }: (typeof FORMATS)[number]) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [error, setError] = useState<string | null>(null);
  const address = `/api/share?format=${id}`;
  const fileName = `my-top-five-${id}.png`;

  /** Opens the phone's own share menu where there is one. Otherwise the download link does the job. */
  async function share() {
    setError(null);
    try {
      const file = new File([await (await fetch(address)).blob()], fileName, { type: "image/png" });
      if (!navigator.canShare?.({ files: [file] })) return setError("This browser can’t share images. Download it instead.");
      await navigator.share({ files: [file] });
    } catch (problem) {
      // Closing the share menu isn't a failure.
      if ((problem as Error).name !== "AbortError") setError("Sharing didn’t work. Download it instead.");
    }
  }

  return (
    <section aria-labelledby={`${id}-title`} className="grid w-full gap-4">
      <h2 id={`${id}-title`} className="text-3xl">{title}</h2>
      {state === "failed" ? <ErrorNote>The image didn’t load. Reload the page to try again.</ErrorNote> : (
        <div className={state === "loading" ? "waiting rounded-[14px] bg-mist" : ""}>
          {/* Private and made on request, so the image optimizer must not store a copy. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={(image) => { if (image?.complete && image.naturalWidth) setState("ready"); }}
            src={address} width={width} height={height} alt={`Your top fragrances, ${title.toLowerCase()} size`} onLoad={() => setState("ready")} onError={() => setState("failed")} className="h-auto w-full rounded-[14px] border border-line" />
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <a href={address} download={fileName} className="btn btn-main">Download</a>
        <button type="button" onClick={share} className="btn btn-line">Share</button>
      </div>
      {error && <ErrorNote>{error}</ErrorNote>}
    </section>
  );
}
