import { redirect } from "next/navigation";
import { DupeBand, pickPair } from "@/components/landing/DupeBand";
import { LiveDuel } from "@/components/landing/LiveDuel";
import { NezBand } from "@/components/landing/NezBand";
import { NoteWall } from "@/components/landing/NoteWall";
import { ShelfSteps } from "@/components/landing/ShelfSteps";
import { getDb } from "@/db/client";
import { listDupes } from "@/server/dupes";
import { currentUser } from "@/server/session";

export default async function Home() {
  if (await currentUser()) redirect("/collection");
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
