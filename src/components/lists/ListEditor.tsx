"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteListAction, saveListAction, setOnListAction } from "@/app/actions";
import { Swatch } from "../Bottle";
import { ErrorNote } from "../Page";
import { ScentName, type Scent } from "../ScentName";
import { SearchList } from "../SearchList";
import { useSave } from "../useSave";

/** The owner's tools under a list: add, take off, rename, share and delete. */
export function ListEditor({ id, title, isPublic, pageOn, onList, scents, max }: {
  id: string; title: string; isPublic: boolean; pageOn: boolean; onList: string[]; scents: Scent[]; max: number;
}) {
  const router = useRouter();
  const { busy, error, save } = useSave();
  const [asking, setAsking] = useState(false);
  const has = new Set(onList);
  return (
    <div className="grid gap-12 md:grid-cols-[3fr_2fr] md:gap-16">
      <section aria-labelledby="add-to-list">
        <h2 id="add-to-list" className="mb-4 text-4xl">Add scents</h2>
        {error && <div className="mb-4"><ErrorNote>{error}</ErrorNote></div>}
        <SearchList scents={scents} renderEmpty={(query) => <p className="py-8 text-soft">Nothing matches “{query}”.</p>} renderRow={(scent) => {
          const on = has.has(scent.slug);
          return (
            <button type="button" disabled={busy} aria-pressed={on} onClick={() => void save(() => setOnListAction(id, scent.slug, !on))} className="tile flex min-h-20 w-full items-center gap-4 py-2 text-left">
              <Swatch slug={scent.slug} size={60} />
              <span className="min-w-0 flex-1"><ScentName scent={scent} /></span>
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${on ? "bg-ink text-paper" : "border-[1.5px] border-edge"}`}>{on ? "On it" : "Add"}</span>
            </button>
          );
        }} />
      </section>
      <section aria-labelledby="list-settings">
        <h2 id="list-settings" className="mb-4 text-4xl">Settings</h2>
        <form key={`${title}-${isPublic}`} className="grid gap-4" onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          void save(() => saveListAction(id, { title: form.get("title"), isPublic: form.get("public") === "on" }));
        }}>
          <label className="grid gap-2"><span className="font-semibold">Name</span><input name="title" required maxLength={max} defaultValue={title} autoComplete="off" className="field" /></label>
          <label className="flex min-h-11 items-center gap-3"><input type="checkbox" name="public" defaultChecked={isPublic} className="size-5 flex-none" />Show it on my public page</label>
          {!pageOn && <p className="text-soft">Your public page is off, so nobody else can see it yet.</p>}
          <div><button type="submit" disabled={busy} className="btn btn-main">Save</button></div>
        </form>
        <div className="mt-8 border-t border-line pt-6">
          {asking ? (
            <div role="group" aria-label="Delete this list" className="flex flex-wrap items-center gap-3">
              <p className="w-full">Delete “{title}”? This can’t be undone.</p>
              <button type="button" disabled={busy} className="btn btn-danger" onClick={async () => { if (await save(() => deleteListAction(id))) router.push("/lists"); }}>Delete it</button>
              <button type="button" className="btn btn-line" onClick={() => setAsking(false)}>Keep it</button>
            </div>
          ) : <button type="button" className="btn btn-danger" onClick={() => setAsking(true)}>Delete list</button>}
        </div>
      </section>
    </div>
  );
}
