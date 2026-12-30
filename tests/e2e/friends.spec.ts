import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { addAndRank, expect, noSidewaysScroll, signUp, test } from "./helpers";

async function turnOnPage(page: Page, name: string) {
  const handle = `${name.toLowerCase()}-${crypto.randomUUID().slice(0, 8)}`;
  await page.goto("/settings");
  await page.getByLabel("Link name").fill(handle);
  await page.getByRole("button", { name: "Turn on public page" }).click();
  await expect(page.getByRole("link", { name: new RegExp(`/u/${handle}$`) })).toBeVisible();
  return handle;
}

async function accessible(page: Page, path: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`), path).toEqual([]);
}

test("two friends follow, like, pass scents on, compare and guess", async ({ page, browser }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await signUp(page, "Ann");
  await test.step("friends need a page first", async () => {
    await page.goto("/friends");
    await expect(page.getByRole("heading", { name: "Turn on your page first" })).toBeVisible();
    await accessible(page, "/friends, page off");
  });
  const ann = await turnOnPage(page, "Ann");

  const context = await browser.newContext({ baseURL: info.project.use.baseURL, extraHTTPHeaders: { "x-forwarded-for": `10.200.${info.parallelIndex}.${Date.now() % 250}` } });
  const other = await context.newPage();
  await signUp(other, "Bo");
  const bo = await turnOnPage(other, "Bo");
  const five = [["Aventus", "Aventus"], ["Khamrah", "Khamrah"], ["Sauvage", "Sauvage"], ["Eros", "Eros"], ["Black Opium", "Black Opium"]];
  for (const [search, name] of five) await addAndRank(other, search, name);

  await test.step("follow by pasting a link, and follow back", async () => {
    await page.goto("/friends");
    await page.getByLabel("Their link name").fill(`https://example.test/u/${bo}`);
    await page.getByRole("button", { name: "Follow", exact: true }).click();
    await page.waitForURL(`**/u/${bo}`);
    await expect(page.getByRole("button", { name: "Unfollow Bo" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Bo loves, you haven’t tried" })).toBeVisible();
    await accessible(page, "/u");
    await noSidewaysScroll(page);
    await other.goto(`/u/${ann}`);
    await other.getByRole("button", { name: "Follow back Ann" }).click();
    await expect(other.getByRole("button", { name: "Unfollow Ann" })).toBeVisible();
  });

  await test.step("the feed shows rankings, and a good nose reaches the other person", async () => {
    await page.goto("/friends");
    const latest = page.getByRole("region", { name: "Latest" });
    await expect(latest.getByRole("listitem")).toHaveCount(5);
    await accessible(page, "/friends");
    await noSidewaysScroll(page);
    const nose = latest.getByRole("button", { name: /^Good nose, Bo, for Aventus/ });
    await nose.click();
    await expect(nose).toHaveAttribute("aria-pressed", "true");
    await page.reload();
    await expect(nose).toHaveAttribute("aria-pressed", "true");
    await other.goto("/friends");
    await expect(other.getByRole("region", { name: "Good nose, they said" })).toContainText("Ann liked where you put Aventus");
  });

  await test.step("a friend's score, and passing a scent on to the wishlist", async () => {
    await page.goto("/fragrances/creed-aventus-edp");
    await expect(page.getByRole("heading", { name: /^Bo gave it \d/ })).toBeVisible();
    await accessible(page, "/fragrances");
    await page.goto("/fragrances/chanel-no-5-edp");
    await page.getByRole("button", { name: "Pass it on" }).click();
    await expect(page.getByText("Sent. It’s waiting for Bo.")).toBeVisible();
    await other.goto("/friends");
    await other.getByRole("region", { name: "Passed to you" }).getByRole("button", { name: /^Add to wishlist/ }).click();
    await expect(other.getByRole("region", { name: "Passed to you" })).toHaveCount(0);
    await other.goto("/wishlist");
    await expect(other.getByText("No. 5").first()).toBeVisible();
    await expect(other.getByText("Only you can see this.")).toBeVisible();
  });

  await test.step("the wishlist appears on the page once shared", async () => {
    await page.goto(`/u/${bo}`);
    await expect(page.getByRole("region", { name: "Wishlist" })).toHaveCount(0);
    await other.goto("/settings");
    await other.getByLabel("My wishlist").click();
    await expect(other.getByLabel("My wishlist")).toBeChecked();
    await page.reload();
    await expect(page.getByRole("region", { name: "Wishlist" })).toContainText("No. 5");
  });

  await test.step("the board and the people", async () => {
    for (const path of ["/friends/board", "/friends/board?by=ranked", "/friends/board?by=houses", "/friends/people"]) {
      await page.goto(path);
      await expect(page.getByRole("link", { name: "Bo", exact: true }).first()).toBeVisible();
      await accessible(page, path);
      await noSidewaysScroll(page);
    }
    await expect(page.getByText("Rank 4 more of the same scents to see your match")).toBeVisible();
  });

  await test.step("guess their picks", async () => {
    await page.goto(`/u/${bo}`);
    await page.getByRole("link", { name: "Guess the picks" }).click();
    await page.getByRole("button", { name: "Start guessing" }).click();
    const bar = page.getByRole("progressbar");
    for (let round = 0; round < 5; round++) {
      await expect(bar).toHaveAttribute("aria-valuenow", String(round));
      await page.locator(".choice").first().click();
    }
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/[0-5] of 5/);
    await accessible(page, "/guess");
  });
  await context.close();
});

test("make a list, fill it, share it, and delete it", async ({ page, browser }, info) => {
  await signUp(page, "Lister");
  await turnOnPage(page, "Lister");
  await page.goto("/lists");
  await page.getByLabel("New list").fill("Date night");
  await page.getByRole("button", { name: "Make the list" }).click();
  await page.waitForURL("**/lists/*");
  await page.getByRole("searchbox").fill("Aventus");
  await page.getByRole("button", { name: /^Aventus/ }).first().click();
  await expect(page.getByText("1 scent, only you can see it")).toBeVisible();
  await accessible(page, "/lists/[id]");

  const context = await browser.newContext({ baseURL: info.project.use.baseURL });
  const stranger = await context.newPage();
  expect((await stranger.goto(page.url()))!.status()).toBe(404);
  await page.getByLabel("Show it on my public page").check();
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("1 scent, on your public page")).toBeVisible();
  await stranger.goto(page.url());
  await expect(stranger.getByRole("heading", { level: 1 })).toHaveText("Date night");
  await expect(stranger.getByRole("button", { name: "Delete list" })).toHaveCount(0);
  await context.close();

  await page.goto("/fragrances/dior-sauvage-edt");
  const tag = page.getByRole("button", { name: "Date night" });
  await tag.click();
  await expect(tag).toHaveAttribute("aria-pressed", "true");
  await page.goto("/lists");
  await expect(page.getByText("2 scents")).toBeVisible();
  await accessible(page, "/lists");
  await page.getByRole("link", { name: /Date night/ }).click();
  await page.getByRole("button", { name: "Delete list" }).click();
  await page.getByRole("button", { name: "Delete it" }).click();
  await page.waitForURL("**/lists");
  await expect(page.getByText("Date night")).toHaveCount(0);
});
