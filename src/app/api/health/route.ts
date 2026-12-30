import { sql } from "drizzle-orm";
import { getDb } from "@/db/client";

export const dynamic = "force-dynamic";

/** For an uptime checker: 200 when the site and its database work, 503 when they don't. */
export async function GET() {
  const ok = await getDb().execute(sql`select 1`).then(() => true, () => false);
  return Response.json({ ok }, { status: ok ? 200 : 503, headers: { "cache-control": "no-store" } });
}
