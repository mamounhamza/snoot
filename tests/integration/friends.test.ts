import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Database } from "@/db/client";
import type { Choice } from "@/domain/ranking";
import { exportAccount } from "@/server/account";
import { addWant, listCollection, setLabel } from "@/server/collection";
import {
  clearPassed, followPerson, friendScores, giveGoodNose, handleFrom, listFriends, matchAll, passScentOn, readBetween, readBoard, readCircle, readFeed,
  readNoses, readPassed, removeFollower, unfollowPerson, wornLately,
} from "@/server/friends";
import { hideProfile, publishProfile, readPublicProfile, saveSharing } from "@/server/profiles";
import { undoRanking } from "@/server/ranking";
import { createList, deleteList, listOwnLists, listPublicLists, readList, saveList, setOnList } from "@/server/scentLists";
import { logWear } from "@/server/wears";
import { createTestDb, createUser, idOf, rank } from "./helpers";

const [A, B, C, D, E] = ["creed-aventus-edp", "dior-sauvage-edt", "lattafa-khamrah-edp", "chanel-no-5-edp", "versace-eros-edt"];

let db: Database;
let close: () => Promise<void>;
beforeAll(async () => { ({ db, close } = await createTestDb()); });
afterAll(() => close());

let made = 0;
/** Someone with a public page, or without one. */
async function person(name: string, isPublic = true) {
  const id = await createUser(db, name);
  const handle = `${name.toLowerCase()}-${++made}`;
  if (isPublic) await publishProfile(db, id, handle);
  return { id, handle };
}
async function friends() {
  const [ann, bo] = [await person("Ann"), await person("Bo")];
  await followPerson(db, ann.id, bo.handle);
  await followPerson(db, bo.id, ann.handle);
  return { ann, bo };
}

describe("following", () => {
  it("takes a link name or a whole link", () => {
    for (const text of ["robin-1", " Robin-1 ", "@robin-1", "https://snoot.test/u/robin-1", "http://localhost:3000/u/robin-1?x=1"]) expect(handleFrom(text), text).toBe("robin-1");
    for (const text of ["", "a b", "https://snoot.test/", null, 5]) expect(() => handleFrom(text)).toThrow();
  });

  it("needs a public page on both sides, and answers the same for private and missing people", async () => {
    const [shown, hidden] = [await person("Shown"), await person("Hidden", false)];
    await expect(followPerson(db, hidden.id, shown.handle)).rejects.toThrow("Turn on your public page");
    await publishProfile(db, hidden.id, hidden.handle);
    await hideProfile(db, hidden.id);
    const answers = await Promise.all([hidden.handle, "nobody-at-all"].map((handle) => followPerson(db, shown.id, handle).catch((error: Error) => error.message)));
    expect(answers[0]).toBe("Nobody has a public page with that name.");
    expect(answers[1]).toBe(answers[0]);
    await expect(followPerson(db, shown.id, shown.handle)).rejects.toThrow("That’s you");
  });

  it("makes friends only when it goes both ways, and each side can end it", async () => {
    const [ann, bo] = [await person("Ann"), await person("Bo")];
    await followPerson(db, ann.id, bo.handle);
    await followPerson(db, ann.id, bo.handle);
    expect((await readCircle(db, bo.id)).followers.map(({ id }) => id)).toEqual([ann.id]);
    expect(await listFriends(db, ann.id)).toEqual([]);
    await followPerson(db, bo.id, ann.handle);
    expect((await listFriends(db, ann.id)).map(({ id }) => id)).toEqual([bo.id]);
    await removeFollower(db, ann.id, bo.handle);
    expect(await listFriends(db, ann.id)).toEqual([]);
    await unfollowPerson(db, ann.id, bo.handle);
    expect((await readCircle(db, ann.id)).following).toEqual([]);
  });
});

