import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, noSidewaysScroll, test } from "./helpers";

const answers = (page: Page) => page.getByRole("list", { name: "Your talk with Nez" }).locator(":scope > li");
const matches = (page: Page) => page.getByRole("region", { name: "Matches" });
const heard = (page: Page) => page.getByRole("list", { name: "What I heard" });

async function askNez(page: Page, words: string) {
  await page.getByRole("textbox").fill(words);
  await page.getByRole("button", { name: "Ask Nez" }).click();
}

/** WCAG AA and no sideways scroll, on an ordinary phone and on the narrowest one. */
async function checkBothWidths(page: Page, state: string) {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    // Right after a resize Chrome can still use the old width's styles for a frame.
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    await expect(page.locator(".waiting")).toHaveCount(0);
    await noSidewaysScroll(page);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map(({ id, nodes }) => `${state} at ${width}, ${id}: ${nodes[0].html}`)).toEqual([]);
  }
}

test.describe("asking Nez", () => {
  test("gives up to three picks that open real pages, then answers a second question", async ({ page }) => {
    await page.goto("/ask");
    await askNez(page, "smoky vanilla for winter, no rose, under $60");
    await expect(answers(page)).toHaveCount(1);
    await expect(answers(page).first()).toBeFocused();
    // Without a key the page has to admit this isn't the AI.
    await expect(answers(page).first()).toContainText("start with");
    const picks = answers(page).first().getByRole("article");
    const count = await picks.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThanOrEqual(3);
    const first: string[] = [];
    for (const pick of await picks.all()) {
      const link = pick.getByRole("link");
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^\/fragrances\/[a-z0-9-]+$/);
      expect((await page.request.get(href!)).status(), href!).toBe(200);
      expect(Number(/about \$(\d+)/.exec(await pick.innerText())?.[1])).toBeLessThanOrEqual(60);
      await expect(pick).toContainText("Has ");
      first.push(href!);
    }

    await askNez(page, "less sweet");
    await expect(answers(page)).toHaveCount(2);
    await expect(answers(page).last()).toContainText("You: less sweet");
    const second = await answers(page).last().getByRole("article").getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
    expect(second.filter((href) => first.includes(href)), "picks shown twice").toEqual([]);

    // Opening a pick and coming back keeps the talk.
    const name = await picks.first().getByRole("heading").innerText();
    await picks.first().getByRole("link").click();
    await page.waitForURL(`**${first[0]}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
    await page.goBack();
    await expect(answers(page)).toHaveCount(2);
    await page.getByRole("button", { name: "Start a new talk" }).click();
    await expect(page.getByRole("heading", { name: "Tell Nez the vibe" })).toBeVisible();
  });

  test("handles blank, too long and meaningless words", async ({ page }) => {
    await page.goto("/ask");
    const box = page.getByLabel("What are you after?");
    const send = page.getByRole("button", { name: "Ask Nez" });
    await expect(send).toBeDisabled();
    await box.fill("   ");
    await expect(send).toBeDisabled();
    await box.press("Enter");
    await expect(page.getByRole("heading", { name: "Tell Nez the vibe" })).toBeVisible();

    // Typing or pasting stops at the limit.
    await box.fill("");
    await box.focus();
    await page.keyboard.insertText("a".repeat(450));
    await expect(box).toHaveValue("a".repeat(400));

    // The server checks too. Without the box's own limit there is still a clear answer, and the words aren't lost.
    await box.evaluate((element) => element.removeAttribute("maxlength"));
    await box.fill("a".repeat(401));
    await send.click();
    await expect(page.getByRole("alert").filter({ hasText: "Keep it under 400 characters." })).toBeVisible();
    await expect(page.getByRole("textbox")).toHaveValue("a".repeat(401));

    await askNez(page, "qwerty");
    await expect(answers(page)).toHaveCount(1);
    await expect(answers(page)).toContainText("I didn’t get that one");
    await expect(answers(page).getByRole("article")).toHaveCount(0);
  });

  test("is accessible and fits", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/ask");
    await checkBothWidths(page, "/ask");
    await askNez(page, "vanilla for winter");
    await expect(answers(page)).toHaveCount(1);
    await checkBothWidths(page, "/ask with an answer");
  });
});

test("a vibe on the welcome page opens Nez with the words ready, but doesn't ask by itself", async ({ page }) => {
  await page.goto("/welcome");
  await page.getByRole("link", { name: "Clean like fresh laundry, but not boring" }).click();
  await page.waitForURL("**/ask?say=*");
  await expect(page.getByRole("textbox")).toHaveValue("Clean like fresh laundry, but not boring");
  await expect(answers(page)).toHaveCount(0);
  await page.getByRole("button", { name: "Ask Nez" }).click();
  await expect(answers(page)).toHaveCount(1);
});

test.describe("finding by notes", () => {
  test("picked notes give results that explain themselves, and the avoid list is a rule", async ({ page }) => {
    await page.goto("/find");
    await expect(matches(page)).toContainText("Pick one note");
    const pickers = page.getByRole("region", { name: "Pick what you love" });
    await pickers.getByRole("button", { name: /^Sweet/ }).click();
    await pickers.getByRole("button", { name: "Vanilla", exact: true }).click();
    await expect(page).toHaveURL(/\/find\?love=vanilla$/);
    await expect(heard(page).getByRole("button", { name: "Remove Vanilla" })).toBeVisible();
    await expect(matches(page).getByText("Start with this one")).toBeVisible();
    const results = matches(page).getByRole("article");
    expect(await results.count()).toBeGreaterThan(3);
    for (const text of await results.allInnerTexts()) expect(text).toMatch(/Has [^.]*vanilla/);

    // The heading, and so the name of the region, changes with the list.
    await pickers.getByRole("button", { name: "Avoid" }).click();
    await page.getByRole("region", { name: "Rule things out" }).getByRole("button", { name: "Tonka bean", exact: true }).click();
    await expect(page).toHaveURL(/\/find\?love=vanilla&avoid=tonka\+bean$/);
    await expect(heard(page).getByRole("button", { name: "Remove No tonka bean" })).toBeVisible();
    const links = await results.locator('a[href^="/fragrances/"]').evaluateAll((all) => [...new Set(all.map((link) => link.getAttribute("href")!))]);
    expect(links.length).toBeGreaterThan(3);
    // The scents' own pages are the proof: vanilla is in, tonka bean is not.
    const best = await (await page.request.get(links[0])).text();
    expect(best).toContain("/find?love=vanilla");
    for (const href of links.slice(0, 5)) {
      expect(await (await page.request.get(href)).text(), href).not.toContain("/find?love=tonka");
    }

    await heard(page).getByRole("button", { name: "Remove No tonka bean" }).click();
    await expect(page).toHaveURL(/\/find\?love=vanilla$/);
  });

  test("understands a sentence", async ({ page }) => {
    await page.goto("/find");
    await page.getByLabel("Say it in your own words").fill("vanilla, no rose, under $60");
    await expect(heard(page).getByRole("listitem")).toHaveText([/Vanilla/, /No rose/, /Up to \$60/]);
    await expect(page).toHaveURL(/love=vanilla&avoid=rose&max=60/);
    await expect(matches(page).getByText("Start with this one")).toBeVisible();
  });

  test("takes a dupe for Oud Wood as the perfume, not as a wish for oud", async ({ page }) => {
    await page.goto("/find");
    await page.getByLabel("Say it in your own words").fill("dupe for oud wood under $50");
    await expect(heard(page).getByRole("listitem")).toHaveText([/Up to \$50/]);
    await expect(page.getByRole("link", { name: "See it and its dupes" })).toHaveAttribute("href", "/fragrances/tom-ford-oud-wood-edp");
    await page.getByRole("button", { name: "Use the notes of Oud Wood" }).click();
    await expect(heard(page).getByRole("button", { name: "Remove Oud" })).toBeVisible();
    await expect(matches(page).getByRole("article").first()).toBeVisible();
  });

  test("opens a ?love= link with the answers ready, and ignores made-up notes", async ({ page }) => {
    await page.goto("/find?love=oud,not-a-note,tonka+bean");
    await expect(heard(page).getByRole("listitem")).toHaveText([/Oud/, /Tonka bean/]);
    await expect(matches(page).getByRole("article").first()).toContainText(/Has .*(oud|tonka bean)/);
    await expect(page.getByRole("region", { name: "Pick what you love" })).toHaveCount(0);
    await matches(page).getByRole("link", { name: /^See / }).click();
    await page.waitForURL("**/fragrances/*");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("is accessible and fits", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/find");
    await page.getByRole("button", { name: /^Sweet/ }).click();
    await checkBothWidths(page, "/find with the notes open");
    await page.goto("/find?love=vanilla,rose&avoid=oud&season=winter&max=200");
    await expect(matches(page).getByText("Start with this one")).toBeVisible();
    await checkBothWidths(page, "/find with matches");
  });
});

test.describe("dupes", () => {
  test("search an original, open its pairs, see who says so", async ({ page }) => {
    await page.goto("/dupes");
    await page.getByRole("searchbox").fill("aventus");
    const found = page.getByRole("search").getByRole("link", { name: /Aventus/ }).first();
    await expect(found).toContainText("Has a dupe");
    await found.click();
    await page.waitForURL("**/dupes/creed-aventus-edp");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Aventus dupes");
    await expect(page.getByText("5 Middle Eastern bottles people compare to")).toBeVisible();

    const pairs = page.getByRole("region", { name: /^Aventus and / });
    await expect(pairs).toHaveCount(5);
    for (const pair of await pairs.all()) {
      await expect(pair.getByRole("heading", { name: "Where people compare them" })).toBeVisible();
      const sources = pair.locator('a[target="_blank"]');
      expect(await sources.count()).toBeGreaterThan(0);
      for (const source of await sources.all()) {
        const href = (await source.getAttribute("href"))!;
        expect(href).toMatch(/^https:\/\//);
        await expect(source).toHaveText(/tiktok\.com/.test(href) ? "TikTok" : /reddit\.com/.test(href) ? /^Reddit/ : new URL(href).hostname.replace(/^www\./, ""));
        await expect(source).toHaveAttribute("rel", /nofollow/);
      }
    }
    await page.getByRole("link", { name: "All dupes" }).click();
    await page.waitForURL("**/dupes");
  });

  test("a poster opens its pair, and an unknown name says so", async ({ page }) => {
    await page.goto("/dupes");
    const poster = page.getByRole("region", { name: "Same mood, less money" }).getByRole("link").first();
    const href = (await poster.getAttribute("href"))!;
    await poster.click();
    await page.waitForURL(`**${href}`);
    await expect(page.getByRole("heading", { name: "Where people compare them" }).first()).toBeVisible();
    await page.goto("/dupes");
    await page.getByRole("searchbox").fill("zzzzqqqq");
    await expect(page.getByRole("search")).toContainText("Nothing matches “zzzzqqqq”");
  });

  test("is accessible and fits", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/dupes");
    await checkBothWidths(page, "/dupes");
    await page.getByRole("searchbox").fill("aventus");
    await expect(page.getByRole("search").getByRole("link").first()).toBeVisible();
    await checkBothWidths(page, "/dupes with a search");
    await page.goto("/dupes/creed-aventus-edp");
    await checkBothWidths(page, "/dupes/creed-aventus-edp");
  });
});

test("Find sends a wish for a house on to Nez, who keeps to it", async ({ page }) => {
  await page.goto("/find");
  await page.getByLabel("Say it in your own words").fill("a chanel for summer");
  await page.getByRole("link", { name: "ask Nez", exact: true }).click();
  await page.waitForURL("**/ask?*");
  await expect(page.getByLabel("What are you after?")).toHaveValue("a chanel for summer");
  await page.getByRole("button", { name: "Ask Nez" }).click();
  await expect(page.locator("main a[href^='/fragrances/']").first()).toBeVisible();
  const picks = await page.locator("main a[href^='/fragrances/']").evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
  expect(picks.filter((href) => !href.startsWith("/fragrances/chanel-"))).toEqual([]);
});
