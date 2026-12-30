"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { followAction } from "@/app/actions";
import { ErrorNote } from "../Page";
import { useSave } from "../useSave";

/** Two ways to find each other: type their link name, or send them yours. There is no public list of people. */
export function AddFriend({ address }: { address: string }) {
  const router = useRouter();
  const { busy, error, save } = useSave();
  const [sent, setSent] = useState("");

  async function invite() {
    setSent("");
    try {
      if (navigator.share) await navigator.share({ url: address, text: "Follow my nose on Snoot" });
      else {
        await navigator.clipboard.writeText(address);
        setSent("Link copied");
      }
    } catch (problem) {
      // Closing the share menu isn't a failure.
      if ((problem as Error).name !== "AbortError") setSent(address);
    }
  }

  return (
    <form className="grid gap-3" onSubmit={async (event) => {
      event.preventDefault();
      const done = await save(() => followAction(String(new FormData(event.currentTarget).get("handle"))));
      if (done) router.push(`/u/${done.data}`);
    }}>
      {error && <ErrorNote>{error}</ErrorNote>}
      <label className="grid gap-2">
        <span className="font-semibold">Their link name</span>
        <input name="handle" required maxLength={300} autoCapitalize="none" autoComplete="off" spellCheck={false} placeholder="robin, or their whole link" className="field max-w-md" />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className="btn btn-main">Follow</button>
        <button type="button" onClick={invite} className="btn btn-line">Send my link</button>
        <span role="status" className="break-all">{sent}</span>
      </div>
    </form>
  );
}
