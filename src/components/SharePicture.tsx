"use client";

import { useEffect, useState } from "react";
import { ErrorNote } from "./Page";

interface Picture { address: string; file: File }

/**
 * One picture to download or share. It is fetched once and kept, because Safari only opens the
 * share menu within a few seconds of a tap, which isn't enough to make the picture first.
 */
export function SharePicture({ address, fileName, width, height, alt }: { address: string; fileName: string; width: number; height: number; alt: string }) {
  const [picture, setPicture] = useState<Picture | null>(null);
  const [failed, setFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stop = new AbortController();
    let made: string | undefined;
    fetch(address, { signal: stop.signal }).then(async (response) => {
      if (!response.ok) throw new Error("No image");
      const file = new File([await response.blob()], fileName, { type: "image/png" });
      if (stop.signal.aborted) return;
      made = URL.createObjectURL(file);
      setPicture({ address: made, file });
    }).catch(() => { if (!stop.signal.aborted) setFailed(true); });
    return () => {
      stop.abort();
      if (made) URL.revokeObjectURL(made);
    };
  }, [address, fileName]);

  if (failed) return <ErrorNote>The image didn’t load. Wait a moment, then reload the page.</ErrorNote>;

  // Most computers can't share a picture. The download does the job there.
  const canShare = picture !== null && Boolean(navigator.canShare?.({ files: [picture.file] }));
  async function share({ file }: Picture) {
    setError(null);
    try {
      await navigator.share({ files: [file] });
    } catch (problem) {
      // Closing the share menu isn't a failure.
      if ((problem as Error).name !== "AbortError") setError("Sharing didn’t work. Download it instead.");
    }
  }

  return (
    <>
      <div className={`overflow-hidden rounded-[14px] border border-line ${picture ? "" : "waiting bg-mist"}`} style={{ aspectRatio: `${width} / ${height}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {picture && <img src={picture.address} width={width} height={height} alt={alt} className="h-auto w-full" />}
      </div>
      <p role="status" className="sr-only">{picture ? "" : "Making your picture"}</p>
      <div className="flex min-h-13 flex-wrap gap-3">
        {picture && <a href={picture.address} download={fileName} className="btn btn-main">Download</a>}
        {picture && canShare && <button type="button" onClick={() => share(picture)} className="btn btn-line">Share</button>}
      </div>
      {error && <ErrorNote>{error}</ErrorNote>}
    </>
  );
}
