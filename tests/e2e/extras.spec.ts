import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { addAndRank, expect, noSidewaysScroll, signUp, test } from "./helpers";

async function publish(page: Page, name: string) {
  const handle = `${name}-${crypto.randomUUID().slice(0, 8)}`;
  await page.goto("/settings");
  await page.getByLabel("Link name").fill(handle);
  await page.getByRole("button", { name: "Turn on public page" }).click();
  await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible();
  return handle;
}

test("wear log and suggestion", async ({ page }) => {
  await signUp(page);
  await addAndRank(page, "acqua di gio", "Acqua di Giò");
  await addAndRank(page, "tobacco vanille", "Tobacco Vanille");
  await page.goto("/wear");
  const suggestion = page.getByRole("region", { name: "Suggestion" });
  await expect(suggestion.getByRole("heading")).toHaveText("Tobacco Vanille");
  await suggestion.getByRole("button", { name: "Summer" }).click();
  await expect(suggestion).toContainText("Number 2 on your list, tagged for summer, no wears logged.");
  await suggestion.getByRole("button", { name: "Wore this today" }).click();
  await expect(suggestion.getByRole("button", { name: "Worn today" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Wore Acqua di Giò" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Most worn" })).toContainText("1 day");
  await suggestion.getByRole("button", { name: "Worn today" }).click();
  await expect(page.getByRole("region", { name: "Most worn" })).toBeHidden();
  await suggestion.getByRole("button", { name: "Work" }).click();
  await expect(suggestion).toContainText("Nothing you own is tagged for that");
  await noSidewaysScroll(page);
});

test("comparing two public lists", async ({ page, browser }) => {
  await signUp(page, "Avery");
  await addAndRank(page, "aventus", "Aventus");
  await addAndRank(page, "khamrah", "Khamrah");
  const mine = await publish(page, "avery");

  const context = await browser.newContext({ extraHTTPHeaders: { "x-forwarded-for": `10.99.${Date.now() % 250}.7` } });
  const other = await context.newPage();
  await signUp(other, "Blake");
  await addAndRank(other, "aventus", "Aventus");
  await addAndRank(other, "khamrah", "Khamrah", { reaction: "Didn't like it" });
  const theirs = await publish(other, "blake");

  await page.goto(`/u/${theirs}`);
  await page.getByRole("link", { name: "Compare with mine" }).click();
  await page.waitForURL(`**/u/${mine}/with/${theirs}`);
  await expect(page.getByText("2 fragrances in common")).toBeVisible();
  await expect(page.locator("section", { hasText: "You both love" })).toContainText("Aventus");
  await expect(page.locator("section", { hasText: "Where you disagree" })).toContainText("Khamrah");

  await other.goto("/settings");
  await other.getByRole("button", { name: "Turn off" }).click();
  await expect(other.getByRole("button", { name: "Turn on public page" })).toBeVisible();
  expect((await page.request.get(`/u/${mine}/with/${theirs}`)).status()).toBe(404);
  await context.close();
});

test("installs with a name and icons", async ({ request }) => {
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.display).toBe("standalone");
  for (const icon of manifest.icons) {
    const file = await (await request.get(icon.src)).body();
    expect(`${file.readUInt32BE(16)}x${file.readUInt32BE(20)}`).toBe(icon.sizes);
  }
});

test("main screens pass an accessibility scan", async ({ page }) => {
  // Entrance motion fades text in, which would be measured halfway.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const scan = async (path: string) => {
    await page.goto(path);
    await expect(page.locator(".waiting")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map(({ id, nodes }) => `${path} ${id}: ${nodes[0].html}`)).toEqual([]);
  };
  for (const path of ["/", "/welcome", "/try", "/sign-in", "/sign-up", "/privacy"]) await scan(path);
  await signUp(page);
  await scan("/collection");
  await addAndRank(page, "aventus", "Aventus");
  await addAndRank(page, "khamrah", "Khamrah");
  for (const path of ["/collection", "/collection?view=shelf", "/collection/creed-aventus-edp", "/layers", "/rank/chanel-no-5-edp", "/add", "/submit", "/matchups", "/matchups/creed-aventus-edp-vs-lattafa-khamrah-edp", "/fragrances", "/fragrances/creed-aventus-edp", "/share", "/wear", "/taste", "/settings"]) await scan(path);
});

