import { eq } from "drizzle-orm";
import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Database } from "@/db/client";
import * as schema from "@/db/schema";
import { exportAccount, exportCsv } from "@/server/account";
import { createAuth } from "@/server/auth";
import { listCollection, removeItem, saveDetails, setLabel } from "@/server/collection";
import { findFragrance, submitFragrance } from "@/server/fragrances";
import { LIMITS, limitAction } from "@/server/limits";
import { hideProfile, publishProfile, readPublicProfile } from "@/server/profiles";
import { answerRanking, startRanking, undoRanking } from "@/server/ranking";
import { applyVoteToRanking, decidedMatchups, findVote, publicResult, voteOnMatchup } from "@/server/votes";
import { listWears, logWear, removeWear } from "@/server/wears";
import { createTestDb, createUser, idOf, order, rank } from "./helpers";

const [A, B, C, D] = ["dior-sauvage-edt", "creed-aventus-edp", "chanel-no-5-edp", "lattafa-khamrah-edp"];
const noDetails = { notes: "", price: "", seasons: [], occasions: [] };

let db: Database;
let close: () => Promise<void>;
let me: string;
let other: string;
beforeAll(async () => ({ db, close } = await createTestDb()));
afterAll(() => close());
beforeEach(async () => {
  me = await createUser(db, "Me");
  other = await createUser(db, "Other");
});

async function owner(...slugs: string[]) {
  const id = await createUser(db);
  for (const slug of slugs) await setLabel(db, id, slug, "full_bottle");
  return id;
}

describe("matchup votes", () => {
  it("keeps one vote per pair, whichever way round it is cast", async () => {
    const id = await owner(A, B);
    await voteOnMatchup(db, id, A, B);
    await voteOnMatchup(db, id, B, A);
    await voteOnMatchup(db, id, B, A);
    const votes = await db.select().from(schema.matchupVote).where(eq(schema.matchupVote.userId, id));
    expect(votes).toHaveLength(1);
    expect(votes[0].winnerId).toBe(idOf(B));
  });

  it("is blocked by the database if stored the wrong way round", async () => {
    const [low, high] = [idOf(A), idOf(B)].sort();
    await expect(db.insert(schema.matchupVote).values({ userId: me, lowId: high, highId: low, winnerId: low })).rejects.toThrow();
    await expect(db.insert(schema.matchupVote).values({ userId: me, lowId: low, highId: high, winnerId: idOf(C) })).rejects.toThrow();
  });

  it("only accepts votes from owners of both", async () => {
    const id = await owner(A);
    await expect(voteOnMatchup(db, id, A, B)).rejects.toThrow("Only owners vote");
    await setLabel(db, id, B, "tried");
    await expect(voteOnMatchup(db, id, A, B)).rejects.toThrow("Only owners vote");
    await setLabel(db, id, B, "decant");
    await expect(voteOnMatchup(db, id, A, B)).resolves.toBeNull();
  });

  it("shows nothing at 19 votes, a result at 20, and follows ownership", async () => {
    const voters: string[] = [];
    for (let i = 0; i < 19; i++) {
      const id = await owner(C, D);
      await voteOnMatchup(db, id, ...((i < 12 ? [C, D] : [D, C]) as [string, string]));
      voters.push(id);
    }
    // Someone who only tried them made a real choice, but it must not be the 20th vote.
    await rank(db, me, C, "loved", [], "tried");
    await rank(db, me, D, "loved", ["newcomer"], "tried");
    expect(await findVote(db, me, idOf(C), idOf(D))).toBe(idOf(D));
    expect(await publicResult(db, idOf(C), idOf(D))).toEqual({ status: "waiting", needed: 20 });
    expect(await decidedMatchups(db)).toEqual([]);

    // It counts once they own both, whichever way round the page asks.
    await setLabel(db, me, C, "sample");
    await setLabel(db, me, D, "decant");
    expect(await publicResult(db, idOf(C), idOf(D))).toEqual({ status: "ready", total: 20, percentA: 60, percentB: 40 });
    expect(await publicResult(db, idOf(D), idOf(C))).toMatchObject({ percentA: 40, percentB: 60 });
    expect(await decidedMatchups(db)).toHaveLength(1);

    // Selling, finishing, removing or deleting takes it out again.
    for (const gone of ["tried", "used_up"] as const) {
      await setLabel(db, voters[0], C, gone);
      expect((await publicResult(db, idOf(C), idOf(D))).status, gone).toBe("waiting");
      await setLabel(db, voters[0], C, "full_bottle");
    }
    expect((await publicResult(db, idOf(C), idOf(D))).status).toBe("ready");
    await removeItem(db, voters[1], D);
    expect((await publicResult(db, idOf(C), idOf(D))).status).toBe("waiting");
  });

  it("offers to update the ranking but never does it alone", async () => {
    await rank(db, me, A);
    await rank(db, me, B);
    expect(await voteOnMatchup(db, me, B, A)).toEqual({ winner: "Aventus", loser: "Sauvage", joins: null });
    expect(await order(db, me)).toEqual([A, B]);
    await applyVoteToRanking(db, me, A, B);
    expect(await order(db, me)).toEqual([B, A]);
    expect(await voteOnMatchup(db, me, B, A)).toBeNull();
  });

  it("limits how many pictures one person can have drawn", async () => {
    const now = Date.UTC(2026, 0, 1);
    for (let i = 0; i < LIMITS.share.max; i++) await limitAction(db, me, "share", now);
    await expect(limitAction(db, me, "share", now)).rejects.toThrow("at once");
    await limitAction(db, other, "share", now);
  });

  it("limits how fast votes can be sent", async () => {
    const now = 1_800_000_000_000;
    for (let i = 0; i < LIMITS.vote.max; i++) await limitAction(db, me, "vote", now);
    await expect(limitAction(db, me, "vote", now)).rejects.toThrow("at once");
    await limitAction(db, other, "vote", now);
    await limitAction(db, me, "vote", now + LIMITS.vote.windowMs);
  });
});

