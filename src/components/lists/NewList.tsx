"use client";

import { useRouter } from "next/navigation";
import { createListAction } from "@/app/actions";
import { ErrorNote } from "../Page";
import { useSave } from "../useSave";

export function NewList({ max }: { max: number }) {
  const router = useRouter();
  const { busy, error, save } = useSave();
  return (
    <form className="grid gap-3" onSubmit={async (event) => {
      event.preventDefault();
      const made = await save(() => createListAction(String(new FormData(event.currentTarget).get("title"))));
      if (made) router.push(`/lists/${made.data}`);
    }}>
      {error && <ErrorNote>{error}</ErrorNote>}
      <label className="grid gap-2">
        <span className="font-semibold">New list</span>
        <input name="title" required maxLength={max} autoComplete="off" placeholder="Date night, under $50" className="field max-w-md" />
      </label>
      <div><button type="submit" disabled={busy} className="btn btn-main">Make the list</button></div>
    </form>
  );
}
