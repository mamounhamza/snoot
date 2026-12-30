import { sql } from "drizzle-orm";
import { actionLimit } from "@/db/schema";
import { UserError } from "./errors";
import type { Db } from "./lists";

/** Login and signup limits are in auth.ts, because Better Auth enforces those itself. */
export const LIMITS = {
  submit: { max: 10, windowMs: 60 * 60 * 1000 },
  // One import can add 200 rows.
  import: { max: 10, windowMs: 60 * 60 * 1000 },
  vote: { max: 60, windowMs: 60 * 1000 },
  // Generous, because filling in a forgotten month is fine.
  wear: { max: 120, windowMs: 60 * 60 * 1000 },
  // Drawing a picture is the slowest thing the site does.
  share: { max: 60, windowMs: 60 * 60 * 1000 },
  // Following, liking and passing scents on. Enough for a busy evening, too few to flood anyone.
  social: { max: 200, windowMs: 60 * 60 * 1000 },
  pass: { max: 30, windowMs: 60 * 60 * 1000 },
  list: { max: 300, windowMs: 60 * 60 * 1000 },
  // Password resets and confirmations to one person, so nobody can flood an inbox.
  email: { max: 6, windowMs: 60 * 60 * 1000 },
  // Each question to Claude costs the owner money.
  nez: { max: 20, windowMs: 60 * 60 * 1000 },
} as const;

/**
 * Counts in fixed time windows. One statement does the check and the increase, so
 * parallel requests can't slip past the limit together.
 */
export async function limitAction(db: Db, userId: string, action: keyof typeof LIMITS, now = Date.now()) {
  const { max, windowMs } = LIMITS[action];
  const windowStart = Math.floor(now / windowMs) * windowMs;
  const [row] = await db.insert(actionLimit)
    .values({ userId, action, windowStart, count: 1 })
    .onConflictDoUpdate({
      target: [actionLimit.userId, actionLimit.action],
      set: {
        count: sql`case when ${actionLimit.windowStart} = ${windowStart} then ${actionLimit.count} + 1 else 1 end`,
        windowStart,
      },
    })
    .returning({ count: actionLimit.count });
  if (row.count > max) throw new UserError("That's a lot at once. Wait a little and try again.");
}
