import "server-only";
import { like } from "drizzle-orm";
import { getDb } from "@/db/client";
import { user } from "@/db/schema";
import { DEMO_ID_PREFIX } from "@/config/demo";

/** Checks the data itself rather than a setting, so made-up votes can never be shown without the banner. */
export async function hasDemoData(): Promise<boolean> {
  const found = await getDb().select({ id: user.id }).from(user).where(like(user.id, `${DEMO_ID_PREFIX}%`)).limit(1);
  return found.length > 0;
}
