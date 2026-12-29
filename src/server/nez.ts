import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { basicAnswer, catalogText, checkedPicks, hasNotes, INSTRUCTIONS, nezReply, question, shorten, type AskInput, type BasicReason, type NezAnswer, type NezScent } from "@/domain/nez";
import { listDupes } from "./dupes";
import { listFragrances } from "./fragrances";
import { limitAction } from "./limits";
import type { Db } from "./lists";

/** Claude is only used when the owner of the site has set it up. Checked on every question, so no restart surprises. */
export const nezIsLive = () => Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_PROFILE);

let client: Anthropic | undefined;

/**
 * A ceiling on what one day can cost, over everybody together. It is kept in memory, so it
 * starts again when the server does. A site with several servers would need it in the database.
 */
const today = { day: "", asked: 0 };
function withinDailyLimit(): boolean {
  // Zero is a real answer: it switches Claude off without removing the key.
  const wanted = Number(process.env.NEZ_DAILY_LIMIT?.trim() || 200);
  const limit = Number.isFinite(wanted) && wanted >= 0 ? wanted : 200;
  const day = new Date().toISOString().slice(0, 10);
  if (today.day !== day) Object.assign(today, { day, asked: 0 });
  return ++today.asked <= limit;
}

async function nezScents(db: Db): Promise<NezScent[]> {
  // `null` leaves out scents that people submitted and nobody has checked yet.
  const [everything, pairs] = await Promise.all([listFragrances(db, null), listDupes(db)]);
  const like = new Map<string, NezScent["like"]>();
  const add = (from: string, to: string, closeness: NezScent["like"][number]["closeness"]) => like.set(from, [...(like.get(from) ?? []), { slug: to, closeness }]);
  for (const { original, dupe, closeness } of pairs) {
    add(original.slug, dupe.slug, closeness);
    add(dupe.slug, original.slug, closeness);
  }
  // Without notes there is nothing to match on, unless people already compare it to something.
  return everything.filter((scent) => hasNotes(scent) || like.has(scent.slug)).map(({ slug, name, brand, concentration, segment, families, seasons, notes, priceUsd, sizeMl }) =>
    ({ slug, name, brand, concentration, segment, families, seasons, notes, priceUsd, sizeMl, like: like.get(slug) ?? [] }));
}

/**
 * Claude answers people with an account. Everyone else, and every failure, gets the simple
 * version instead of an error. Only the typed words and our own catalog are sent, never who is asking.
 */
export async function askNez(db: Db, userId: string | null, input: AskInput): Promise<NezAnswer> {
  const scents = await nezScents(db);
  const basic = (reason: BasicReason): NezAnswer => ({ mode: "basic", reason, ...basicAnswer(input, scents) });
  if (!nezIsLive()) return basic("off");
  if (!userId) return basic("guest");
  await limitAction(db, userId, "nez");
  if (!withinDailyLimit()) return basic("trouble");
  try {
    return await askClaude(scents, input) ?? basic("trouble");
  } catch (error) {
    // The words people typed stay out of the log.
    if (error instanceof Anthropic.AuthenticationError) console.error("Nez: the Claude key was refused.");
    else if (error instanceof Anthropic.RateLimitError) console.error("Nez: Claude's rate limit was reached.");
    else if (error instanceof Anthropic.APIError) console.error(`Nez: Claude answered with an error (${error.status ?? "no connection"}).`);
    else console.error("Nez: the answer couldn't be read.", error instanceof Error ? error.name : "");
    return basic("trouble");
  }
}

async function askClaude(scents: NezScent[], input: AskInput): Promise<NezAnswer | null> {
  client ??= new Anthropic({ timeout: 40_000, maxRetries: 1 });
  const response = await client.beta.messages.parse({
    model: "claude-opus-5-6",
    max_tokens: 4000,
    // If a safety check stops the first model, the API asks another one in the same call.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: `${INSTRUCTIONS}${catalogText(scents)}\n</catalog>`, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: question(input, new Map(scents.map((scent) => [scent.slug, scent.name]))) }],
    // Picking from a list is quick work, and people are waiting.
    output_config: { effort: "low", format: betaZodOutputFormat(nezReply) },
  });
  if (response.stop_reason !== "end_turn" || !response.parsed_output) return null;
  const { reply, picks } = response.parsed_output;
  const kept = checkedPicks(picks, scents);
  // All of its picks were made up, so the sentence about them is worthless too.
  if (picks.length > 0 && kept.length === 0) return null;
  if (kept.length === 0 && reply.trim() === "") return null;
  return { mode: "claude", reason: null, reply: shorten(reply, 400), picks: kept };
}
