"use client";

import { startTransition, useOptimistic } from "react";
import Link from "next/link";
import { setOnListAction } from "@/app/actions";
import { useSave } from "../useSave";

/** Puts one scent on any of your lists, or takes it off. */
export function ListTags({ slug, lists }: { slug: string; lists: { id: string; title: string; on: boolean }[] }) {
  const { busy, error, save } = useSave();
  const [shown, toggle] = useOptimistic(lists, (now, id: string) => now.map((list) => (list.id === id ? { ...list, on: !list.on } : list)));
  return (
    <div className="grid content-start gap-3">
      <h3 className="text-xl font-semibold">Your lists</h3>
      {shown.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {shown.map(({ id, title, on }) => (
            <button key={id} type="button" aria-pressed={on} className="tag wrap-anywhere text-left" onClick={() => {
              if (busy) return;
              startTransition(async () => {
                toggle(id);
                await save(() => setOnListAction(id, slug, !on));
              });
            }}>{title}</button>
          ))}
        </div>
      )}
      <Link href="/lists" className="link justify-self-start">{shown.length > 0 ? "All your lists" : "Make your first list"}</Link>
      {error && <p role="alert" className="font-semibold">{error}</p>}
    </div>
  );
}
