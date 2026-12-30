"use client";

import { followAction, unfollowAction } from "@/app/actions";
import { useSave } from "../useSave";

export function FollowButton({ handle, name, follows, followsYou = false }: { handle: string; name: string; follows: boolean; followsYou?: boolean }) {
  const { busy, error, save } = useSave();
  return (
    <div>
      <button type="button" disabled={busy} className={`btn ${follows ? "btn-line" : "btn-main"}`} onClick={() => void save<unknown>(() => (follows ? unfollowAction(handle) : followAction(handle)))}>
        {follows ? "Unfollow" : followsYou ? "Follow back" : "Follow"}<span className="sr-only"> {name}</span>
      </button>
      {error && <p role="alert" className="mt-2 font-semibold">{error}</p>}
    </div>
  );
}
