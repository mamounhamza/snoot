import { addAndRank, expect, noSidewaysScroll, PASSWORD, signUp, test } from "./helpers";

const duelIn = (page: import("@playwright/test").Page) => page.getByRole("region", { name: "Which do you like more?" });

test("undo, resume after closing, ties and re-ranking", async ({ page }) => {
  await signUp(page);
  await addAndRank(page, "sauvage edt", "Sauvage");
  await addAndRank(page, "aventus", "Aventus");
  await addAndRank(page, "khamrah", "Khamrah");

  await page.goto("/rank/chanel-no-5-edp");
  await page.getByRole("button", { name: "Sample" }).click();
  await page.getByRole("button", { name: "Loved it" }).click();
  await expect(duelIn(page)).toContainText("Aventus");
  await page.keyboard.press("ArrowRight");
  await expect(duelIn(page)).toContainText("Sauvage");

  // Close the page in the middle, then pick it up from the collection.
  await page.goto("/collection");
  await page.getByRole("link", { name: /You were ranking No\. 5/ }).click();
  await expect(duelIn(page)).toContainText("Sauvage");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(duelIn(page)).toContainText("Aventus");
  await page.getByRole("button", { name: "Too close to call" }).click();
  await expect(page.getByRole("heading", { name: "No. 5 is number 3" })).toBeFocused();
  await expect(page.getByText("just below Aventus and above Sauvage")).toBeVisible();

  // Undo also works after it's finished.
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(duelIn(page)).toContainText("Aventus");
  await page.getByRole("button", { name: "Stop and keep my list" }).click();
  await expect(page.getByText("3 ranked, 4 in total")).toBeVisible();

  await page.goto("/collection/lattafa-khamrah-edp");
  await page.getByRole("link", { name: "Rank it again" }).click();
  await page.getByRole("button", { name: "It was fine" }).click();
  await expect(page.getByTestId("new-score")).toHaveText("6.9");
});

