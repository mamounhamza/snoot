"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "./authClient";
import { saveTalk } from "./nez/talkStore";
import { ErrorNote } from "./Page";
import { explain, useChange } from "./useChange";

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

export function ChangeEmail({ email, confirmed }: { email: string; confirmed: boolean }) {
  const router = useRouter();
  const change = useChange();
  const resend = useChange();
  const [sentTo, setSentTo] = useState("");
  return (
    <div className="grid gap-6">
      {confirmed ? <p className="text-soft"><span className="wrap-anywhere">{email}</span> is confirmed.</p> : (
        <div className="grid gap-3 rounded-[14px] bg-mist p-5">
          <p><strong>Your email isn’t confirmed yet.</strong> Open the link we sent to <span className="wrap-anywhere">{email}</span>, so you can always get back in.</p>
          {resend.error && <ErrorNote>{resend.error}</ErrorNote>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" disabled={resend.busy} className="btn btn-line" onClick={() => void resend.run(() => authClient.sendVerificationEmail({ email, callbackURL: "/email-confirmed" }))}>Send it again</button>
            <p role="status" className="font-semibold text-leaf">{resend.done && "On its way. Check spam too."}</p>
          </div>
        </div>
      )}
      <form className="grid gap-3" onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const newEmail = String(new FormData(form).get("email"));
        if (!await change.run(() => authClient.changeEmail({ newEmail, callbackURL: "/email-confirmed" }))) return;
        setSentTo(confirmed ? email : newEmail);
        form.reset();
        router.refresh();
      }}>
        {change.error && <ErrorNote>{change.error}</ErrorNote>}
        <label className="grid gap-2"><span className="font-semibold">New email</span><input name="email" type="email" required autoComplete="email" className="field max-w-md" /></label>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={change.busy} className="btn btn-line">Change email</button>
          <p role="status" className="break-words font-semibold text-leaf">{change.done && `Check ${sentTo} for a link`}</p>
        </div>
      </form>
    </div>
  );
}

export function SignOutOthers() {
  const router = useRouter();
  const { busy, error, run } = useChange();
  return (
    <div className="grid justify-items-start gap-3">
      {error && <ErrorNote>{error}</ErrorNote>}
      <button type="button" disabled={busy} className="btn btn-line" onClick={async () => {
        if (await run(() => authClient.revokeOtherSessions())) router.refresh();
      }}>Sign out everywhere else</button>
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
