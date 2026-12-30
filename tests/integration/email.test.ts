import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { Database } from "@/db/client";
import * as schema from "@/db/schema";
import { deviceName, listDevices, sweepExpired } from "@/server/account";
import { createAuth } from "@/server/auth";
import { asHtml, asText, mailMode, type Mail } from "@/server/mail";
import { createTestDb } from "./helpers";

const origin = "http://localhost:3000";
const OLD = "the first password";
const NEXT = "the second password";
let db: Database;
let close: () => Promise<void>;
let auth: ReturnType<typeof createAuth>;
const inbox: Mail[] = [];
let ip = 0;

beforeAll(async () => {
  ({ db, close } = await createTestDb());
  auth = createAuth(db, "test-secret-that-is-long-enough-123456", async (mail) => { inbox.push(mail); });
});
afterAll(() => close());

const post = (path: string, body: object, cookie = "", from = `10.1.0.${++ip}`) =>
  auth.handler(new Request(`${origin}/api/auth${path}`, {
    method: "POST", headers: { "content-type": "application/json", origin, cookie, "x-forwarded-for": from }, body: JSON.stringify(body),
  }));
const open = (url: string) => auth.handler(new Request(url, { headers: { "x-forwarded-for": `10.1.0.${++ip}` } }));
const cookieFrom = (response: Response) => response.headers.getSetCookie().map((line) => line.split(";")[0]).join("; ");
const isIn = async (cookie: string) => (await (await auth.handler(new Request(`${origin}/api/auth/get-session`, { headers: { cookie } }))).json()) !== null;
const account = async (email: string) => (await db.select().from(schema.user).where(eq(schema.user.email, email)))[0];
/** Messages go out after the answer, so the test waits for them. */
const newest = (to: string, subject: RegExp) => vi.waitFor(() => {
  const mail = inbox.findLast((one) => one.to === to && subject.test(one.subject));
  if (!mail) throw new Error(`No message for ${to} about ${subject}`);
  return mail;
});
const tokenIn = (mail: Mail) => new URL(mail.button!.url).searchParams.get("token")!;
const signUp = async (email: string, name = "Someone") => cookieFrom(await post("/sign-up/email", { name, email, password: OLD }));

describe("resetting a password", () => {
  it("works once through the emailed link, signs everyone out and says so", async () => {
    const email = "forgot@test.invalid";
    const before = await signUp(email);
    expect((await post("/request-password-reset", { email })).status).toBe(200);
    const mail = await newest(email, /^Reset/);
    expect(mail.button!.url).toMatch(/^http:\/\/localhost:3000\/reset-password\?token=/);
    const token = tokenIn(mail);

    expect((await post("/reset-password", { token: "made-up", newPassword: NEXT })).status).toBe(400);
    expect((await post("/reset-password", { token, newPassword: "short" })).status).toBe(400);
    expect((await post("/reset-password", { token, newPassword: NEXT })).status).toBe(200);
    expect((await post("/reset-password", { token, newPassword: "a third password" })).status).toBe(400);

    expect(await isIn(before)).toBe(false);
    expect((await post("/sign-in/email", { email, password: OLD })).status).toBe(401);
    expect((await post("/sign-in/email", { email, password: NEXT })).status).toBe(200);
    expect((await account(email)).emailVerified).toBe(true);
    await newest(email, /was changed/);
  });

  it("refuses a link after an hour", async () => {
    const email = "slow@test.invalid";
    await signUp(email);
    await post("/request-password-reset", { email });
    const token = tokenIn(await newest(email, /^Reset/));
    const where = eq(schema.verification.identifier, `reset-password:${token}`);
    const [row] = await db.select().from(schema.verification).where(where);
    const minutes = (row.expiresAt.getTime() - Date.now()) / 60_000;
    expect(minutes).toBeGreaterThan(58);
    expect(minutes).toBeLessThanOrEqual(60);
    await db.update(schema.verification).set({ expiresAt: new Date(Date.now() - 1000) }).where(where);
    expect((await post("/reset-password", { token, newPassword: NEXT })).status).toBe(400);
  });

  it("answers the same for an address without an account, and sends nothing", async () => {
    const email = "known@test.invalid";
    await signUp(email);
    const [known, unknown] = [await post("/request-password-reset", { email }), await post("/request-password-reset", { email: "nobody@test.invalid" })];
    expect([unknown.status, await unknown.json()]).toEqual([known.status, await known.json()]);
    await newest(email, /^Reset/);
    expect(inbox.some(({ to }) => to === "nobody@test.invalid")).toBe(false);
  });

  it("can't flood an inbox, from one address or from many", async () => {
    const email = "flooded@test.invalid";
    await signUp(email);
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await post("/request-password-reset", { email }, "", "10.9.9.9")).status);
    expect(statuses.at(-1)).toBe(429);
    for (let i = 0; i < 8; i++) await post("/request-password-reset", { email });
    await new Promise((done) => setTimeout(done, 300));
    expect(inbox.filter(({ to }) => to === email).length).toBeLessThanOrEqual(6);
  });
});

