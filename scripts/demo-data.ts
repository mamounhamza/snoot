/**
 * Fills a SEPARATE database with made-up people and votes, for looking around only.
 * Nothing runs this by default, and every page shows a banner while this data is loaded.
 *   npm run demo
 */
import { rmSync } from "node:fs";
import { DEMO_ID_PREFIX } from "@/config/demo";

process.env.DATABASE_DIR = "data/demo";
// Always the local folder, even when a database server is set up.
process.env.DATABASE_URL = "";
rmSync("data/demo", { recursive: true, force: true });

const { closeDb, getClient, getDb } = await import("@/db/client");
const { runMigrations, seedCatalog } = await import("@/db/setup");
const { user } = await import("@/db/schema");
const { setLabel } = await import("@/server/collection");
const { voteOnMatchup } = await import("@/server/votes");

await runMigrations(getClient());
const db = getDb();
await seedCatalog(db);

const popular = [
  "dior-sauvage-edt", "chanel-bleu-de-chanel-edp", "creed-aventus-edp", "armaf-club-de-nuit-intense-man-edt", "lattafa-khamrah-edp", "kilian-angels-share-edp",
  "maison-francis-kurkdjian-baccarat-rouge-540-edp", "tom-ford-lost-cherry-edp", "maison-alhambra-lovely-cherie-edp", "parfums-de-marly-delina-edp", "maison-alhambra-delilah-edp",
  "yves-saint-laurent-libre-edp", "carolina-herrera-good-girl-edp", "jean-paul-gaultier-le-male-edt",
];
for (let person = 0; person < 26; person++) {
  const id = `${DEMO_ID_PREFIX}${person}`;
  await db.insert(user).values({ id, name: `Demo person ${person + 1}`, email: `${id}@demo.invalid` });
  for (const slug of popular) await setLabel(db, id, slug, "full_bottle");
  // The pattern is arbitrary. It only makes some matchups close and others lopsided.
  for (let i = 1; i < popular.length; i++) {
    const [first, second] = (person * 7 + i * 5) % 11 < i + 2 ? [popular[i - 1], popular[i]] : [popular[i], popular[i - 1]];
    await voteOnMatchup(db, id, first, second);
  }
}
const { addDemoFriends } = await import("./demo-friends");
await addDemoFriends(db);
await closeDb();
console.log("Made-up demo data is ready in data/demo. Follow demo-robin, demo-noor or demo-theo to see the friends pages.");
