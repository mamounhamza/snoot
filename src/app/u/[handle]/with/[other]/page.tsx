import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Comparison } from "@/components/Comparison";
import { getDb } from "@/db/client";
import { readPublicProfile } from "@/server/profiles";

export const metadata: Metadata = { title: "Compare lists", robots: { index: false } };

export default async function ComparePage({ params }: PageProps<"/u/[handle]/with/[other]">) {
  const { handle, other } = await params;
  // Uses the same public view as the profile page, so a private list can't be compared either.
  const [first, second] = await Promise.all([readPublicProfile(getDb(), handle), readPublicProfile(getDb(), other)]);
  if (!first || !second || first.handle === second.handle) notFound();
  return <Comparison first={first} second={second} />;
}
