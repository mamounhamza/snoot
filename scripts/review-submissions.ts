/**
 * Local admin tool. Stop the app first, because PGlite allows one process at a time.
 *   npm run submissions                   list what is waiting
 *   npm run submissions approve <slug>    add it to the public catalog
 *   npm run submissions reject <slug>     turn it down
 */
import { and, eq } from "drizzle-orm";
import { closeDb, getDb } from "@/db/client";
import { fragrance } from "@/db/schema";

if (process.argv.includes("--live") && !process.env.DATABASE_URL) {
  console.error("Put DATABASE_URL=<the address from your database host> in a file named .env.live, then run this again.");
  process.exit(1);
}
const [action = "list", slug] = process.argv.slice(2).filter((word) => word !== "--live");
const db = getDb();
const waiting = eq(fragrance.status, "pending");

if (action === "list") {
  const rows = await db.select().from(fragrance).where(waiting);
  if (rows.length === 0) console.log("Nothing is waiting for review.");
  for (const row of rows) console.log(`${row.slug}\n  ${row.brand}, ${row.name}, ${row.concentration ?? "concentration not given"}\n`);
} else if ((action === "approve" || action === "reject") && slug) {
  const status = action === "approve" ? "approved" as const : "rejected" as const;
  const [row] = await db.update(fragrance).set({ status }).where(and(eq(fragrance.slug, slug), waiting)).returning();
  console.log(row ? `${row.brand} ${row.name} is now ${status}.` : "No waiting submission has that slug.");
} else {
  console.log("Use: npm run submissions [list | approve <slug> | reject <slug>]");
}
await closeDb();
