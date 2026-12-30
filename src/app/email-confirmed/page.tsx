import type { Metadata } from "next";
import Link from "next/link";
import { AuthPage } from "@/components/AuthPage";

export const metadata: Metadata = { title: "Your email", robots: { index: false } };

/** Links in our messages end here, also on a device where the person isn't signed in. */
export default async function EmailConfirmedPage({ searchParams }: PageProps<"/email-confirmed">) {
  const { error, next } = await searchParams;
  const [title, line, text] = error
    ? ["That link is spent", "Links only last a while.", "It’s too old, or it was meant for another account. You can send a new one from your account page."]
    : next === "new-inbox"
      ? ["One more step", "Now check your new inbox.", "We sent a link to your new address. Your email changes when you open it."]
      : ["All set", "Your email is confirmed.", "If you ever forget your password, we’ll send a link there."];
  return (
    <AuthPage title={title} line={line} slug="dior-jadore-edp">
      <div className="grid gap-6">
        <p className="text-lg">{text}</p>
        <Link href="/settings" className="btn btn-main">Go to your account</Link>
      </div>
    </AuthPage>
  );
}