test("details, wishlist, and removal", async ({ page }) => {
  await signUp(page);
  await page.goto("/rank/creed-aventus-edp");
  await page.getByRole("button", { name: "Wishlist" }).click();
  await expect(page).toHaveURL(/\/wishlist$/);
  await page.getByRole("link", { name: "I tried Aventus" }).click();
  await page.getByRole("button", { name: "Decant" }).click();
  await page.getByRole("button", { name: "Loved it" }).click();
  await expect(page.getByTestId("new-score")).toHaveText("10.0");

  await page.goto("/collection/creed-aventus-edp");
  await page.getByLabel("Notes").fill("Pineapple and smoke");
  await page.getByLabel("Price paid").fill("lots");
  await page.getByRole("button", { name: "Save details" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Enter a price" })).toBeVisible();
  await page.getByLabel("Price paid").fill("85.50");
  await page.getByText("Summer", { exact: true }).click();
  await page.getByRole("button", { name: "Save details" }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Notes")).toHaveValue("Pineapple and smoke");
  await expect(page.getByLabel("Price paid")).toHaveValue("85.50");
  await expect(page.getByLabel("Summer")).toBeChecked();

  await page.getByRole("button", { name: "Remove from collection" }).click();
  await page.getByRole("button", { name: "Remove it" }).click();
  await expect(page.getByText("Your shelf is empty")).toBeVisible();
});

test("a submission works for its sender and is hidden from everyone else", async ({ page, browser }) => {
  await signUp(page);
  await page.goto("/add");
  await page.getByRole("searchbox").fill("zzgarden");
  await page.getByRole("link", { name: "Add it yourself" }).click();
  await expect(page.getByLabel("Fragrance name")).toHaveValue("zzgarden");
  await page.getByLabel("Brand").fill("Tiny House");
  await page.getByRole("button", { name: "Add and rank it" }).click();
  await page.waitForURL("**/rank/tiny-house-zzgarden-*");
  const slug = page.url().split("/").pop()!;
  await page.getByRole("button", { name: "Full bottle" }).click();
  await page.getByRole("button", { name: "Loved it" }).click();
  await expect(page.getByTestId("new-score")).toBeVisible();

  const stranger = await browser.newContext();
  expect((await stranger.request.get(`/fragrances/${slug}`)).status()).toBe(404);
  expect(await (await stranger.request.get("/sitemap.xml")).text()).not.toContain(slug);
  await stranger.close();
});

test.describe("private pages", () => {
  // The browser itself logs a line for each 404 page this test opens on purpose.
  test.use({ allowedErrors: [/404/] });

  test("a public page can be turned on and off and never shows private things", async ({ page, browser }) => {
    const email = await signUp(page, "Quinn");
    await addAndRank(page, "aventus", "Aventus");
    await page.goto("/collection/creed-aventus-edp");
    await page.getByLabel("Notes").fill("top-secret-note");
    await page.getByLabel("Price paid").fill("987.65");
    await page.getByRole("button", { name: "Save details" }).click();
    await expect(page.getByText("Saved", { exact: true })).toBeVisible();

    const handle = `quinn-${crypto.randomUUID().slice(0, 8)}`;
    const stranger = await browser.newContext();
    const visit = () => stranger.request.get(`/u/${handle}`);
    expect((await visit()).status()).toBe(404);

    await page.goto("/settings");
    await page.getByLabel("Link name").fill(handle);
    await page.getByRole("button", { name: "Turn on public page" }).click();
    await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible();
    const shown = await visit();
    expect(shown.status()).toBe(200);
    const html = await shown.text();
    expect(html).toContain("Aventus");
    expect(html).toMatch(/name="robots" content="noindex/);
    for (const secret of [email, "top-secret-note", "987.65", "98765"]) expect(html).not.toContain(secret);
    expect((await stranger.request.get(`/u/${handle}/opengraph-image`)).headers()["cache-control"]).toContain("no-store");

    await page.getByRole("button", { name: "Turn off" }).click();
    await expect(page.getByRole("button", { name: "Turn on public page" })).toBeVisible();
    expect((await visit()).status()).toBe(404);
    for (const path of ["/api/export", "/api/share"]) expect((await stranger.request.get(path)).status()).toBe(401);
    await stranger.close();
    await page.goto(`/u/${handle}`);
    await expect(page.getByText("Nothing on this shelf")).toBeVisible();
  });
});

test("search engines get the right pages", async ({ request }) => {
  const matchup = await (await request.get("/matchups/creed-aventus-edp-vs-dior-sauvage-edt")).text();
  expect(matchup).toMatch(/name="robots" content="noindex/);
  expect(matchup).toContain("<title>Creed Aventus vs Dior Sauvage");
  expect(matchup).toMatch(/property="og:image"/);
  const fragrance = await (await request.get("/fragrances/creed-aventus-edp")).text();
  expect(fragrance).not.toContain("noindex");
  expect(fragrance).toMatch(/rel="canonical" href="http:\/\/localhost:3211\/fragrances\/creed-aventus-edp"/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/fragrances/creed-aventus-edp");
  expect(sitemap).not.toContain("-vs-");
  for (const path of ["/opengraph-image", "/fragrances/creed-aventus-edp/opengraph-image", "/matchups/creed-aventus-edp-vs-dior-sauvage-edt/opengraph-image"]) {
    const image = await request.get(path);
    expect(image.status(), path).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
  }
  expect((await request.get("/matchups/nothing-vs-here")).status()).toBe(404);
});

test.describe("deleting an account", () => {
  test.use({ allowedErrors: [/400|401/] });

  test("needs the password and ends the login", async ({ page }) => {
    const email = await signUp(page);
    await addAndRank(page, "aventus", "Aventus");
    await page.goto("/settings");
    await page.getByRole("button", { name: "Delete my account" }).click();
    await page.getByLabel("Enter your password").fill("not my password");
    await page.getByRole("button", { name: "Delete everything" }).click();
    await expect(page.getByRole("alert").filter({ hasText: /password/i })).toBeVisible();
    await page.getByLabel("Enter your password").fill(PASSWORD);
    await page.getByRole("button", { name: "Delete everything" }).click();
    await expect(page.getByRole("heading", { name: "What do you want to smell like?" })).toBeVisible();
    await page.goto("/sign-in");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(PASSWORD);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByRole("alert").filter({ hasText: /invalid/i })).toBeVisible();
  });
});

test.describe("changing the account", () => {
  test.use({ allowedErrors: [/400/] });

  test("a new name shows at once, and a new password replaces the old one", async ({ page }) => {
    await signUp(page);
    await page.goto("/settings");
    await page.getByLabel("Name", { exact: true }).fill("Renamed Person");
    await page.getByRole("button", { name: "Save name" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Renamed Person");

    await page.getByLabel("Current password").fill("not my password");
    await page.getByLabel("New password").fill("a brand new password");
    await page.getByRole("button", { name: "Change password" }).click();
    await expect(page.getByRole("alert").filter({ hasText: /password/i })).toBeVisible();
    await page.getByLabel("Current password").fill(PASSWORD);
    await page.getByRole("button", { name: "Change password" }).click();
    await expect(page.getByText("Password changed")).toBeVisible();
    // Still signed in here.
    await page.goto("/collection");
    await expect(page).toHaveURL(/\/collection$/);
  });
});

test("nothing scrolls sideways on the smallest phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await signUp(page);
  await addAndRank(page, "love dont be shy", "Love, Don't Be Shy");
  for (const path of ["/collection", "/collection?view=shelf", "/add", "/matchups", "/share", "/settings", "/fragrances", "/fragrances/chanel-coco-mademoiselle-edp", "/matchups/chanel-coco-mademoiselle-edp-vs-dior-dior-homme-intense-edp"]) {
    await page.goto(path);
    await noSidewaysScroll(page);
  }
});

test("layering: a scent on the shelf shows what goes with it, and why", async ({ page }) => {
  await page.goto("/layers");
  await expect(page).toHaveURL(/\/sign-in/);
  await signUp(page);
  await addAndRank(page, "khamrah", "Khamrah");
  await page.goto("/collection/lattafa-khamrah-edp");
  const panel = page.getByRole("complementary", { name: "Layers well with" });
  await expect(panel).toContainText("it’s the only bottle on your shelf");
  await page.goto("/layers");
  await expect(page.getByRole("heading", { name: "It takes two" })).toBeVisible();

  await page.goto("/rank/giorgio-armani-acqua-di-gio-edt");
  await page.getByRole("button", { name: "Full bottle" }).click();
  // The next question shows once the bottle is saved.
  await expect(page.getByRole("button", { name: "Loved it" })).toBeVisible();
  await page.goto("/collection/lattafa-khamrah-edp");
  await expect(panel).toContainText("Both have bergamot, so they blend. Spray Khamrah first.");
  await panel.getByRole("link", { name: "Acqua di Giò" }).click();
  // The other way round it still says to start with the heavier one.
  await expect(page.getByRole("heading", { level: 1, name: "Acqua di Giò" })).toBeVisible();
  await expect(panel).toContainText("Spray Khamrah first.");
  await panel.getByRole("link", { name: "Best pairs on your shelf" }).click();
  await expect(page.getByRole("heading", { name: "Khamrah and Acqua di Giò" })).toBeVisible();
  await noSidewaysScroll(page);
});

test("home is Discover for members too, with their collection next to it", async ({ page }) => {
  await signUp(page, "Homebody");
  await page.goto("/");
  await expect(page).toHaveURL(/\/find$/);
  const tabs = page.getByRole("navigation", { name: "Tabs" });
  await expect(tabs.getByRole("link")).toHaveText(["Discover", "Collection", "Add", "Friends", "Wear"]);
  await expect(tabs.getByRole("link", { name: "Discover" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: "See how Snoot works" })).toHaveCount(0);
  await page.goto("/sign-in");
  await expect(page).toHaveURL(/\/find$/);
});
