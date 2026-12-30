import { sql } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { inspect } from "node:util";
import { withoutValues } from "@/db/safeErrors";
import "@/db/client";
import { user } from "@/db/schema";
import { createTestDb } from "./helpers";

describe("errors from the database", () => {
  it("say what went wrong without the values", async () => {
    const { db } = await createTestDb();
    const secret = "my private note";
    const person = { id: "same", name: secret, email: "someone@example.com" };
    await db.insert(user).values(person);
    const error = await db.insert(user).values(person).then(() => null, (problem: unknown) => problem);
    // Everything a log would show, including the cause and hidden fields.
    const logged = inspect(error, { depth: 10, showHidden: true });
    expect(logged).toContain("Database query failed: duplicate key");
    expect(logged).not.toContain(secret);
    expect(logged).not.toContain("someone@example.com");
  });
  it("leave other errors alone", async () => {
    const plain = new Error("no");
    expect(withoutValues(plain)).toBe(plain);
    const { db } = await createTestDb();
    expect((await db.select({ one: sql<number>`1` }).from(user)).length).toBe(0);
  });
});