describe("one person can't reach another's data", () => {
  it("keeps collections, notes, rankings and wears apart", async () => {
    await rank(db, other, A);
    await rank(db, other, B);
    await saveDetails(db, other, A, { ...noDetails, notes: "secret", price: "85.50" });
    await logWear(db, other, A, "2026-06-15", "2026-06-15");

    await expect(saveDetails(db, me, A, { ...noDetails, notes: "changed" })).rejects.toThrow("Add this fragrance");
    await removeItem(db, me, A);
    await removeWear(db, me, A, "2026-06-15");
    await expect(answerRanking(db, me, { slug: B, step: 0, choice: "newcomer" })).rejects.toThrow();
    await expect(undoRanking(db, me, B)).rejects.toThrow("nothing to undo");
    await expect(applyVoteToRanking(db, me, A, B)).rejects.toThrow("Vote on this matchup first");

    expect(await listCollection(db, me)).toEqual([]);
    expect(await listWears(db, me)).toEqual([]);
    expect(JSON.stringify(await exportAccount(db, me))).not.toContain("secret");
    expect(await order(db, other)).toEqual([A, B]);
    expect(await listWears(db, other)).toHaveLength(1);
    const saved = (await exportAccount(db, other)).collection.find((item) => item.slug === A)!;
    expect(saved).toMatchObject({ notes: "secret", pricePaid: 85.5 });
  });

  it("keeps submissions private until approved", async () => {
    const mine = await submitFragrance(db, me, { name: "Night Garden", brand: "Tiny House", concentration: null });
    expect(await findFragrance(db, mine.slug, me)).not.toBeNull();
    expect(await findFragrance(db, mine.slug, other)).toBeNull();
    expect(await findFragrance(db, mine.slug, null)).toBeNull();
    await expect(setLabel(db, other, mine.slug, "tried")).rejects.toThrow("couldn't find");
    await db.update(schema.fragrance).set({ status: "approved" }).where(eq(schema.fragrance.id, mine.id));
    expect(await findFragrance(db, mine.slug, null)).not.toBeNull();
  });

  it("rejects bad submissions and repeats", async () => {
    await expect(submitFragrance(db, me, { name: " ", brand: "X", concentration: null })).rejects.toThrow();
    await expect(submitFragrance(db, me, { name: "X", brand: "Y", concentration: "Fog" })).rejects.toThrow();
    await expect(submitFragrance(db, me, { name: "sauvage", brand: "DIOR", concentration: null })).rejects.toThrow("already here");
  });
});

