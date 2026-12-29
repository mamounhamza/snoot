import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bottle } from "@/components/Bottle";
import { Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { compareLists, type SharedEntry } from "@/domain/compareLists";
import { formatScore } from "@/domain/ranking";
import { readPublicProfile } from "@/server/profiles";

export const metadata: Metadata = { title: "Compare lists", robots: { index: false } };

export default async function ComparePage({ params }: PageProps<"/u/[handle]/with/[other]">) {
  const { handle, other } = await params;
  // Uses the same public view as the profile page, so a private list can't be compared either.
  const [first, second] = await Promise.all([readPublicProfile(getDb(), handle), readPublicProfile(getDb(), other)]);
  if (!first || !second || first.handle === second.handle) notFound();
  const { inCommon, favorites, disagreements } = compareLists(first.entries, second.entries);

  return (
    <Page title={`${first.name} and ${second.name}`} intro={inCommon === 0 ? "No fragrances in common yet." : `${inCommon} ${inCommon === 1 ? "fragrance" : "fragrances"} in common`}>
      <div className="grid gap-12">
        <Rows title="You both love" empty="Nothing you both put in “loved it” yet." rows={favorites} names={[first.name, second.name]} />
        <Rows title="Where you disagree" empty="No scores are two or more points apart." rows={disagreements} names={[first.name, second.name]} />
        <div className="flex flex-wrap gap-x-8">
          <Link href={`/u/${first.handle}`} className="link">{first.name}’s list</Link>
          <Link href={`/u/${second.handle}`} className="link">{second.name}’s list</Link>
        </div>
      </div>
    </Page>
  );
}

function Rows({ title, empty, rows, names }: { title: string; empty: string; rows: SharedEntry[]; names: [string, string] }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl">{title}</h2>
      {rows.length === 0 ? <p className="border-y border-plank py-5 text-smoke">{empty}</p> : (
        <ul className="divide-y divide-plank border-y border-plank">
          {rows.map((row) => (
            <li key={row.slug} className="flex min-h-22 items-center gap-3 py-2">
              <Bottle slug={row.slug} height={64} />
              <Link href={`/fragrances/${row.slug}`} className="min-w-0 flex-1"><span className="block font-semibold">{row.name}</span><span className="text-sm text-smoke">{row.brand}</span></Link>
              {[row.mine, row.theirs].map((score, index) => (
                <span key={index} className="w-18 text-center">
                  <span className={`block font-display text-2xl font-semibold ${score >= Math.max(row.mine, row.theirs) ? "text-lamp" : "text-smoke"}`}>{formatScore(score)}</span>
                  <span className="block truncate text-[13px] text-smoke">{names[index]}</span>
                </span>
              ))}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
