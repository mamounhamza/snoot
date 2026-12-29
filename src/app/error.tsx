"use client";

import { EmptyShelf } from "@/components/Page";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <div className="px-4 py-20">
      <EmptyShelf title="Something broke on our side">
        <p>Your list is safe. Try loading the page again.</p>
        <button type="button" onClick={() => retry()} className="btn btn-main">Try again</button>
      </EmptyShelf>
    </div>
  );
}