describe("profiles", () => {
  it("are private by default and can be turned off again", async () => {
    await rank(db, me, A);
    expect(await readPublicProfile(db, "me-handle")).toBeNull();
    await publishProfile(db, me, "me-handle");
    expect((await readPublicProfile(db, "me-handle"))!.entries).toHaveLength(1);
    await hideProfile(db, me);
    expect(await readPublicProfile(db, "me-handle")).toBeNull();
  });

  it("never include email, notes, prices, wishes or unapproved submissions", async () => {
    await rank(db, me, A);
    await setLabel(db, me, C, "want");
    await saveDetails(db, me, A, { ...noDetails, notes: "my-secret-note", price: "123.45" });
    const mine = await submitFragrance(db, me, { name: "Hidden Draft", brand: "Tiny House", concentration: null });
    await rank(db, me, mine.slug);
    await publishProfile(db, me, "careful");
    const profile = await readPublicProfile(db, "careful");
    expect(profile!.entries.map((entry) => entry.slug)).toEqual([A]);
    const sent = JSON.stringify(profile);
    for (const secret of ["@test.invalid", "my-secret-note", "123", "Hidden Draft", "Chanel", me]) expect(sent).not.toContain(secret);
  });

  it("need a free, valid link name", async () => {
    await publishProfile(db, me, "taken-name");
    await expect(publishProfile(db, other, "Taken-Name")).rejects.toThrow("taken");
    for (const bad of ["ab", "has space", "-dash", "a/b", "x".repeat(25)]) await expect(publishProfile(db, other, bad)).rejects.toThrow();
  });
});

