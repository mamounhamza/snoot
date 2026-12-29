"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { removeItemAction, saveDetailsAction, setLabelAction } from "@/app/actions";
import { canBeRanked, capitalize, OCCASIONS, SEASONS, type Label, type Occasion, type Season } from "@/domain/labels";
import { ErrorNote } from "./Page";
import { LabelPicker } from "./Pickers";
import { useSave } from "./useSave";

interface Details { notes: string; price: string; seasons: Season[]; occasions: Occasion[] }

export function ItemEditor({ slug, name, label, ranked, details }: { slug: string; name: string; label: Label; ranked: boolean; details: Details }) {
  const router = useRouter();
  const { busy, error, save } = useSave();
  const [saved, setSaved] = useState(false);
  const [confirming, setConfirming] = useState<"remove" | "want" | null>(null);

  function changeLabel(next: Label) {
    // Going back to "want to try" throws away the rank, so ask first.
    if (next === "want" && ranked) setConfirming("want");
    else void save(() => setLabelAction(slug, next));
  }

  async function saveDetails(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaved(false);
    const done = await save(() => saveDetailsAction(slug, {
      notes: form.get("notes"), price: form.get("price"), seasons: form.getAll("seasons"), occasions: form.getAll("occasions"),
    }));
    if (done) setSaved(true);
  }

  return (
    <div className="mt-8 grid gap-10">
      {error && <ErrorNote>{error}</ErrorNote>}
      <section aria-labelledby="have" className="grid gap-3">
        <h2 id="have" className="text-2xl">What you have</h2>
        <LabelPicker current={label} onPick={changeLabel} disabled={busy} />
        {confirming === "want" && (
          <Confirm text="This takes it off your ranked list." yes="Move to want to try" busy={busy} onNo={() => setConfirming(null)}
            onYes={() => void save(() => setLabelAction(slug, "want"))} />
        )}
        {canBeRanked(label) && <div><Link href={`/rank/${slug}?again=1`} className={`btn mt-2 ${ranked ? "btn-line" : "btn-lamp"}`}>{ranked ? "Rank it again" : "Rank it"}</Link></div>}
      </section>

      <form onSubmit={saveDetails} onChange={() => setSaved(false)} className="grid gap-5">
        <div>
          <h2 className="text-2xl">Your details</h2>
          <p className="mt-1 text-smoke">Only you can see notes and prices, even with a public page.</p>
        </div>
        <label className="grid gap-2"><span>Notes</span><textarea name="notes" rows={3} maxLength={2000} defaultValue={details.notes} className="field" /></label>
        <label className="grid gap-2"><span>Price paid</span><input name="price" inputMode="decimal" autoComplete="off" defaultValue={details.price} className="field max-w-40" /></label>
        <Checks legend="Seasons you wear it" name="seasons" options={SEASONS} chosen={details.seasons} />
        <Checks legend="Occasions" name="occasions" options={OCCASIONS} chosen={details.occasions} />
        <div className="flex items-center gap-4">
          <button type="submit" disabled={busy} className="btn btn-lamp">Save details</button>
          <span role="status" className="text-patina">{saved && "Saved"}</span>
        </div>
      </form>

      <section className="border-t border-plank pt-6">
        {confirming === "remove" ? (
          <Confirm text={`Remove ${name}, with its rank and notes?`} yes="Remove it" busy={busy} onNo={() => setConfirming(null)}
            onYes={async () => { if (await save(() => removeItemAction(slug))) router.push("/collection"); }} />
        ) : <button type="button" onClick={() => setConfirming("remove")} className="btn btn-danger">Remove from collection</button>}
      </section>
    </div>
  );
}

function Checks({ legend, name, options, chosen }: { legend: string; name: string; options: readonly string[]; chosen: readonly string[] }) {
  return (
    <fieldset>
      <legend className="mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="tag">
            <input type="checkbox" name={name} value={option} defaultChecked={chosen.includes(option)} className="sr-only" />
            {capitalize(option)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Confirm({ text, yes, busy, onYes, onNo }: { text: string; yes: string; busy: boolean; onYes: () => void; onNo: () => void }) {
  return (
    <div role="group" aria-label={text} className="grid gap-3 border-l-4 border-rosewood bg-alcove p-4">
      <p>{text}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" autoFocus onClick={onYes} disabled={busy} className="btn btn-danger">{yes}</button>
        <button type="button" onClick={onNo} className="btn btn-line">Keep it</button>
      </div>
    </div>
  );
}
