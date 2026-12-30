import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "./auth";

/** Cached per request, so a layout and its page share one lookup. */
const currentSession = cache(async () => {
  // Reading headers first tells Next.js to skip this page at build time, before the database is touched.
  const requestHeaders = await headers();
  return getAuth().api.getSession({ headers: requestHeaders });
});

export const currentUser = async () => (await currentSession())?.user ?? null;
export const currentSessionId = async () => (await currentSession())?.session.id ?? "";

export async function requireUser() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  return user;
}
