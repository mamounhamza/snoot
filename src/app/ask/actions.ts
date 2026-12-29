"use server";

import { getDb } from "@/db/client";
import { askInput, type AskInput, type NezAnswer } from "@/domain/nez";
import { UserError } from "@/server/errors";
import { askNez } from "@/server/nez";
import { currentUser } from "@/server/session";
import type { ActionResult } from "../actions";

/** Open to guests, who get the simple version. The account comes from the cookie, never from the page. */
export async function askNezAction(input: AskInput): Promise<ActionResult<NezAnswer>> {
  const checked = askInput.safeParse(input);
  if (!checked.success) return { ok: false, message: checked.error.issues[0]?.message ?? "Say that another way." };
  try {
    const user = await currentUser();
    return { ok: true, data: await askNez(getDb(), user?.id ?? null, checked.data) };
  } catch (error) {
    if (error instanceof UserError) return { ok: false, message: error.message };
    console.error(error);
    return { ok: false, message: "Nez lost the scent. Try again." };
  }
}
