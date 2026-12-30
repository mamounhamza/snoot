"use client";

import { useState } from "react";
import { passScentAction } from "@/app/actions";
import { useSave } from "../useSave";

/** Sends this scent to a friend. Only people who follow each other are offered. */
export function PassOn({ slug, friends }: { slug: string; friends: { handle: string; name: string }[] }) {
  const { busy, error, save } = useSave();
  const [sentTo, setSentTo] = useState<string | null>(null);
  return (
    <form className="grid content-start gap-3" onSubmit={async (event) => {
      event.preventDefault();
      const handle = String(new FormData(event.currentTarget).get("friend"));
      setSentTo(null);
      if (await save(() => passScentAction(handle, slug))) setSentTo(friends.find((friend) => friend.handle === handle)?.name ?? "them");
    }}>
      <h3 className="text-xl font-semibold">Pass it to a friend</h3>
      <div className="flex flex-wrap gap-2">
        <select name="friend" aria-label="Friend" className="field w-auto! min-w-40 flex-1">
          {friends.map(({ handle, name }) => <option key={handle} value={handle}>{name} ({handle})</option>)}
        </select>
        <button type="submit" disabled={busy} className="btn btn-line">Pass it on</button>
      </div>
      <p role="status">{sentTo && `Sent. It’s waiting for ${sentTo}.`}</p>
      {error && <p role="alert" className="font-semibold">{error}</p>}
    </form>
  );
}