describe("the feed", () => {
  it("shows what followed people rank, with the score from their own list, and nothing private", async () => {
    const { ann, bo } = await friends();
    await rank(db, bo.id, A);
    await rank(db, bo.id, B, "fine");
    await addWant(db, bo.id, C);
    await setLabel(db, bo.id, D, "tried");
    const feed = await readFeed(db, ann.id);
    expect(feed.map(({ kind, scent }) => `${kind} ${scent.slug}`)).toEqual([`ranked ${B}`, `ranked ${A}`]);
    const own = new Map((await listCollection(db, bo.id)).map(({ slug, score }) => [slug, score]));
    for (const event of feed) if (event.kind === "ranked") expect(event.score).toBe(own.get(event.scent.slug));
    expect(JSON.stringify(feed)).not.toContain("@");

    await saveSharing(db, bo.id, { showWishlist: true, showWears: false });
    expect((await readFeed(db, ann.id)).map(({ kind }) => kind)).toContain("wished");
    await hideProfile(db, bo.id);
    expect(await readFeed(db, ann.id)).toEqual([]);
    expect((await readBoard(db, ann.id)).map((row) => row.person.id)).toEqual([ann.id]);
    expect(await friendScores(db, ann.id, idOf(A))).toEqual([]);
  });

  it("drops a ranking that was undone, and gives a re-ranked one its old time back", async () => {
    const { ann, bo } = await friends();
    await rank(db, bo.id, A);
    await undoRanking(db, bo.id, A);
    expect(await readFeed(db, ann.id)).toEqual([]);
    await rank(db, bo.id, A);
    const [{ at }] = await readFeed(db, ann.id);
    await rank(db, bo.id, A, "fine");
    expect((await readFeed(db, ann.id))[0].at.getTime()).toBeGreaterThan(at.getTime());
    await undoRanking(db, bo.id, A);
    expect((await readFeed(db, ann.id))[0].at).toEqual(at);
  });

  it("shows wears only from people who chose to, within a week", async () => {
    const { ann, bo } = await friends();
    await rank(db, bo.id, A);
    await logWear(db, bo.id, A, "2026-06-10", "2026-06-15");
    expect(await wornLately(db, ann.id, "2026-06-15")).toEqual([]);
    await saveSharing(db, bo.id, { showWishlist: false, showWears: true });
    expect((await wornLately(db, ann.id, "2026-06-15")).map(({ wornOn }) => wornOn)).toEqual(["2026-06-10"]);
    expect(await wornLately(db, ann.id, "2026-06-20")).toEqual([]);
  });
});

describe("good nose", () => {
  it("counts once per person, and only for a ranking of someone they follow", async () => {
    const { ann, bo } = await friends();
    const stranger = await person("Stranger");
    await rank(db, bo.id, A);
    await expect(giveGoodNose(db, ann.id, bo.handle, B, true)).rejects.toThrow("off their list");
    await expect(giveGoodNose(db, stranger.id, bo.handle, A, true)).rejects.toThrow("Follow them first");
    await expect(giveGoodNose(db, bo.id, bo.handle, A, true)).rejects.toThrow("yourself");
    await giveGoodNose(db, ann.id, bo.handle, A, true);
    await giveGoodNose(db, ann.id, bo.handle, A, true);
    expect((await readFeed(db, ann.id))[0]).toMatchObject({ noses: 1, liked: true });
    expect((await readNoses(db, bo.id)).map(({ person: from }) => from.id)).toEqual([ann.id]);
    await giveGoodNose(db, ann.id, bo.handle, A, false);
    expect((await readFeed(db, ann.id))[0]).toMatchObject({ noses: 0, liked: false });
  });
});

describe("passing a scent on", () => {
  it("works between friends only, and stops with the friendship", async () => {
    const { ann, bo } = await friends();
    const fan = await person("Fan");
    await followPerson(db, fan.id, bo.handle);
    await expect(passScentOn(db, fan.id, bo.handle, A)).rejects.toThrow("follow you back");
    await passScentOn(db, ann.id, bo.handle, A);
    expect((await readPassed(db, bo.id)).map(({ person: from, scent }) => [from.id, scent.slug])).toEqual([[ann.id, A]]);
    expect(await readPassed(db, ann.id)).toEqual([]);
    await unfollowPerson(db, bo.id, ann.handle);
    expect(await readPassed(db, bo.id)).toEqual([]);
    await followPerson(db, bo.id, ann.handle);
    // Only the person it was sent to can clear it.
    await clearPassed(db, fan.id, ann.handle, A);
    expect(await readPassed(db, bo.id)).toHaveLength(1);
    await clearPassed(db, bo.id, ann.handle, A);
    expect(await readPassed(db, bo.id)).toEqual([]);
  });
});

