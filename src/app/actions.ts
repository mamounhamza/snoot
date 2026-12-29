"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/db/client";
import { LABELS, type Label } from "@/domain/labels";
import { CHOICES, REACTIONS, type Choice, type Reaction } from "@/domain/ranking";
import { addWant, importItems, removeItem, saveDetails, setLabel, undoWant } from "@/server/collection";
import { UserError } from "@/server/errors";
import { submitFragrance } from "@/server/fragrances";
import { importGuestList } from "@/server/guest";
import { hideProfile, publishProfile } from "@/server/profiles";
import { answerRanking, cancelRanking, startRanking, undoRanking } from "@/server/ranking";
import { currentUser } from "@/server/session";
import { applyVoteToRanking, voteOnMatchup } from "@/server/votes";
import { logWear, removeWear } from "@/server/wears";

export type ActionResult<T> = { ok: true; data: T } | { ok: false; message: string };

/**
 * Every action goes through here. The user id always comes from the session cookie,
 * never from the page, so nobody can act as someone else by editing a request.
 */
async function asUser<T>(work: (userId: string) => Promise<T>, changesPages = true): Promise<ActionResult<T>> {
  try {
    const user = await currentUser();
    if (!user) throw new UserError("Sign in again to continue.");
    const data = await work(user.id);
    if (changesPages) revalidatePath("/", "layout");
    return { ok: true, data };
  } catch (error) {
    if (error instanceof UserError) return { ok: false, message: error.message };
    if (error instanceof z.ZodError) return { ok: false, message: error.issues[0]?.message ?? "Check what you entered." };
    console.error(error);
    return { ok: false, message: "That didn't save. Try again." };
  }
}

const slugInput = z.string().min(1).max(200);

export async function setLabelAction(slug: string, label: Label) {
  return asUser((id) => setLabel(getDb(), id, slugInput.parse(slug), z.enum(LABELS).parse(label)));
}

export async function removeItemAction(slug: string) {
  return asUser((id) => removeItem(getDb(), id, slugInput.parse(slug)));
}

export async function addWantAction(slug: string) {
  return asUser((id) => addWant(getDb(), id, slugInput.parse(slug)));
}

export async function undoWantAction(slug: string) {
  return asUser((id) => undoWant(getDb(), id, slugInput.parse(slug)));
}

export async function importItemsAction(items: unknown) {
  return asUser((id) => importItems(getDb(), id, items));
}

export async function saveDetailsAction(slug: string, details: unknown) {
  return asUser((id) => saveDetails(getDb(), id, slugInput.parse(slug), details));
}

export async function startRankingAction(slug: string, reaction: Reaction) {
  return asUser((id) => startRanking(getDb(), id, slugInput.parse(slug), z.enum(REACTIONS).parse(reaction)));
}

const answerInput = z.object({ slug: slugInput, step: z.number().int().min(0), choice: z.enum(CHOICES) });

export async function answerRankingAction(answer: { slug: string; step: number; choice: Choice }) {
  // The page already shows the next question, so refreshing it would only add a flicker.
  return asUser((id) => answerRanking(getDb(), id, answerInput.parse(answer)), false);
}

export async function undoRankingAction(slug: string) {
  return asUser((id) => undoRanking(getDb(), id, slugInput.parse(slug)), false);
}

export async function cancelRankingAction() {
  return asUser((id) => cancelRanking(getDb(), id));
}

export async function submitFragranceAction(input: unknown) {
  return asUser(async (id) => (await submitFragrance(getDb(), id, input)).slug);
}

export async function voteAction(winnerSlug: string, loserSlug: string) {
  return asUser((id) => voteOnMatchup(getDb(), id, slugInput.parse(winnerSlug), slugInput.parse(loserSlug)), false);
}

export async function applyVoteAction(slugA: string, slugB: string) {
  return asUser((id) => applyVoteToRanking(getDb(), id, slugInput.parse(slugA), slugInput.parse(slugB)), false);
}

export async function importGuestAction(list: unknown) {
  return asUser((id) => importGuestList(getDb(), id, list));
}

export async function publishProfileAction(handle: string) {
  return asUser((id) => publishProfile(getDb(), id, handle));
}

export async function hideProfileAction() {
  return asUser((id) => hideProfile(getDb(), id));
}

export async function logWearAction(slug: string, wornOn: string) {
  return asUser((id) => logWear(getDb(), id, slugInput.parse(slug), wornOn));
}

export async function removeWearAction(slug: string, wornOn: string) {
  return asUser((id) => removeWear(getDb(), id, slugInput.parse(slug), wornOn));
}
