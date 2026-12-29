"use client";

import { useState } from "react";
import { authClient } from "./authClient";
import { ErrorNote } from "./Page";

/** Full page loads here on purpose: they clear everything the signed-in pages kept in memory. */
function leave() {
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign("/");
}

export function SignOut() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="grid gap-2">
      <button type="button" className="btn btn-line" onClick={async () => {
        const { error } = await authClient.signOut();
        if (error) setFailed(true);
        else leave();
      }}>Sign out</button>
      {failed && <ErrorNote>That didn’t work. Try again.</ErrorNote>}
    </div>
  );
}

export function DeleteAccount() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { error: problem } = await authClient.deleteUser({ password: String(new FormData(event.currentTarget).get("password")) });
    if (!problem) return leave();
    setError(problem.status === 429 ? "Too many tries. Wait a minute, then try again." : problem.message ?? "That didn’t work. Try again.");
    setBusy(false);
  }

  return (
    <div className="grid gap-4">
      <p className="text-soft">This deletes your collection, rankings, votes, wear log and public page. It can’t be undone. Fragrances you added stay only if they were approved for everyone, without your name.</p>
      {!open ? <div><button type="button" className="btn btn-danger" onClick={() => setOpen(true)}>Delete my account</button></div> : (
        <form onSubmit={submit} className="grid gap-4 rounded-[14px] bg-mist p-5">
          {error && <ErrorNote>{error}</ErrorNote>}
          <label className="grid gap-2"><span className="font-semibold">Enter your password to confirm</span><input name="password" type="password" required autoFocus autoComplete="current-password" className="field" /></label>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={busy} className="btn btn-danger">Delete everything</button>
            <button type="button" className="btn btn-line" onClick={() => setOpen(false)}>Keep my account</button>
          </div>
        </form>
      )}
    </div>
  );
}
