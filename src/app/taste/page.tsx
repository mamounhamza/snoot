import type { Metadata } from "next";
import Link from "next/link";
import { EmptyShelf, Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { capitalize } from "@/domain/labels";
import { formatScore } from "@/domain/ranking";
import { tasteProfile, type TasteRow } from "@/domain/taste";
import { listCollection } from "@/server/collection";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Your taste" };

export default async function TastePage() {
  const user = await requireUser();
  const profile = tasteProfile(await listCollection(getDb(), user.id));

  if (profile.status === "waiting") {
    const left = profile.needed - profile.ranked;
    return (
      <Page title="Your taste">
        <EmptyShelf title={`${left} more to rank`}>
          <p>With {profile.needed} ranked fragrances, this page shows which brands, seasons and scent families you score highest.</p>
          <Link href="/add" className="btn btn-lamp">Add a fragrance</Link>
        </EmptyShelf>
      </Page>
    );
  }
  return (
    <Page title="Your taste" intro={`Your average score, from ${profile.ranked} ranked fragrances. Anything with only one fragrance is left out.`}>
      <div className="grid gap-12">
        <Table title="Brands" rows={profile.brands} />
        <Table title="Seasons" rows={profile.seasons} />
        <Table title="Scent families" rows={profile.families} />
      </div>
    </Page>
  );
}

function Table({ title, rows }: { title: string; rows: TasteRow[] }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl">{title}</h2>
      {rows.length === 0 ? <p className="border-y border-plank py-5 text-smoke">Nothing appears twice yet.</p> : (
        <ol className="border-t border-plank">
          {rows.map((row) => (
            <li key={row.name} className="relative flex items-baseline justify-between gap-4 border-b border-plank py-4">
              <span><span className="text-lg font-semibold">{capitalize(row.name)}</span> <span className="text-sm text-smoke">{row.count} fragrances</span></span>
              <span className="font-display text-3xl font-semibold text-lamp">{formatScore(row.averageScore)}</span>
              <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-0.75 bg-lamp" style={{ width: `${row.averageScore * 10}%` }} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
