import type { Metadata } from "next";
import { DupeBand, pickPair } from "@/components/landing/DupeBand";
import { LiveDuel } from "@/components/landing/LiveDuel";
import { NezBand } from "@/components/landing/NezBand";
import { NoteWall } from "@/components/landing/NoteWall";
import { ShelfSteps } from "@/components/landing/ShelfSteps";
import { app } from "@/config/app";
import { getDb } from "@/db/client";
import { listDupes } from "@/server/dupes";

const title = "How it works";
const description = app.description;
export const metadata: Metadata = { title, description, alternates: { canonical: "/welcome" }, openGraph: { title, description, url: "/welcome" } };

// Reads the dupes on request, so the build doesn't need a database.
export const dynamic = "force-dynamic";

/** Explains the site to someone new. Home itself is Discover. */
export default async function WelcomePage() {
  const pair = pickPair(await listDupes(getDb()));
  return (
    <>
      <LiveDuel />
      {pair && <DupeBand pair={pair} />}
      <NoteWall />
      <NezBand />
      <ShelfSteps />
    </>
  );
}
