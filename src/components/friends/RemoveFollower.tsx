"use client";

import { removeFollowerAction } from "@/app/actions";
import { useSave } from "../useSave";

export function RemoveFollower({ handle, name }: { handle: string; name: string }) {
  const { busy, error, save } = useSave();
  return (
    <div>
      <button type="button" disabled={busy} className="link" onClick={() => void save(() => removeFollowerAction(handle))}>Remove<span className="sr-only"> {name} from your followers</span></button>
      {error && <p role="alert" className="font-semibold">{error}</p>}
    </div>
  );
}
