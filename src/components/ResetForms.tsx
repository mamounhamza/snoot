"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "./authClient";
import { ErrorNote } from "./Page";
import { useChange } from "./useChange";

export function ForgotPassword({ savedAsFile }: { savedAsFile: boolean }) {
  const { busy, error, done, run } = useChange();
  if (done) {
    return (
      <div role="status" className="grid gap-4">
        <h2 className="text-3xl">Check your email</h2>
        <p>If that address has an account, a link is on its way. It works for one hour.</p>
        <p className="text-soft">Nothing after a few minutes? Look in your spam folder, and check that it’s the address you signed up with.</p>
        {savedAsFile && <p className="text-soft">This copy of the site doesn’t send real email. The message is in its data/mail folder.</p>}
        <Link href="/sign-in" className="link">Back to sign in</Link>
      </div>
    );
  }
  return (
    <form className="grid gap-5" onSubmit={(event) => {
      event.preventDefault();
      const email = String(new FormData(event.currentTarget).get("email"));
      void run(() => authClient.requestPasswordReset({ email }));
    }}>
      {error && <ErrorNote>{error}</ErrorNote>}
      <label className="grid gap-2">
        <span className="font-semibold">Email</span>
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <button type="submit" disabled={busy} className="btn btn-main">{busy ? "One moment" : "Send me a link"}</button>
      <p className="text-center text-soft">Remembered it? <Link href="/sign-in" className="link">Sign in</Link></p>
    </form>
  );
}

export function ResetPassword({ token }: { token: string }) {
  const { busy, error, done, run } = useChange();
  const [mismatch, setMismatch] = useState(false);
  if (done) {
    return (
      <div role="status" className="grid gap-4">
        <h2 className="text-3xl">Password changed</h2>
        <p>You’re signed out everywhere. Sign in with your new password.</p>
        <Link href="/sign-in" className="btn btn-main">Sign in</Link>
      </div>
    );
  }
  return (
    <form className="grid gap-5" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const newPassword = String(data.get("next"));
      const different = newPassword !== data.get("again");
      setMismatch(different);
      if (!different) void run(() => authClient.resetPassword({ newPassword, token }));
    }}>
      {mismatch ? <ErrorNote>The two passwords are different.</ErrorNote> : error && (
        <ErrorNote>{/token/i.test(error) ? "This link is too old or was already used. Ask for a new one below." : error}</ErrorNote>
      )}
      <label className="grid gap-2">
        <span className="font-semibold">New password</span>
        <input name="next" type="password" required minLength={10} maxLength={128} autoComplete="new-password" aria-describedby="reset-help" className="field" />
      </label>
      <p id="reset-help" className="-mt-3 text-sm text-soft">At least 10 characters.</p>
      <label className="grid gap-2">
        <span className="font-semibold">Same password again</span>
        <input name="again" type="password" required maxLength={128} autoComplete="new-password" className="field" />
      </label>
      <button type="submit" disabled={busy} className="btn btn-main">{busy ? "One moment" : "Save new password"}</button>
      <p className="text-center"><Link href="/forgot-password" className="link">Send me a new link</Link></p>
    </form>
  );
}