describe("match and board", () => {
  it("compares what both ranked and suggests what only the other one loves", async () => {
    const { ann, bo } = await friends();
    // Each new one loses to everything above it, so both lists run A, B, C, D.
    const answers = { [A]: [], [B]: ["opponent"], [C]: ["opponent"], [D]: ["opponent", "opponent"] } satisfies Record<string, Choice[]>;
    for (const { id } of [ann, bo]) for (const [slug, choices] of Object.entries(answers)) await rank(db, id, slug, "loved", choices);
    await rank(db, bo.id, E, "loved", ["opponent", "opponent"]);
    expect((await matchAll(db, ann.id, [{ ...bo, name: "Bo" }])).get(bo.id)).toEqual({ inCommon: 4, percent: 100 });
    const between = (await readBetween(db, ann.id, bo.handle))!;
    expect(between).toMatchObject({ follows: true, followsYou: true, match: { inCommon: 4, percent: 100 } });
    expect(between.tryNext.map(({ slug }) => slug)).toEqual([E]);
    expect(await readBetween(db, ann.id, ann.handle)).toBeNull();
  });

  it("counts this month apart from all time", async () => {
    const { ann, bo } = await friends();
    await rank(db, bo.id, A);
    await rank(db, bo.id, B, "fine");
    const now = await readBoard(db, ann.id);
    expect(now.find(({ you }) => !you)).toMatchObject({ ranked: 2, thisMonth: 2, houses: 2 });
    const later = await readBoard(db, ann.id, new Date(Date.now() + 40 * 24 * 60 * 60 * 1000));
    expect(later.find(({ you }) => !you)).toMatchObject({ ranked: 2, thisMonth: 0 });
  });
});

describe("lists", () => {
  it("belong to their owner, and show only when both the list and the page are public", async () => {
    const [ann, bo] = [await person("Ann"), await person("Bo")];
    const id = await createList(db, ann.id, "  Date night ");
    await setOnList(db, ann.id, id, A, true);
    await setOnList(db, ann.id, id, A, true);
    expect((await listOwnLists(db, ann.id))[0]).toMatchObject({ title: "Date night", isPublic: false, scents: [{ slug: A }] });
    expect(await readList(db, id, bo.id)).toBeNull();

    for (const change of [() => setOnList(db, bo.id, id, B, true), () => saveList(db, bo.id, id, { title: "Mine now", isPublic: true })]) await expect(change()).rejects.toThrow("isn’t there");
    await deleteList(db, bo.id, id);
    expect(await listOwnLists(db, ann.id)).toHaveLength(1);

    await saveList(db, ann.id, id, { title: "Date night", isPublic: true });
    expect(await readList(db, id, null)).toMatchObject({ mine: false, title: "Date night" });
    expect(await listPublicLists(db, ann.handle)).toHaveLength(1);
    await hideProfile(db, ann.id);
    expect(await readList(db, id, null)).toBeNull();
    expect(await listPublicLists(db, ann.handle)).toEqual([]);
  });

  it("need a name of a sane length", async () => {
    const ann = await person("Ann");
    for (const title of ["", "   ", "x".repeat(61), null]) await expect(createList(db, ann.id, title)).rejects.toThrow();
  });
});

describe("the public page", () => {
  it("shows the wishlist and wears only when switched on", async () => {
    const ann = await person("Ann");
    await rank(db, ann.id, A);
    await addWant(db, ann.id, B);
    await logWear(db, ann.id, A, "2026-06-10", "2026-06-15");
    expect(await readPublicProfile(db, ann.handle)).toMatchObject({ wishlist: null, wears: null });
    await saveSharing(db, ann.id, { showWishlist: true, showWears: true });
    expect(await readPublicProfile(db, ann.handle)).toMatchObject({ wishlist: [{ slug: B }], wears: [{ slug: A, wornOn: "2026-06-10" }] });
  });

  it("is part of the export, with friends named by link and never by email", async () => {
    const { ann, bo } = await friends();
    await rank(db, bo.id, A);
    await giveGoodNose(db, ann.id, bo.handle, A, true);
    await passScentOn(db, ann.id, bo.handle, B);
    await createList(db, ann.id, "Empty one");
    const file = await exportAccount(db, ann.id);
    expect(file).toMatchObject({ following: [{ handle: bo.handle }], goodNoses: [{ to: bo.handle, slug: A }], passedOn: [{ to: bo.handle, slug: B }], lists: [{ list: "Empty one", slug: null }] });
    expect(JSON.stringify(file).match(/@/g)).toHaveLength(1);
  });
});
