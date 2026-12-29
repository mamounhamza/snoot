import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Database } from "@/db/client";
import * as schema from "@/db/schema";
import { seedDupes } from "@/db/seed/catalog";
import { seedCatalog } from "@/db/setup";
import { listDupes } from "@/server/dupes";
import { submitFragrance } from "@/server/fragrances";
import { createTestDb, createUser, idOf } from "./helpers";

let db: Database;
let close: () => Promise<void>;
beforeAll(async () => ({ db, close } = await createTestDb()));
afterAll(() => close());

const pairName = (original: string, dupe: string) => `${original} > ${dupe}`;

describe("the seeded dupes", () => {
  it("each join two different approved scents", async () => {
    const [pairs, scents] = [await db.select().from(schema.dupe), await db.select().from(schema.fragrance)];
    const status = new Map(scents.map((scent) => [scent.id, scent.status]));
    expect(pairs.length).toBeGreaterThan(0);
    for (const { originalId, dupeId } of pairs) {
      expect(originalId).not.toBe(dupeId);
      expect(status.get(originalId), originalId).toBe("approved");
      expect(status.get(dupeId), dupeId).toBe("approved");
    }
  });

  it("have at least one source, all different https links", async () => {
    for (const { originalId, dupeId, sources } of await db.select().from(schema.dupe)) {
      const name = pairName(originalId, dupeId);
      expect(sources.length, name).toBeGreaterThan(0);
      expect(new Set(sources).size, name).toBe(sources.length);
      for (const source of sources) expect(new URL(source).protocol, `${name}: ${source}`).toBe("https:");
    }
  });

  it("appear once, whichever way round, even after seeding again", async () => {
    await seedCatalog(db);
    const pairs = await db.select().from(schema.dupe);
    expect(pairs).toHaveLength(seedDupes.length);
    expect(new Set(pairs.map(({ originalId, dupeId }) => [originalId, dupeId].sort().join(" "))).size).toBe(pairs.length);
  });

  it("can't be stored twice or joined to themselves", async () => {
    const [{ original, dupe }] = seedDupes;
    const rest = { closeness: "close" as const, sources: ["https://example.com"] };
    await expect(db.insert(schema.dupe).values({ originalId: idOf(original), dupeId: idOf(dupe), ...rest })).rejects.toThrow();
    await expect(db.insert(schema.dupe).values({ originalId: idOf(original), dupeId: idOf(original), ...rest })).rejects.toThrow();
  });
});

describe("listDupes", () => {
  it("returns every seeded pair with its facts, closest first", async () => {
    const listed = await listDupes(db);
    expect(listed.map((pair) => pairName(pair.original.slug, pair.dupe.slug)).sort())
      .toEqual(seedDupes.map((pair) => pairName(pair.original, pair.dupe)).sort());
    const seeded = new Map(seedDupes.map((pair) => [pairName(pair.original, pair.dupe), pair]));
    for (const { original, dupe, closeness, difference, sources } of listed) {
      const { closeness: a, difference: b, sources: c } = seeded.get(pairName(original.slug, dupe.slug))!;
      expect({ closeness, difference, sources }).toEqual({ closeness: a, difference: b, sources: c });
    }
    const ranks = listed.map((pair) => ["very close", "close", "same idea"].indexOf(pair.closeness));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it("leaves out a pair with a scent nobody has approved", async () => {
    const mine = await submitFragrance(db, await createUser(db), { name: "Night Garden", brand: "Tiny House", concentration: null });
    const { id } = (await db.select().from(schema.fragrance)).find((scent) => scent.slug === mine.slug)!;
    await db.insert(schema.dupe).values({ originalId: idOf("creed-aventus-edp"), dupeId: id, closeness: "close", sources: ["https://example.com"] });
    const listed = await listDupes(db);
    expect(listed).toHaveLength(seedDupes.length);
    expect(listed.some((pair) => pair.dupe.slug === mine.slug)).toBe(false);
  });
});
