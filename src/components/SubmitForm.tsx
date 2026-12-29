"use client";

import { useRouter } from "next/navigation";
import { submitFragranceAction } from "@/app/actions";
import { CONCENTRATIONS } from "@/domain/labels";
import { ErrorNote } from "./Page";
import { useSave } from "./useSave";

export function SubmitForm({ startName }: { startName: string }) {
  const router = useRouter();
  const { busy, error, save } = useSave();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const saved = await save(() => submitFragranceAction({
      name: form.get("name"), brand: form.get("brand"), concentration: form.get("concentration") || null,
    }));
    if (saved) router.push(`/rank/${saved.data}`);
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      {error && <ErrorNote>{error}</ErrorNote>}
      <label className="grid gap-2"><span className="font-semibold">Fragrance name</span><input name="name" defaultValue={startName} required maxLength={80} className="field" /></label>
      <label className="grid gap-2"><span className="font-semibold">Brand</span><input name="brand" required maxLength={60} className="field" /></label>
      <label className="grid gap-2">
        <span className="font-semibold">Concentration</span>
        <select name="concentration" className="field">
          <option value="">Not sure</option>
          {CONCENTRATIONS.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <button type="submit" disabled={busy} className="btn btn-main mt-2">{busy ? "Adding" : "Add and rank it"}</button>
    </form>
  );
}