describe("confirming and changing an email", () => {
  it("confirms the address through the link sent at signup", async () => {
    const email = "fresh@test.invalid";
    await signUp(email);
    expect((await account(email)).emailVerified).toBe(false);
    const answer = await open((await newest(email, /^Confirm/)).button!.url);
    expect([answer.status, answer.headers.get("location")]).toEqual([302, "/email-confirmed"]);
    expect((await account(email)).emailVerified).toBe(true);
    expect((await open(`${origin}/api/auth/verify-email?token=nope&callbackURL=/email-confirmed`)).headers.get("location")).toContain("error=");
  });

  it("changes a confirmed address only after both inboxes agree", async () => {
    const [email, next] = ["old-inbox@test.invalid", "new-inbox@test.invalid"];
    const cookie = await signUp(email);
    await open((await newest(email, /^Confirm/)).button!.url);
    expect((await post("/change-email", { newEmail: next })).status).toBe(401);
    expect((await post("/change-email", { newEmail: next, callbackURL: "/email-confirmed" }, cookie)).status).toBe(200);
    const first = await open((await newest(email, /^Change/)).button!.url);
    expect(first.headers.get("location")).toContain("next=new-inbox");
    expect(await account(next)).toBeUndefined();
    const second = await open((await newest(next, /^Confirm/)).button!.url);
    expect(second.headers.get("location")).toBe("/email-confirmed");
    expect((await account(next)).emailVerified).toBe(true);
    expect(await account(email)).toBeUndefined();
  });

  it("fixes a typo in an unconfirmed address, and never takes someone else's", async () => {
    const cookie = await signUp("tpyo@test.invalid");
    await signUp("taken@test.invalid");
    await post("/change-email", { newEmail: "taken@test.invalid" }, cookie);
    expect(await account("tpyo@test.invalid")).toBeDefined();
    await post("/change-email", { newEmail: "typo@test.invalid", callbackURL: "/email-confirmed" }, cookie);
    expect((await account("typo@test.invalid")).emailVerified).toBe(false);
    await open((await newest("typo@test.invalid", /^Confirm/)).button!.url);
    expect((await account("typo@test.invalid")).emailVerified).toBe(true);
  });

  it("tells the owner when the password changes, but not after a wrong guess", async () => {
    const email = "told@test.invalid";
    const cookie = await signUp(email);
    await post("/change-password", { currentPassword: "a wrong password", newPassword: NEXT }, cookie);
    expect(inbox.some((one) => one.to === email && /was changed/.test(one.subject))).toBe(false);
    await post("/change-password", { currentPassword: OLD, newPassword: NEXT }, cookie);
    await newest(email, /was changed/);
  });

  it("never repeats a name, which a stranger could have filled with an advert", async () => {
    const email = "advert@test.invalid";
    await signUp(email, "Visit evil.example");
    await post("/request-password-reset", { email });
    await newest(email, /^Reset/);
    for (const mail of inbox.filter(({ to }) => to === email)) expect(asText(mail) + asHtml(mail) + mail.subject).not.toContain("evil");
  });

  it("still lets people in when email fails, and turns resets off without email", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const request = (path: string, body: object) => new Request(`${origin}/api/auth${path}`, { method: "POST", headers: { "content-type": "application/json", origin, "x-forwarded-for": `10.1.0.${++ip}` }, body: JSON.stringify(body) });
    const broken = createAuth(db, "test-secret-that-is-long-enough-123456", async () => { throw new Error("no mail server for unlucky@test.invalid"); });
    expect((await broken.handler(request("/sign-up/email", { name: "Unlucky", email: "unlucky@test.invalid", password: OLD }))).status).toBe(200);
    await vi.waitFor(() => expect(quiet).toHaveBeenCalled());
    expect(JSON.stringify(quiet.mock.calls)).not.toContain("unlucky@");
    quiet.mockRestore();
    expect((await createAuth(db, "test-secret-that-is-long-enough-123456").handler(request("/request-password-reset", { email: "unlucky@test.invalid" }))).status).toBe(400);
  });
});