describe("export", () => {
  it("writes the list as a spreadsheet", async () => {
    await rank(db, me, A);
    await saveDetails(db, me, A, { ...noDetails, notes: "=evil()", price: "85", seasons: ["summer"] });
    const [, row] = (await exportCsv(db, me)).split("\r\n");
    expect(row).toMatch(/^1,10\.0,Dior,Sauvage,Eau de Toilette,Full bottle,loved,summer,,85,'=evil\(\),/);
  });
});

describe("wear log", () => {
  it("counts once a day and rejects the future", async () => {
    await setLabel(db, me, A, "sample");
    await logWear(db, me, A, "2026-06-15", "2026-06-15");
    await logWear(db, me, A, "2026-06-15", "2026-06-15");
    expect(await listWears(db, me)).toHaveLength(1);
    await expect(logWear(db, me, A, "2026-06-20", "2026-06-15")).rejects.toThrow("Check the date");
    await expect(logWear(db, me, B, "2026-06-15", "2026-06-15")).rejects.toThrow("Add this fragrance");
  });
});

describe("accounts through the real auth handler", () => {
  let auth: ReturnType<typeof createAuth>;
  beforeAll(() => { auth = createAuth(db, "test-secret-that-is-long-enough-123456"); });
  const origin = "http://localhost:3000";

  const post = (path: string, body: object, cookie = "", ip = "10.0.0.1") =>
    auth.handler(new Request(`${origin}/api/auth${path}`, {
      method: "POST",
      headers: { "content-type": "application/json", origin, cookie, "x-forwarded-for": ip },
      body: JSON.stringify(body),
    }));
  const cookieFrom = (response: Response) => response.headers.getSetCookie().map((line) => line.split(";")[0]).join("; ");

  it("deletes the account and everything that belongs to it", async () => {
    const password = "correct horse battery";
    const signUp = await post("/sign-up/email", { name: "Leaver", email: "leaver@test.invalid", password });
    expect(signUp.status).toBe(200);
    const cookie = cookieFrom(signUp);
    const id = (await signUp.json()).user.id as string;

    await rank(db, id, A);
    await rank(db, id, B);
    await startRanking(db, id, A, "loved");
    await logWear(db, id, A, "2026-06-15", "2026-06-15");
    await publishProfile(db, id, "leaver");
    const draft = await submitFragrance(db, id, { name: "Unapproved", brand: "Leaver", concentration: null });
    const kept = await submitFragrance(db, id, { name: "Approved", brand: "Leaver", concentration: null });
    await db.update(schema.fragrance).set({ status: "approved" }).where(eq(schema.fragrance.id, kept.id));

    expect((await post("/delete-user", {}, cookie)).status).toBe(400);
    expect((await post("/delete-user", { password: "wrong password" }, cookie)).status).toBe(400);
    expect((await post("/delete-user", { password }, cookie)).status).toBe(200);

    // Checks every table that points to a user, including ones added later.
    for (const table of Object.values(schema).filter((value) => value instanceof PgTable)) {
      const column = getTableConfig(table).columns.find((candidate) => candidate.name === "user_id");
      if (column) expect(await db.select().from(table).where(eq(column, id)), getTableConfig(table).name).toEqual([]);
    }
    expect(await db.select().from(schema.user).where(eq(schema.user.id, id))).toEqual([]);
    expect(await db.select().from(schema.fragrance).where(eq(schema.fragrance.id, draft.id))).toEqual([]);
    const [survivor] = await db.select().from(schema.fragrance).where(eq(schema.fragrance.id, kept.id));
    expect(survivor.submittedBy).toBeNull();
    expect((await post("/sign-in/email", { email: "leaver@test.invalid", password }, "", "10.0.0.9")).status).toBe(401);
  });

  it("changes the password only for someone who knows the old one, and signs other devices out", async () => {
    const [old, next] = ["the first password", "the second password"];
    const login = (password: string, ip: string) => post("/sign-in/email", { email: "changer@test.invalid", password }, "", ip);
    const here = cookieFrom(await post("/sign-up/email", { name: "Changer", email: "changer@test.invalid", password: old }, "", "10.0.0.20"));
    const elsewhere = cookieFrom(await login(old, "10.0.0.21"));
    const isIn = async (cookie: string) => (await (await auth.handler(new Request(`${origin}/api/auth/get-session`, { headers: { cookie } }))).json()) !== null;
    expect(await isIn(elsewhere)).toBe(true);

    const change = (currentPassword: string, newPassword: string, cookie = here) =>
      post("/change-password", { currentPassword, newPassword, revokeOtherSessions: true }, cookie, "10.0.0.22");
    expect((await change("a wrong password", next)).status).toBe(400);
    expect((await change(old, "short")).status).toBe(400);
    expect((await change(old, next, "")).status).toBe(401);
    const changed = await change(old, next);
    expect(changed.status).toBe(200);
    expect(await isIn(cookieFrom(changed))).toBe(true);
    expect(await isIn(elsewhere)).toBe(false);
    expect((await login(old, "10.0.0.23")).status).toBe(401);
    expect((await login(next, "10.0.0.24")).status).toBe(200);

    const tries = [];
    for (let i = 0; i < 6; i++) tries.push((await post("/change-password", { currentPassword: "guess number " + i, newPassword: next }, cookieFrom(changed), "10.0.0.25")).status);
    expect(tries.at(-1)).toBe(429);
  });

  it("changes the name, within the same limit as at signup", async () => {
    const cookie = cookieFrom(await post("/sign-up/email", { name: "Before", email: "renamer@test.invalid", password: "long enough pass" }, "", "10.0.0.26"));
    expect((await post("/update-user", { name: "  After " }, cookie, "10.0.0.26")).status).toBe(200);
    expect((await db.select().from(schema.user).where(eq(schema.user.email, "renamer@test.invalid")))[0].name).toBe("After");
    for (const name of ["   ", "N".repeat(41)]) expect((await post("/update-user", { name }, cookie, "10.0.0.26")).status).toBe(400);
  });

  it("keeps no profile picture, however it is sent", async () => {
    const email = "picture@test.invalid";
    const image = "data:image/png;base64,AAAA";
    const cookie = cookieFrom(await post("/sign-up/email", { name: "Pic", email, password: "long enough pass", image }, "", "10.0.0.27"));
    const stored = async () => (await db.select().from(schema.user).where(eq(schema.user.email, email)))[0].image;
    expect(await stored()).toBeNull();
    await post("/update-user", { image }, cookie, "10.0.0.27");
    expect(await stored()).toBeNull();
  });

  it("offers no way to test a password other than signing in", async () => {
    const cookie = cookieFrom(await post("/sign-up/email", { name: "Checker", email: "checker@test.invalid", password: "long enough pass" }, "", "10.0.0.28"));
    expect((await post("/verify-password", { password: "long enough pass" }, cookie, "10.0.0.28")).status).toBe(404);
  });

  it("never stores the password itself", async () => {
    await post("/sign-up/email", { name: "Keeper", email: "keeper@test.invalid", password: "plain text here" }, "", "10.0.0.2");
    expect(JSON.stringify(await db.select().from(schema.account))).not.toContain("plain text here");
  });

  it("limits login and signup attempts per address", async () => {
    const login = () => post("/sign-in/email", { email: "nobody@test.invalid", password: "wrong password" }, "", "10.0.0.3");
    const statuses = [];
    for (let i = 0; i < 9; i++) statuses.push((await login()).status);
    expect(statuses.slice(0, 8)).toEqual(Array(8).fill(401));
    expect(statuses[8]).toBe(429);

    const signups = [];
    for (let i = 0; i < 6; i++) {
      signups.push((await post("/sign-up/email", { name: "N", email: `many${i}@test.invalid`, password: "long enough pass" }, "", "10.0.0.4")).status);
    }
    expect(signups).toEqual([200, 200, 200, 200, 200, 429]);
  });

  it("rejects weak passwords and overlong names", async () => {
    expect((await post("/sign-up/email", { name: "N", email: "weak@test.invalid", password: "short" }, "", "10.0.0.5")).status).toBe(400);
    expect((await post("/sign-up/email", { name: "N".repeat(41), email: "long@test.invalid", password: "long enough pass" }, "", "10.0.0.5")).status).toBe(400);
  });
});
