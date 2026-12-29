import { expect, test as base, type Page } from "@playwright/test";

let counter = 0;

/** Every test gets its own address (so signup limits don't add up) and fails on any console error. */
export const test = base.extend<{ allowedErrors: RegExp[] }>({
  allowedErrors: [[], { option: true }],
  extraHTTPHeaders: async ({}, provide, info) => {
    await provide({ "x-forwarded-for": `10.${info.parallelIndex}.${process.pid % 250}.${++counter}` });
  },
  page: async ({ page, allowedErrors }, provide) => {
    const problems: string[] = [];
    const note = (text: string) => { if (!allowedErrors.some((pattern) => pattern.test(text))) problems.push(text); };
    page.on("console", (message) => { if (message.type() === "error") note(message.text()); });
    page.on("pageerror", (error) => note(String(error)));
    await provide(page);
    expect(problems, "console errors").toEqual([]);
  },
});
export { expect };

export const PASSWORD = "a long test password";

export async function signUp(page: Page, name = "Robin") {
  const email = `${name.toLowerCase()}-${crypto.randomUUID().slice(0, 8)}@test.invalid`;
  await page.goto("/sign-up");
  await fillSignUp(page, name, email);
  await page.waitForURL("**/collection");
  return email;
}

export async function fillSignUp(page: Page, name: string, email: string) {
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();
}

/** Adds one fragrance through the real screens. New items win every comparison unless told otherwise. */
export async function addAndRank(page: Page, search: string, name: string, options: { label?: string; reaction?: string; winner?: "new" | "old" } = {}) {
  await page.goto("/add");
  await page.getByRole("searchbox").fill(search);
  await page.getByRole("link", { name }).first().click();
  await page.getByRole("button", { name: options.label ?? "Full bottle" }).click();
  await page.getByRole("button", { name: options.reaction ?? "Loved it" }).click();
  const done = page.getByTestId("new-score");
  const duel = page.getByRole("region", { name: "Which do you like more?" });
  for (let question = 0; question < 8; question++) {
    await expect(done.or(duel)).toBeVisible();
    if (await done.isVisible()) return;
    const before = await duel.innerText();
    await duel.locator(".choice").nth(options.winner === "old" ? 1 : 0).click();
    await expect(async () => {
      expect((await done.isVisible()) || !(await duel.isVisible()) || (await duel.innerText()) !== before).toBe(true);
    }).toPass({ intervals: [40] });
  }
  await expect(done).toBeVisible();
}

export async function noSidewaysScroll(page: Page) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra, `sideways scroll on ${page.url()}`).toBeLessThanOrEqual(0);
}