test("pages don't jump while they load", async ({ page }) => {
  await page.addInitScript(() => {
    const seen = window as unknown as { jumped: number };
    seen.jumped = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) if (!entry.hadRecentInput) seen.jumped += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await signUp(page);
  await addAndRank(page, "aventus", "Aventus");
  const check = async (paths: string[]) => {
    for (const path of paths) {
      await page.goto(path, { waitUntil: "networkidle" });
      // Google's limit for "good" is 0.1.
      expect(await page.evaluate(() => (window as unknown as { jumped: number }).jumped), path).toBeLessThan(0.1);
    }
  };
  await check(["/collection", "/collection/creed-aventus-edp", "/layers", "/add", "/wear", "/matchups", "/settings"]);
  await page.context().clearCookies();
  await check(["/", "/welcome", "/try", "/find", "/ask", "/dupes", "/matchups", "/houses", "/fragrances", "/fragrances/versace-eros-edt"]);
});

test("a long name stays above its bottle", async ({ page }) => {
  for (const [width, height] of [[320, 568], [390, 667], [390, 844]]) {
    await page.setViewportSize({ width, height });
    for (const slug of ["lattafa-pride-masa-edp", "jean-paul-gaultier-le-male-elixir-parfum", "valentino-uomo-born-in-roma-coral-fantasy-edt"]) {
      await page.goto(`/fragrances/${slug}`);
      const name = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
      const bottle = (await page.locator(`img[src^="/bottles/${slug}"]`).first().boundingBox())!;
      // Every drawing leaves at least this much air above the cap.
      expect(name.y + name.height, `${slug} at ${width} by ${height}`).toBeLessThanOrEqual(bottle.y + bottle.height * 0.063);
    }
  }
});

test("the winner's score stays on one line at desktop sizes", async ({ page }) => {
  await signUp(page, "Wide");
  for (const [search, name] of [["Aventus", "Aventus"], ["Khamrah", "Khamrah"], ["Sauvage", "Sauvage"]]) await addAndRank(page, search, name);
  await page.goto("/collection");
  for (const width of [1024, 1280, 1440, 1680, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const first = page.locator("ol > li").first();
    const score = first.getByText("Score 10.0", { exact: true }).first();
    await expect(score).toBeVisible();
    const [box, lineHeight] = [(await score.boundingBox())!, await score.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))];
    // Broken over two lines, it would be about twice as tall as its letters.
    expect(box.height, `at ${width}`).toBeLessThan(lineHeight * 1.4);
    const bottle = (await first.locator("img").boundingBox())!;
    // Every drawing has some empty room at its side.
    expect(box.x + box.width, `at ${width}`).toBeLessThanOrEqual(bottle.x + bottle.width * 0.12);
  }
});

test("on a phone, ranking starts at the top of the screen after the third pick", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto("/try");
  for (let pick = 0; pick < 3; pick++) {
    const next = page.getByRole("button", { name: /Pick$/ }).nth(3);
    await next.scrollIntoViewIfNeeded();
    await next.click();
  }
  await expect(page.getByText("What do you have?")).toBeInViewport();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("sharing uses the picture already on screen", async ({ page }) => {
  // This browser can't share files, so stand in for a phone that can.
  await page.addInitScript(() => {
    Object.assign(navigator, {
      canShare: () => true,
      share: async ({ files }: { files: File[] }) => { (window as unknown as { shared: string }).shared = `${files[0].name} ${files[0].type} ${files[0].size > 1000}`; },
    });
  });
  let drawn = 0;
  page.on("request", (request) => { if (request.url().includes("/api/share")) drawn += 1; });
  await signUp(page, "Sharer");
  await addAndRank(page, "Aventus", "Aventus");
  await page.goto("/share");
  await expect(page.getByRole("button", { name: "Share", exact: true })).toHaveCount(2);
  const before = drawn;
  await page.getByRole("button", { name: "Share", exact: true }).first().click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { shared?: string }).shared)).toBe("my-top-five-story.png image/png true");
  expect(drawn).toBe(before);
});
