"use client";

import Link from "next/link";
import { useState } from "react";
import { hideProfileAction, publishProfileAction } from "@/app/actions";
import type { OwnProfile } from "@/server/profiles";
import { ErrorNote } from "./Page";
import { useSave } from "./useSave";

export function ProfileLink({ site, profile, suggestion }: { site: string; profile: OwnProfile | null; suggestion: string }) {
  const { busy, error, save } = useSave();
  const [copied, setCopied] = useState(false);

  if (profile?.isPublic) {
    const address = `${site}/u/${profile.handle}`;
    return (
      <div className="grid gap-4">
        <p className="text-soft">Anyone with this link can see your name and ranked list. Email, notes, prices and want-to-try stay private.</p>
        <Link href={`/u/${profile.handle}`} className="link break-all text-lg font-semibold">{address}</Link>
        {error && <ErrorNote>{error}</ErrorNote>}
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-line" onClick={async () => { await navigator.clipboard.writeText(address); setCopied(true); }}>{copied ? "Copied" : "Copy link"}</button>
          <button type="button" className="btn btn-line" disabled={busy} onClick={() => void save(hideProfileAction)}>Turn off</button>
        </div>
      </div>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={(event) => {
      event.preventDefault();
      const handle = String(new FormData(event.currentTarget).get("handle"));
      void save(() => publishProfileAction(handle));
    }}>
      <p className="text-soft">Your page is private. Turn it on to share your ranked list by link. Email, notes, prices and want-to-try always stay private.</p>
      {error && <ErrorNote>{error}</ErrorNote>}
      <label className="grid gap-2">
        <span className="font-semibold">Link name</span>
        <input name="handle" required minLength={3} maxLength={24} autoCapitalize="none" autoComplete="off" spellCheck={false}
          defaultValue={profile?.handle ?? suggestion} className="field max-w-80" />
      </label>
      <div><button type="submit" disabled={busy} className="btn btn-main">Turn on public page</button></div>
    </form>
  );
}
