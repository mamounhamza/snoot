import type { Metadata } from "next";
import Link from "next/link";
import { DeleteAccount, SignOut } from "@/components/AccountControls";
import { Page } from "@/components/Page";
import { ProfileLink } from "@/components/ProfileLink";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { slugify } from "@/domain/matchup";
import { readOwnProfile } from "@/server/profiles";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Account" };

export default async function SettingsPage() {
  const user = await requireUser();
  const profile = await readOwnProfile(getDb(), user.id);
  return (
    <Page title={user.name} intro={user.email} action={<SignOut />}>
      <div className="grid gap-12">
        <nav aria-label="More" className="flex flex-wrap gap-x-6 border-y border-plank py-2">
          <Link href="/share" className="link">Share your top five</Link>
          <Link href="/taste" className="link">Your taste</Link>
        </nav>
        <section aria-labelledby="public">
          <h2 id="public" className="text-2xl">Public page</h2>
          <ProfileLink site={app.url} profile={profile} suggestion={slugify(user.name).slice(0, 24).replace(/-$/, "")} />
        </section>
        <section aria-labelledby="export">
          <h2 id="export" className="text-2xl">Your data</h2>
          <p className="mb-4 mt-2 text-smoke">JSON has everything. CSV has your collection, ready for a spreadsheet.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/api/export?format=json" download className="btn btn-line">Download JSON</a>
            <a href="/api/export?format=csv" download className="btn btn-line">Download CSV</a>
          </div>
        </section>
        <section aria-labelledby="delete">
          <h2 id="delete" className="text-2xl">Delete account</h2>
          <DeleteAccount />
        </section>
      </div>
    </Page>
  );
}
