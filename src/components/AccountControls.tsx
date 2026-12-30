"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "./authClient";
import { saveTalk } from "./nez/talkStore";
import { ErrorNote } from "./Page";

/** Full page loads here on purpose: they clear everything the signed-in pages kept in memory. */
function leave() {
  // The next person on a shared computer shouldn't see what was asked.
  saveTalk([]);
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

interface Problem { status: number; message?: string }
const explain = ({ status, message }: Problem) => (status === 429 ? "Too many tries. Wait a minute, then try again." : message ?? "That didn’t work. Try again.");

/** Runs one account change and says how it went, right where the button is. */
function useChange() {
  const [state, setState] = useState<{ busy: boolean; error: string | null; done: boolean }>({ busy: false, error: null, done: false });
  async function run(change: () => Promise<{ error: Problem | null }>) {
    setState({ busy: true, error: null, done: false });
    const { error } = await change().catch(() => ({ error: { status: 0, message: "No connection. Try again in a moment." } }));
    setState({ busy: false, error: error && explain(error), done: !error });
    return !error;
  }
  return { ...state, run };
}

export function ChangeName({ name }: { name: string }) {
  const router = useRouter();
  const { busy, error, done, run } = useChange();
  return (
    <form className="grid gap-3" onSubmit={async (event) => {
      event.preventDefault();
      const next = String(new FormData(event.currentTarget).get("name"));
      if (await run(() => authClient.updateUser({ name: next }))) router.refresh();
    }}>
      {error && <ErrorNote>{error}</ErrorNote>}
      <label className="grid gap-2"><span className="font-semibold">Name</span><input name="name" defaultValue={name} required maxLength={40} autoComplete="name" className="field max-w-md" /></label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={busy} className="btn btn-line">Save name</button>
        <p role="status" className="font-semibold text-leaf">{done && "Name saved"}</p>
      </div>
    </form>
  );
}

export function ChangePassword({ email }: { email: string }) {
  const { busy, error, done, run } = useChange();
  return (
    <form className="grid gap-3" onSubmit={async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const changed = await run(() => authClient.changePassword({
        currentPassword: String(data.get("current")), newPassword: String(data.get("next")),
        // If someone else knew the old password, this puts them out.
        revokeOtherSessions: true,
      }));
      if (changed) form.reset();
    }}>
      {error && <ErrorNote>{error}</ErrorNote>}
      {/* Tells a password manager which login to update. */}
      <input type="text" name="username" value={email} readOnly autoComplete="username" hidden />
      <label className="grid gap-2"><span className="font-semibold">Current password</span><input name="current" type="password" required autoComplete="current-password" className="field max-w-md" /></label>
      <label className="grid gap-2"><span className="font-semibold">New password</span><input name="next" type="password" required minLength={10} maxLength={128} autoComplete="new-password" aria-describedby="new-password-help" className="field max-w-md" /></label>
      <p id="new-password-help" className="text-sm text-soft">At least 10 characters. Your other devices get signed out.</p>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={busy} className="btn btn-line">Change password</button>
        <p role="status" className="font-semibold text-leaf">{done && "Password changed"}</p>
      </div>
    </form>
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
    setError(explain(problem));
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
