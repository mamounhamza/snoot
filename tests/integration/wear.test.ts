import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { Database } from "@/db/client";
import { saveDetails, setLabel } from "@/server/collection";
import { LIMITS, limitAction } from "@/server/limits";
import { listWears, logWear, readYear, removeWear } from "@/server/wears";
import { createTestDb, createUser, rank } from "./helpers";

const [A, B] = ["dior-sauvage-edt", "creed-aventus-edp"];
const today = "2026-06-15";

let db: Database;
let close: () => Promise<void>;
let me: string;
beforeAll(async () => ({ db, close } = await createTestDb()));
afterAll(() => close());
afterEach(() => { vi.useRealTimers(); });
beforeEach(async () => {
  me = await createUser(db);
  await setLabel(db, me, A, "full_bottle");
});

describe("logging a day you missed", () => {
  it("takes any past day and gives it back unchanged", async () => {
    for (const day of ["2000-01-01", "2026-03-29", "2026-06-16"]) await logWear(db, me, A, day, today);
    expect((await listWears(db, me)).map((wear) => wear.wornOn)).toEqual(["2026-06-16", "2026-03-29", "2000-01-01"]);
    await removeWear(db, me, A, "2026-03-29");
    expect(await listWears(db, me)).toHaveLength(2);
  });

  it("refuses the future, days before 2000 and things that aren't dates", async () => {
    await expect(logWear(db, me, A, "2026-06-17", today)).rejects.toThrow("hasn't happened yet");
    await expect(logWear(db, me, A, "1999-12-31", today)).rejects.toThrow("starts in 2000");
    for (const day of ["2026-02-30", "2025-02-29", "yesterday", "2026-6-1", "2026-06-01T00:00:00Z", ""]) {
      await expect(logWear(db, me, A, day, today), day).rejects.toThrow("That isn't a date.");
    }
    expect(await listWears(db, me)).toEqual([]);
  });

  it("still needs the scent on your shelf, whatever the day", async () => {
    await expect(logWear(db, me, B, "2026-01-01", today)).rejects.toThrow("Add this fragrance");
    await setLabel(db, me, B, "want");
    await expect(logWear(db, me, B, "2026-01-01", today)).rejects.toThrow("Add this fragrance");
  });
});

describe("the log's limit", () => {
  it("leaves room for a whole month at once, but not for a flood", async () => {
    // Limits start over on the hour, so a run that crosses one would fail for no reason.
    vi.useFakeTimers({ toFake: ["Date"], now: Date.UTC(2030, 0, 1, 12, 30) });
    for (let count = 0; count < LIMITS.wear.max; count++) await limitAction(db, me, "wear");
    await expect(logWear(db, me, A, today, today)).rejects.toThrow("That's a lot at once");
    expect(LIMITS.wear.max).toBeGreaterThanOrEqual(31 * 3);
  });
});

describe("year recap", () => {
  it("is built from your own log and holds nothing private", async () => {
    await rank(db, me, A);
    await saveDetails(db, me, A, { notes: "SECRET diary", price: "123.45", seasons: [], occasions: [] });
    for (let day = 10; day < 20; day++) await logWear(db, me, A, `2026-05-${day}`, today);
    const other = await createUser(db);
    await setLabel(db, other, B, "full_bottle");
    await logWear(db, other, B, "2026-05-01", today);

    const data = await readYear(db, me, 2026);
    expect(data.daysLogged).toBe(10);
    expect(data.recap!.mostWorn).toEqual({ slug: A, name: "Sauvage", brand: "Dior", days: 10 });
    expect(data.recap!.topNote!.days).toBe(10);
    const sent = JSON.stringify(data);
    for (const secret of ["SECRET", "12345", "123.45", "@test.invalid", B]) expect(sent).not.toContain(secret);
    expect((await readYear(db, me, 2025)).recap).toBeNull();
  });
});
