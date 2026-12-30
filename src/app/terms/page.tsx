import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { app } from "@/config/app";

const title = "Terms";
const description = `The rules for using ${app.name}, in plain words.`;
export const metadata: Metadata = { title, description, alternates: { canonical: "/terms" }, openGraph: { title, description, url: "/terms" } };

const HEADING = "mt-10 text-3xl md:text-4xl";
const LIST = "mt-4 grid list-disc gap-2 pl-5";

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <h1 className="text-6xl leading-[0.9] md:text-8xl">Terms</h1>
      <div className="max-w-prose text-lg">
        <p className="mt-4 text-soft">By making an account you agree to these. {app.name} is a free project made by one person.</p>

        <h2 className={HEADING}>Your account</h2>
        <ul className={LIST}>
          <li>You need to be at least 13, or older if your country asks for that.</li>
          <li>Use an email address that is yours, and keep your password to yourself.</li>
          <li>You can delete your account at any time from <Link href="/settings" className="link">your account</Link>.</li>
        </ul>

        <h2 className={HEADING}>Be decent</h2>
        <ul className={LIST}>
          <li>No hateful, sexual or misleading names, lists or page links, and don’t pretend to be someone else.</li>
          <li>Vote once, and only for bottles you own. No bots, and no accounts made to move results.</li>
          <li>Don’t try to break the site, get into other accounts, or copy the catalog in bulk.</li>
        </ul>
        <p className="mt-4">We can remove content or close accounts that break these rules.</p>

        <h2 className={HEADING}>What you add</h2>
        <p className="mt-4">Your lists and notes stay yours. You let us store them, and show the parts you make public. A fragrance you send in may be added to the catalog for everyone.</p>

        <h2 className={HEADING}>What we can’t promise</h2>
        <ul className={LIST}>
          <li>Notes, prices and dupes can be wrong or out of date. Check with the seller before you buy.</li>
          <li>We don’t list every ingredient. If you have allergies, read the label and ask a professional.</li>
          <li>The site comes as it is. It may change, break or close, so download your list if it matters to you.</li>
          <li>Brand names belong to their owners. {app.name} isn’t connected to any of them, and the bottles are our own drawings.</li>
        </ul>

        <h2 className={HEADING}>Questions</h2>
        <p className="mt-4">What we keep about you is on the <Link href="/privacy" className="link">privacy page</Link>. For anything else, <Contact />.</p>
      </div>
    </div>
  );
}
