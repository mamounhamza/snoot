import type { Metadata } from "next";
import { NezTalk } from "@/components/nez/NezTalk";
import { nezIsLive } from "@/server/nez";
import { currentUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Ask Nez",
  description: "Describe a mood, a memory or a budget. Nez picks perfumes that fit, and says why.",
};

export default async function AskPage() {
  const user = await currentUser();
  return <NezTalk live={nezIsLive()} signedIn={user !== null} />;
}
