import { readdirSync, readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, noSidewaysScroll, PASSWORD, signUp, test } from "./helpers";

const FOLDER = "data/e2e-mail";

/** The link in the newest message to someone. The test server saves its messages as files. */
async function linkFor(email: string, subject: string) {
  let link = "";
  await expect(() => {
    const found = readdirSync(FOLDER).sort().map((file) => readFileSync(`${FOLDER}/${file}`, "utf8"))
      .findLast((text) => text.startsWith(`To: ${email}\n`) && text.includes(`Subject: ${subject}`));
    link = found?.match(/^http\S+token=\S+$/m)?.[0] ?? "";
    expect(link).toBeTruthy();
  }).toPass({ timeout: 8_000 });
  return link;
}

const signIn = async (page: Page, email: string, password: string) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
};

test.describe("getting back in", () => {
  test.use({ allowedErrors: [/400|401/] });

  test("a forgotten password is replaced through the emailed link", async ({ page }) => {
    const email = await signUp(page, "Forgetful");
    await page.context().clearCookies();
    await page.goto("/sign-in");
    await page.getByRole("link", { name: "Forgot your password?" }).click();
    // The sign-in page also has an email field.
    await page.waitForURL("**/forgot-password");
    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Send me a link" }).click();
    await expect(page.getByRole("heading", { name: "Check your email" })).toBeVisible();

    const link = await linkFor(email, "Reset");
    await page.goto(link);
    await page.getByLabel("New password").fill("a brand new password");
    await page.getByLabel("Same password again").fill("not quite the same");
    await page.getByRole("button", { name: "Save new password" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "different" })).toBeVisible();
    await page.getByLabel("Same password again").fill("a brand new password");
    await page.getByRole("button", { name: "Save new password" }).click();
    await expect(page.getByRole("heading", { name: "Password changed" })).toBeVisible();

    await signIn(page, email, PASSWORD);
    await expect(page.getByRole("alert").filter({ hasText: /invalid/i })).toBeVisible();
    await signIn(page, email, "a brand new password");
    await page.waitForURL("**/collection");

    await page.goto(link);
    await page.getByLabel("New password").fill("yet another password");
    await page.getByLabel("Same password again").fill("yet another password");
    await page.getByRole("button", { name: "Save new password" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "already used" })).toBeVisible();
  });
});

test("an email is confirmed, then changed", async ({ page }) => {
  const email = await signUp(page, "Mover");
  await page.goto("/settings");
  await expect(page.getByText("Your email isn’t confirmed yet.")).toBeVisible();
  await page.goto(await linkFor(email, "Confirm"));
  await expect(page.getByRole("heading", { name: "All set" })).toBeVisible();
  await page.getByRole("link", { name: "Go to your account" }).click();
  await expect(page.getByText(`${email} is confirmed.`)).toBeVisible();

  const next = email.replace("mover", "moved");
  await page.getByLabel("New email").fill(next);
  await page.getByRole("button", { name: "Change email" }).click();
  await expect(page.getByText(`Check ${email} for a link`)).toBeVisible();
  await page.goto(await linkFor(email, "Change"));
  await expect(page.getByRole("heading", { name: "One more step" })).toBeVisible();
  await page.goto(await linkFor(next, "Confirm"));
  await page.goto("/settings");
  await expect(page.getByText(`${next} is confirmed.`)).toBeVisible();
});

test("other devices are listed and can be signed out", async ({ page, browser }) => {
  const email = await signUp(page, "Twice");
  const other = await browser.newContext({ baseURL: new URL(page.url()).origin });
  const elsewhere = await other.newPage();
  await signIn(elsewhere, email, PASSWORD);
  await elsewhere.waitForURL("**/collection");
  await page.goto("/settings");
  const devices = page.getByRole("region", { name: "Signed in on" });
  await expect(devices.getByRole("listitem")).toHaveCount(2);
  await devices.getByRole("button", { name: "Sign out everywhere else" }).click();
  await expect(devices.getByRole("listitem")).toHaveCount(1);
  await elsewhere.goto("/collection");
  await expect(elsewhere).toHaveURL(/\/sign-in/);
  await other.close();
});

test("the account pages are accessible, fit a small phone, and the site reports its health", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ["/forgot-password", "/reset-password", "/reset-password?token=x", "/email-confirmed", "/email-confirmed?error=TOKEN_EXPIRED", "/terms", "/privacy"]) {
    await page.goto(path);
    await noSidewaysScroll(page);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map(({ id, nodes }) => `${path} ${id}: ${nodes[0].html}`)).toEqual([]);
  }
  expect(await (await request.get("/api/health")).json()).toEqual({ ok: true });
});
