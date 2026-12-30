import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { app } from "@/config/app";
import { nezIsLive } from "@/server/nez";

const title = "Privacy";
const description = `What ${app.name} keeps about you, who can see it, and how to delete it.`;
export const metadata: Metadata = { title, description, alternates: { canonical: "/privacy" }, openGraph: { title, description, url: "/privacy" } };

const HEADING = "mt-10 text-3xl md:text-4xl";
const LIST = "mt-4 grid list-disc gap-2 pl-5";

/** Every line here describes what the code does. Change this page when that changes. */
export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <h1 className="text-6xl leading-[0.9] md:text-8xl">Privacy</h1>
      <div className="max-w-prose text-lg">
        <p className="mt-4 text-soft">
          {app.name} is a free project made by one person. It has no ads and no tracking, and your details aren’t sold.
        </p>

        <h2 className={HEADING}>Without an account</h2>
        <p className="mt-4">If you try ranking, your list stays in your browser until you make an account. Questions to Nez stay in the tab until you close it, and we don’t save them.</p>

        <h2 className={HEADING}>With an account, we keep</h2>
        <ul className={LIST}>
          <li>Your name, your email, and a scrambled version of your password. We can’t read the password.</li>
          <li>Your collection, rankings, votes, wear log, and any notes and prices you add.</li>
          <li>Your wishlist, your lists, who you follow, and the scents and likes you send to friends.</li>
          <li>Fragrances you send in for the catalog.</li>
          <li>The internet address and browser type of each sign-in, until it ends.</li>
          <li>Short-lived counts that stop people from guessing passwords or flooding the site. Some use your internet address.</li>
        </ul>
        <p className="mt-4">One cookie keeps you signed in. There are no others. We only email you about your account: to confirm your address, to reset your password, or to say that it changed. No newsletters.</p>

        <h2 className={HEADING}>Who can see it</h2>
        <ul className={LIST}>
          <li>Your list is private unless you turn on your public page in your account. That page shows your name, rankings and scores to anyone with the link. You choose whether it also shows your wishlist, what you wore lately, and each of your lists. Your email, notes and prices never appear there.</li>
          <li>With your page on, people can follow you. Your followers see your new rankings and how many scents you’ve ranked, and people you follow see your name. Turning the page off hides you from everyone.</li>
          <li>Matchup results show totals only, never who voted.</li>
          <li>The companies that run the website and its database store this data for us, and the one that delivers our email sees your address and the message. The website’s host may also keep its own short visitor logs.</li>
          {nezIsLive() && <li>When you’re signed in, your questions to Nez go to Anthropic, the company behind Claude. Your name and collection don’t.</li>}
        </ul>

        <h2 className={HEADING}>Get it or delete it</h2>
        <p className="mt-4">
          You can download or delete everything from <Link href="/settings" className="link">your account</Link>. Deleting happens right away. Three things can stay for a while: fragrances that were approved for everyone, without your name, copies in database backups, and the counts that stop password guessing, which can hold your internet address.
        </p>
        <p className="mt-4">
          For questions, <Contact />.
        </p>
      </div>
    </div>
  );
}
