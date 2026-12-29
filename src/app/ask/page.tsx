import type { Metadata } from "next";
import { NezTalk } from "@/components/nez/NezTalk";
import { MAX_WORDS } from "@/domain/nez";
import { nezIsLive } from "@/server/nez";
import { currentUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Ask Nez",
  alternates: { canonical: "/ask" },
  description: "Describe a mood, a memory or a budget. Nez picks perfumes that fit, and says why.",
};

export default async function AskPage({ searchParams }: PageProps<"/ask">) {
  const [user, { say }] = await Promise.all([currentUser(), searchParams]);
  return <NezTalk live={nezIsLive()} signedIn={user !== null} say={typeof say === "string" ? say.slice(0, MAX_WORDS) : ""} />;
}
