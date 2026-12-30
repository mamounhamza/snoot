/** One made-up account with a full shelf, so every signed-in screen has something on it. */
import { getDb } from "@/db/client";
import { getAuth } from "@/server/auth";
import { setLabel } from "@/server/collection";
import { publishProfile } from "@/server/profiles";
import { answerRanking, startRanking } from "@/server/ranking";
import { logWear } from "@/server/wears";
import { befriendDemoPeople } from "./demo-friends";

export const DEMO_LOGIN = { email: "looker@demo.invalid", password: "a long demo password" };

export async function addDemoShelf() {
  const { user } = await getAuth().api.signUpEmail({ body: { ...DEMO_LOGIN, name: "Mina" } });
  const db = getDb();
  const shelf = [
    ["guerlain-shalimar-edp", "loved"], ["creed-aventus-edp", "loved"], ["frederic-malle-portrait-of-a-lady-edp", "loved"], ["lattafa-khamrah-edp", "loved"],
    ["dior-sauvage-edt", "loved"], ["le-labo-santal-33-edp", "loved"], ["chanel-coco-mademoiselle-edp", "loved"], ["davidoff-cool-water-edt", "fine"],
    ["giorgio-armani-acqua-di-gio-edt", "fine"], ["mugler-angel-edp", "fine"], ["calvin-klein-ck-one-edt", "disliked"],
  ] as const;
  for (const [index, [slug, reaction]] of shelf.entries()) {
    await setLabel(db, user.id, slug, index % 4 === 1 ? "decant" : "full_bottle");
    let state = await startRanking(db, user.id, slug, reaction);
    while (state.status === "active") {
      state = await answerRanking(db, user.id, { slug, step: state.choices.length, choice: state.choices.length % 2 ? "newcomer" : "opponent" });
    }
  }
  for (const slug of ["maison-francis-kurkdjian-baccarat-rouge-540-edp", "diptyque-philosykos-edt"]) await setLabel(db, user.id, slug, "want");
  await setLabel(db, user.id, "tom-ford-oud-wood-edp", "sample");
  await startRanking(db, user.id, "tom-ford-oud-wood-edp", "loved");
  const day = (ago: number) => new Date(Date.now() - ago * 86_400_000).toISOString().slice(0, 10);
  for (const [ago, slug] of [[0, 1], [1, 0], [2, 3], [4, 1], [5, 5], [8, 2], [9, 1], [12, 4]]) await logWear(db, user.id, shelf[slug][0], day(ago), day(ago));
  await publishProfile(db, user.id, "mina");
  await befriendDemoPeople(db, user.id, "mina", "guerlain-shalimar-edp");
}
