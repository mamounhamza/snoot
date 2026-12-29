import { and, eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Database } from "@/db/client";
import { collectionItem, matchupVote } from "@/db/schema";
import { removeItem, setLabel } from "@/server/collection";
import { importGuestList } from "@/server/guest";
import { answerRanking, cancelRanking, currentRanking, startRanking, undoRanking } from "@/server/ranking";
import { findVote } from "@/server/votes";
import { createTestDb, createUser, idOf, order, rank } from "./helpers";

const [A, B, C, D] = ["dior-sauvage-edt", "creed-aventus-edp", "chanel-no-5-edp", "lattafa-khamrah-edp"];

let db: Database;
let close: () => Promise<void>;
let me: string;
beforeAll(async () => ({ db, close } = await createTestDb()));
afterAll(() => close());
beforeEach(async () => { me = await createUser(db); });

const voteCount = async (userId = me) => (await db.select().from(matchupVote).where(eq(matchupVote.userId, userId))).length;
const answer = (slug: string, step: number, choice: "newcomer" | "opponent" | "tie") => answerRanking(db, me, { slug, step, choice });

describe("ranking", () => {
  it("places the first item at once and the next by comparison", async () => {
    await rank(db, me, A);
    await rank(db, me, B, "loved", ["newcomer"]);
    expect(await order(db, me)).toEqual([B, A]);
    expect(await findVote(db, me, idOf(A), idOf(B))).toBe(idOf(B));
  });

  it("only compares within the chosen group", async () => {
    await rank(db, me, A, "loved");
    const state = await rank(db, me, B, "fine");
    expect(state.choices).toEqual([]);
    expect(await voteCount()).toBe(0);
  });

  it("puts a tie directly below and saves no vote", async () => {
    await rank(db, me, A);
    await rank(db, me, B);
    await rank(db, me, C);
    await rank(db, me, D, "loved", ["tie"]);
    expect(await order(db, me)).toEqual([A, B, D, C]);
    expect(await findVote(db, me, idOf(D), idOf(B))).toBeNull();
  });

  it("refuses to rank something they only want to try or don't have", async () => {
    await setLabel(db, me, A, "want");
    await expect(startRanking(db, me, A, "loved")).rejects.toThrow("Try it first");
    await expect(startRanking(db, me, B, "loved")).rejects.toThrow("Add this fragrance");
  });

  it("resumes after the page is closed", async () => {
    for (const slug of [A, B, C]) await rank(db, me, slug);
    await setLabel(db, me, D, "sample");
    await startRanking(db, me, D, "loved");
    await answer(D, 0, "newcomer");
    expect(await currentRanking(db, me)).toMatchObject({ slug: D, choices: ["newcomer"], status: "active" });
  });

  it("ignores a double tap", async () => {
    for (const slug of [A, B, C]) await rank(db, me, slug);
    await setLabel(db, me, D, "sample");
    await startRanking(db, me, D, "loved");
    const [first, second] = await Promise.all([answer(D, 0, "opponent"), answer(D, 0, "opponent")]);
    expect(first.choices).toEqual(["opponent"]);
    expect(second.choices).toEqual(["opponent"]);
  });

  it("starts the questions over if the list changed meanwhile", async () => {
    for (const slug of [A, B, C]) await rank(db, me, slug);
    await setLabel(db, me, D, "sample");
    await startRanking(db, me, D, "loved");
    await removeItem(db, me, B);
    const state = await answer(D, 0, "newcomer");
    expect(state).toMatchObject({ status: "active", choices: [], group: [idOf(A), idOf(C)] });
  });
});

