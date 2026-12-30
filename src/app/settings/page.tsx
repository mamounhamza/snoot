import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChangeEmail, ChangeName, ChangePassword, DeleteAccount, SignOut, SignOutOthers } from "@/components/AccountControls";
import { Page } from "@/components/Page";
import { ProfileLink } from "@/components/ProfileLink";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { slugify } from "@/domain/matchup";
import { listDevices } from "@/server/account";
import { mailMode } from "@/server/mail";
import { readOwnProfile } from "@/server/profiles";
import { currentSessionId, requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Account" };

export default async function SettingsPage() {
  const user = await requireUser();
  const [profile, devices] = await Promise.all([
    readOwnProfile(getDb(), user.id),
    currentSessionId().then((id) => listDevices(getDb(), user.id, id)),
  ]);
  return (
    <Page title={user.name} intro={user.email} action={<SignOut />}>
      <nav aria-label="More" className="flex flex-wrap gap-x-6">
        <Link href="/share" className="link">Share your top five</Link>
        <Link href="/taste" className="link">Your taste</Link>
      </nav>
      <Section id="public" title="Public page">
        <ProfileLink site={app.url} profile={profile} suggestion={slugify(user.name).slice(0, 24).replace(/-$/, "")} />
      </Section>
      <Section id="account" title="Name and password">
        <div className="grid gap-10">
          <ChangeName key={user.name} name={user.name} />
          <ChangePassword email={user.email} />
        </div>
      </Section>
      {mailMode() !== "off" && (
        <Section id="email" title="Email">
          <ChangeEmail key={user.email} email={user.email} confirmed={user.emailVerified} />
        </Section>
      )}
      <Section id="devices" title="Signed in on">
        <ul className="mb-5 grid gap-3">
          {devices.map((device, index) => (
            <li key={index} className="flex flex-wrap justify-between gap-x-6">
              <span className="font-semibold">{device.name}{device.here && " (this one)"}</span>
              <span className="text-soft">since {device.since.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</span>
            </li>
          ))}
        </ul>
        {devices.length > 1 && <SignOutOthers />}
      </Section>
      <Section id="export" title="Your data">
        <p className="mb-4 text-soft">JSON has everything. CSV has your collection, ready for a spreadsheet.</p>
        <div className="flex flex-wrap gap-3">
          <a href="/api/export?format=json" download className="btn btn-line">Download JSON</a>
          <a href="/api/export?format=csv" download className="btn btn-line">Download CSV</a>
        </div>
      </Section>
      <Section id="delete" title="Delete account">
        <DeleteAccount />
      </Section>
    </Page>
  );
}

/** The name of the setting on the left, what you can do about it on the right. */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-8 grid gap-4 border-t border-line pt-8 md:grid-cols-[1fr_2fr] md:gap-10">
      <h2 id={id} className="text-3xl">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
