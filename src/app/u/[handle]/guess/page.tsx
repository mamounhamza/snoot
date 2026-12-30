import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuessGame } from "@/components/friends/GuessGame";
import { getDb } from "@/db/client";
import { GUESS_MINIMUM } from "@/domain/match";
import { readPublicProfile } from "@/server/profiles";

export const metadata: Metadata = { title: "Guess their pick", robots: { index: false } };

export default async function GuessPage({ params }: PageProps<"/u/[handle]/guess">) {
  const page = await readPublicProfile(getDb(), (await params).handle);
  if (!page || page.entries.length < GUESS_MINIMUM) notFound();
  return <GuessGame handle={page.handle} name={page.name} ranked={page.entries.map(({ slug, name, brand, concentration, score }) => ({ slug, name, brand, concentration, score }))} />;
}
