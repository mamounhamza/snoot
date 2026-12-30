import type { Metadata } from "next";
import Link from "next/link";
import { AuthPage } from "@/components/AuthPage";
import { ResetPassword } from "@/components/ResetForms";

// The address holds a secret, so it isn't passed on to any page linked from here.
export const metadata: Metadata = { title: "Choose a new password", robots: { index: false }, referrer: "no-referrer" };

export default async function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  const { token } = await searchParams;
  return (
    <AuthPage title="A fresh start" line="Pick a new password." slug="dior-sauvage-edt">
      {typeof token === "string" && token ? <ResetPassword token={token} /> : (
        <div className="grid gap-4">
          <p>This link is incomplete. Open it straight from the email, or ask for a new one.</p>
          <Link href="/forgot-password" className="btn btn-main">Send me a new link</Link>
        </div>
      )}
    </AuthPage>
  );
}
