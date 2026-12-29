"use client";

import { PosterNote } from "@/components/fragrance/PosterNote";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <PosterNote title="Something broke on our side" bottle="empty-one">
      <p>Your list is safe. Try loading the page again.</p>
      <button type="button" onClick={() => retry()} className="btn btn-main">Try again</button>
    </PosterNote>
  );
}
