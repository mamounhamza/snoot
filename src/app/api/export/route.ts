import type { NextRequest } from "next/server";
import { getDb } from "@/db/client";
import { exportAccount, exportCsv } from "@/server/account";
import { currentUser } from "@/server/session";

export async function GET(request: NextRequest) {
  const user = await currentUser();
  if (!user) return new Response("Sign in first.", { status: 401 });
  const isCsv = request.nextUrl.searchParams.get("format") === "csv";
  // The first character tells Excel the file is UTF-8, so accents survive.
  const body = isCsv ? `\uFEFF${await exportCsv(getDb(), user.id)}` : JSON.stringify(await exportAccount(getDb(), user.id), null, 2);
  return new Response(body, {
    headers: {
      "Content-Type": isCsv ? "text/csv; charset=utf-8" : "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="my-fragrances.${isCsv ? "csv" : "json"}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
