"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "./authClient";
import { ErrorNote } from "./Page";

export function AuthForm({ mode }: { mode: "sign-up" | "sign-in" }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const isNew = mode === "sign-up";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setBusy(true);
    setError(null);
    const { error: problem } = isNew
      ? await authClient.signUp.email({ name: String(form.get("name")), email, password })
      : await authClient.signIn.email({ email, password });
    if (problem) {
      setError(problem.status === 429 ? "Too many tries. Wait a minute, then try again." : problem.message ?? "That didn’t work. Check your connection and try again.");
      setBusy(false);
      return;
    }
    router.push("/collection");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      {error && <ErrorNote>{error}</ErrorNote>}
      {isNew && (
        <label className="grid gap-2">
          <span className="font-semibold">Name</span>
          <input name="name" required maxLength={40} autoComplete="nickname" className="field" />
          <span className="text-sm text-soft">Shown on your shared images and public page, if you make one.</span>
        </label>
      )}
      <label className="grid gap-2">
        <span className="font-semibold">Email</span>
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label className="grid gap-2">
        <span className="font-semibold">Password</span>
        <input name="password" type="password" required minLength={isNew ? 10 : undefined} maxLength={128}
          autoComplete={isNew ? "new-password" : "current-password"} className="field" />
        {isNew && <span className="text-sm text-soft">At least 10 characters. Save it somewhere safe, because it can’t be reset yet.</span>}
        {!isNew && <span className="text-sm text-soft">Forgot it? Passwords can’t be reset yet, so you’d need a new account.</span>}
      </label>
      {isNew && (
        <p className="text-sm text-soft">
          This is a portfolio project, so it could change or go offline. Use a password you don’t use anywhere else. <Link href="/privacy" className="link">What we keep</Link>
        </p>
      )}
      <button type="submit" disabled={busy} className="btn btn-main mt-2">
        {busy ? "One moment" : isNew ? "Create account" : "Sign in"}
      </button>
      <p className="text-center text-soft">
        {isNew ? "Already have an account? " : "New here? "}
        <Link href={isNew ? "/sign-in" : "/sign-up"} className="link">{isNew ? "Sign in" : "Create an account"}</Link>
      </p>
    </form>
  );
}