describe("undo", () => {
  it("takes back one answer at a time", async () => {
    for (const slug of [A, B, C]) await rank(db, me, slug);
    await setLabel(db, me, D, "sample");
    await startRanking(db, me, D, "loved");
    await answer(D, 0, "newcomer");
    expect((await undoRanking(db, me, D))!.choices).toEqual([]);
    expect(await undoRanking(db, me, D)).toBeNull();
    expect(await voteCount()).toBe(2);
  });

  it("takes back a finished ranking and its vote", async () => {
    await rank(db, me, A);
    await rank(db, me, B, "loved", ["newcomer"]);
    const state = await undoRanking(db, me, B);
    expect(state).toMatchObject({ status: "active", choices: [] });
    expect(await order(db, me)).toEqual([A]);
    expect(await voteCount()).toBe(0);
  });

  it("brings back the old place and the old vote after a re-rank", async () => {
    await rank(db, me, A);
    await rank(db, me, B, "loved", ["newcomer"]);
    await rank(db, me, B, "loved", ["opponent"]);
    expect(await order(db, me)).toEqual([A, B]);
    expect(await findVote(db, me, idOf(A), idOf(B))).toBe(idOf(A));
    await undoRanking(db, me, B);
    expect(await order(db, me)).toEqual([B, A]);
    expect(await findVote(db, me, idOf(A), idOf(B))).toBe(idOf(B));
  });

  it("brings back the old group", async () => {
    await rank(db, me, A);
    await rank(db, me, B);
    await rank(db, me, A, "disliked");
    expect(await order(db, me)).toEqual([B]);
    await undoRanking(db, me, A);
    expect(await order(db, me)).toEqual([A, B]);
    expect(await order(db, me, "disliked")).toEqual([]);
  });
});

describe("re-rank and removal", () => {
  it("keeps the old place until the new one is found", async () => {
    for (const slug of [A, B, C]) await rank(db, me, slug);
    await startRanking(db, me, A, "loved");
    expect(await order(db, me)).toEqual([A, B, C]);
    await cancelRanking(db, me);
    expect(await order(db, me)).toEqual([A, B, C]);
    await rank(db, me, A, "loved", ["opponent"]);
    expect(await order(db, me)).toEqual([B, C, A]);
  });

  it("closes the gap after a removal", async () => {
    for (const slug of [A, B, C]) await rank(db, me, slug);
    await removeItem(db, me, B);
    expect(await order(db, me)).toEqual([A, C]);
    const rows = await db.select({ position: collectionItem.position }).from(collectionItem).where(eq(collectionItem.userId, me));
    expect(rows.map((row) => row.position).sort()).toEqual([0, 1]);
  });

  it("unranks something moved back to want to try", async () => {
    await rank(db, me, A);
    await rank(db, me, B);
    await setLabel(db, me, A, "want");
    expect(await order(db, me)).toEqual([B]);
    const [item] = await db.select().from(collectionItem).where(and(eq(collectionItem.userId, me), eq(collectionItem.fragranceId, idOf(A))));
    expect(item).toMatchObject({ label: "want", reaction: null, position: null });
  });
});

describe("guest progress", () => {
  const list = {
    items: [
      { slug: A, label: "full_bottle", reaction: "loved" },
      { slug: B, label: "sample", reaction: "loved" },
      { slug: C, label: "tried", reaction: "disliked" },
    ],
    votes: [{ winner: A, loser: B }],
  };

  it("moves into a new account once", async () => {
    expect(await importGuestList(db, me, list)).toBe(true);
    expect(await order(db, me)).toEqual([A, B]);
    expect(await order(db, me, "disliked")).toEqual([C]);
    expect(await findVote(db, me, idOf(A), idOf(B))).toBe(idOf(A));
    expect(await importGuestList(db, me, list)).toBe(false);
  });

  it("rejects a list that was tampered with", async () => {
    const bad = [
      { ...list, votes: [{ winner: A, loser: D }] },
      { ...list, items: [...list.items, { slug: D, label: "tried", reaction: "loved" }] },
      { items: [list.items[0], list.items[0]], votes: [] },
      { items: [{ slug: A, label: "want", reaction: "loved" }], votes: [] },
    ];
    for (const payload of bad) await expect(importGuestList(db, me, payload)).rejects.toThrow();
    await expect(importGuestList(db, me, { items: [{ ...list.items[0], slug: "missing" }], votes: [] })).rejects.toThrow();
    expect(await order(db, me)).toEqual([]);
  });
});
