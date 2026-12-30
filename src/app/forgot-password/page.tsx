import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { AuthPage } from "@/components/AuthPage";
import { ForgotPassword } from "@/components/ResetForms";
import { mailMode } from "@/server/mail";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };

export default async function ForgotPasswordPage() {
  // The email settings belong to the running site, not to the build.
  await connection();
  const mode = mailMode();
  return (
    <AuthPage title="Forgot it?" line="It happens. We’ll email you a link." slug="dior-hypnotic-poison-edt">
      {mode === "off" ? (
        <div className="grid gap-4">
          <p>This site can’t send email yet, so passwords can’t be reset.</p>
          <Link href="/sign-in" className="link">Back to sign in</Link>
        </div>
      ) : <ForgotPassword savedAsFile={mode === "folder"} />}
    </AuthPage>
  );
}