describe("devices", () => {
  it("lists them without tokens, and signs the others out", async () => {
    const email = "devices@test.invalid";
    const here = await signUp(email);
    const there = cookieFrom(await post("/sign-in/email", { email, password: OLD }));
    const { id } = await account(email);
    const rows = await db.select().from(schema.session).where(eq(schema.session.userId, id));
    const devices = await listDevices(db, id, rows[0].id);
    expect(devices.map(({ here }) => here).sort()).toEqual([false, true]);
    for (const { token } of rows) expect(JSON.stringify(devices)).not.toContain(token);
    expect((await auth.handler(new Request(`${origin}/api/auth/list-sessions`, { headers: { cookie: here } }))).status).toBe(404);
    expect((await post("/revoke-other-sessions", {}, here)).status).toBe(200);
    expect([await isIn(here), await isIn(there)]).toEqual([true, false]);
  });

  it("names common browsers", () => {
    expect(deviceName("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605 Version/18.0 Mobile Safari/604")).toBe("Safari on iPhone");
    expect(deviceName("Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537 Chrome/140 Safari/537 Edg/140")).toBe("Edge on Windows");
    expect(deviceName(null)).toBe("Unknown device");
  });

  it("forgets sign-ins, links and counts once they are over", async () => {
    const old = new Date(Date.now() - 48 * 3_600_000);
    const { id } = await account("devices@test.invalid");
    await db.insert(schema.session).values({ id: "old", token: "old", expiresAt: old, userId: id });
    await db.insert(schema.verification).values({ id: "old", identifier: "old", value: "x", expiresAt: old });
    await db.insert(schema.rateLimit).values({ id: "old", key: "old", count: 1, lastRequest: old.getTime() });
    const kept = (await db.select().from(schema.session)).length - 1;
    await sweepExpired(db);
    expect(await db.select().from(schema.session)).toHaveLength(kept);
    expect((await db.select().from(schema.verification)).some((row) => row.id === "old")).toBe(false);
    expect((await db.select().from(schema.rateLimit)).some((row) => row.id === "old")).toBe(false);
  });
});

describe("messages", () => {
  it("picks real email, files or nothing from the settings", () => {
    expect(mailMode({})).toBe("folder");
    expect(mailMode({ DATABASE_URL: "postgres://x" })).toBe("off");
    expect(mailMode({ VERCEL: "1" })).toBe("off");
    expect(mailMode({ DATABASE_URL: "postgres://x", SMTP_URL: "smtps://x", EMAIL_FROM: "a@b.invalid" })).toBe("smtp");
    expect(() => mailMode({ SMTP_URL: "smtps://x" })).toThrow("EMAIL_FROM");
  });

  it("escapes what it shows", () => {
    expect(asHtml({ to: "a", subject: "b", lines: ["<img src=x>"], button: { text: "Go", url: "https://x.invalid/?a=1&b=\"2" } })).not.toMatch(/<img|b="2/);
  });
});
