/** Made-up friends with public pages, so following, the feed and the board have something in them. Only for the demo database. */
import { and, eq } from "drizzle-orm";
import { DEMO_ID_PREFIX } from "@/config/demo";
import type { Reaction } from "@/domain/ranking";
import type { Database } from "@/db/client";
import { collectionItem, user } from "@/db/schema";
import { addWant, setLabel } from "@/server/collection";
import { followPerson, giveGoodNose, passScentOn } from "@/server/friends";
import { publishProfile, saveSharing } from "@/server/profiles";
import { answerRanking, startRanking } from "@/server/ranking";
import { createList, saveList, setOnList } from "@/server/scentLists";
import { logWear } from "@/server/wears";

/** Best first within each reaction. */
const FRIENDS: { name: string; loved: string[]; fine: string[]; want: string; list: [string, string[]]; }[] = [
  { name: "Demo Robin", loved: ["lattafa-khamrah-edp", "guerlain-shalimar-edp", "tom-ford-oud-wood-edp", "creed-aventus-edp", "mugler-angel-edp"], fine: ["dior-sauvage-edt", "davidoff-cool-water-edt"], want: "kilian-angels-share-edp", list: ["Smells like December", ["lattafa-khamrah-edp", "kilian-angels-share-edp", "mugler-angel-edp", "guerlain-shalimar-edp"]] },
  { name: "Demo Noor", loved: ["frederic-malle-portrait-of-a-lady-edp", "guerlain-shalimar-edp", "le-labo-santal-33-edp", "chanel-coco-mademoiselle-edp"], fine: ["creed-aventus-edp", "giorgio-armani-acqua-di-gio-edt"], want: "diptyque-philosykos-edt", list: ["Compliments guaranteed", ["frederic-malle-portrait-of-a-lady-edp", "maison-francis-kurkdjian-baccarat-rouge-540-edp", "chanel-coco-mademoiselle-edp"]] },
  { name: "Demo Theo", loved: ["dior-sauvage-edt", "versace-eros-edt", "chanel-bleu-de-chanel-edp"], fine: ["davidoff-cool-water-edt", "calvin-klein-ck-one-edt"], want: "creed-aventus-edp", list: ["Gym bag", ["davidoff-cool-water-edt", "calvin-klein-ck-one-edt"]] },
];

const day = (ago: number) => new Date(Date.now() - ago * 86_400_000).toISOString().slice(0, 10);
const handleOf = (name: string) => name.toLowerCase().replace(" ", "-");

export async function addDemoFriends(db: Database) {
  for (const [person, { name, loved, fine, want, list: [title, scents] }] of FRIENDS.entries()) {
    const id = `${DEMO_ID_PREFIX}friend-${person}`;
    await db.insert(user).values({ id, name, email: `${id}@demo.invalid` });
    await publishProfile(db, id, handleOf(name));
    await saveSharing(db, id, { showWishlist: true, showWears: true });
    for (const [reaction, slugs] of [["loved", loved], ["fine", fine]] as [Reaction, string[]][]) {
      for (const slug of slugs) {
        await setLabel(db, id, slug, "full_bottle");
        let state = await startRanking(db, id, slug, reaction);
        // Each one goes below all the ones before it.
        while (state.status === "active") state = await answerRanking(db, id, { slug, step: state.choices.length, choice: "opponent" });
      }
    }
    // Spread over the last days, so the feed doesn't all say "just now".
    const items = await db.select({ id: collectionItem.id }).from(collectionItem).where(eq(collectionItem.userId, id));
    for (const [index, item] of items.entries()) await db.update(collectionItem).set({ rankedAt: new Date(Date.now() - (index * 3 + person + 1) * 5 * 3_600_000) }).where(eq(collectionItem.id, item.id));
    await addWant(db, id, want);
    await db.update(collectionItem).set({ createdAt: new Date(Date.now() - (person + 2) * 9 * 3_600_000) }).where(and(eq(collectionItem.userId, id), eq(collectionItem.label, "want")));
    await logWear(db, id, loved[person], day(person), day(0));
    const list = await createList(db, id, title);
    for (const slug of scents) await setOnList(db, id, list, slug, true);
    await saveList(db, id, list, { title, isPublic: true });
  }
}

/** Makes one account friends with all of them. */
export async function befriendDemoPeople(db: Database, userId: string, handle: string, liked: string) {
  for (const [person, { name }] of FRIENDS.entries()) {
    const id = `${DEMO_ID_PREFIX}friend-${person}`;
    await followPerson(db, userId, handleOf(name));
    await followPerson(db, id, handle);
    await giveGoodNose(db, id, handle, liked, true);
  }
  await passScentOn(db, `${DEMO_ID_PREFIX}friend-0`, handle, "xerjoff-naxos-edp");
}
