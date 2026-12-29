import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { Database } from "@/db/client";
import * as schema from "@/db/schema";
import { addWant, findItem, importItems, listCollection, saveDetails, setLabel, undoWant } from "@/server/collection";
import { submitFragrance } from "@/server/fragrances";
import { LIMITS } from "@/server/limits";
import { publishProfile, readPublicProfile } from "@/server/profiles";
import { loadShelf } from "@/server/shelf";
import { logWear } from "@/server/wears";
import { createTestDb, createUser, idOf, rank } from "./helpers";

const [A, B, C] = ["dior-sauvage-edt", "creed-aventus-edp", "lattafa-khamrah-edp"];
let db: Database;
let close: () => Promise<void>;
let me: string;
beforeAll(async () => ({ db, close } = await createTestDb()));
afterAll(() => close());
afterEach(() => { vi.useRealTimers(); });
beforeEach(async () => { me = await createUser(db); });

const labels = async () => Object.fromEntries((await listCollection(db, me)).map(({ slug, label }) => [slug, label]));

describe("importing a list", () => {
  it("adds what is new and leaves what is there alone", async () => {
    await rank(db, me, A);
    const added = await importItems(db, me, [{ slug: B, label: "decant" }, { slug: A, label: "want" }, { slug: C, label: "sample" }]);
    expect(added).toEqual([B, C]);
    expect(await labels()).toEqual({ [A]: "full_bottle", [B]: "decant", [C]: "sample" });
    expect((await listCollection(db, me)).find(({ slug }) => slug === A)?.rank).toBe(1);
  });

  it("adds nothing when one line can't be added, such as someone else's submission", async () => {
    const stranger = await createUser(db);
    const theirs = await submitFragrance(db, stranger, { name: "Secret", brand: "Tiny House", concentration: null });
    await expect(importItems(db, me, [{ slug: A, label: "tried" }, { slug: theirs.slug, label: "tried" }])).rejects.toThrow("Nothing was added");
    expect(await labels()).toEqual({});
  });

  it("refuses bad input and too many lines", async () => {
    const many = Array.from({ length: 201 }, (_, i) => ({ slug: `s${i}`, label: "tried" }));
    for (const input of [[], many, [{ slug: A, label: "stolen" }], [{ slug: A, label: "tried" }, { slug: A, label: "want" }], "text"]) {
      await expect(importItems(db, me, input)).rejects.toThrow();
    }
    expect(await labels()).toEqual({});
  });

  it("is rate limited", async () => {
    // Limits start over on the hour, so a run that crosses one would fail for no reason.
    vi.useFakeTimers({ toFake: ["Date"], now: Date.UTC(2030, 0, 1, 12, 30) });
    for (let i = 0; i < LIMITS.import.max; i++) await importItems(db, me, [{ slug: A, label: "tried" }]);
    await expect(importItems(db, me, [{ slug: B, label: "tried" }])).rejects.toThrow("a lot at once");
    expect(await labels()).toEqual({ [A]: "tried" });
  });
});

describe("the want button", () => {
  it("adds a wish and takes it back", async () => {
    await addWant(db, me, A);
    expect(await labels()).toEqual({ [A]: "want" });
    await undoWant(db, me, A);
    await undoWant(db, me, A);
    expect(await labels()).toEqual({});
  });

  it("never touches something owned or something with details", async () => {
    await rank(db, me, A);
    await addWant(db, me, A);
    await expect(undoWant(db, me, A)).rejects.toThrow("stays in your collection");
    expect((await listCollection(db, me))[0]).toMatchObject({ label: "full_bottle", rank: 1 });
    await addWant(db, me, B);
    await saveDetails(db, me, B, { notes: "ask Sam", price: "", seasons: [], occasions: [] });
    await expect(undoWant(db, me, B)).rejects.toThrow("saved details");
    expect((await findItem(db, me, idOf(B)))?.notes).toBe("ask Sam");
  });
});

describe("the shelf page", () => {
  it("knows the notes, the last wear and the closest scent owned", async () => {
    await rank(db, me, C);
    await logWear(db, me, C, "2026-05-01", "2026-05-01");
    await logWear(db, me, C, "2026-05-03", "2026-05-03");
    const [pair] = await db.select().from(schema.dupe).where(eq(schema.dupe.dupeId, idOf(C)));
    await setLabel(db, me, pair.originalId.replace("cat_", ""), "want");
    const { entries, wants } = await loadShelf(db, me);
    const khamrah = entries.find(({ slug }) => slug === C)!;
    expect(khamrah.lastWorn).toBe("2026-05-03");
    expect(khamrah.scentNotes.length).toBeGreaterThan(0);
    expect(wants).toHaveLength(1);
    expect(wants[0].closest).toMatchObject({ slug: C, known: true });
  });

  it("keeps price, notes and wear dates out of public pages", async () => {
    await rank(db, me, A);
    await saveDetails(db, me, A, { notes: "top-secret", price: "87.65", seasons: [], occasions: [] });
    await logWear(db, me, A, "2026-05-01", "2026-05-01");
    await publishProfile(db, me, "quiet-one");
    const shown = JSON.stringify([await readPublicProfile(db, "quiet-one"), await loadShelf(db, me)]);
    for (const secret of ["top-secret", "8765", "87.65"]) expect(shown).not.toContain(secret);
    expect(JSON.stringify(await readPublicProfile(db, "quiet-one"))).not.toContain("2026-05-01");
  });
});
