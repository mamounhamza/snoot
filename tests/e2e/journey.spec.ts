import { readFile } from "node:fs/promises";
import { addAndRank, expect, fillSignUp, noSidewaysScroll, PASSWORD, test } from "./helpers";

function pngSize(file: Buffer) {
  expect(file.subarray(1, 4).toString()).toBe("PNG");
  return [file.readUInt32BE(16), file.readUInt32BE(20)];
}

test("a visitor tries it, signs up, builds a list, votes, shares, and comes back", async ({ page }) => {
  test.setTimeout(120_000);
  const email = `journey-${crypto.randomUUID().slice(0, 8)}@test.invalid`;

  await test.step("try as a guest", async () => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/find$/);
    await page.getByRole("link", { name: "See how Snoot works" }).click();
    await page.getByRole("link", { name: "Rank three now" }).click();
    for (const [search, name] of [["suavage", "Sauvage Dior, Eau de Toilette"], ["aventus", "Aventus"], ["khamrah", "Khamrah"]]) {
      await page.getByRole("searchbox").fill(search);
      await page.getByRole("button", { name }).first().click();
    }
    for (const [index, name] of ["Sauvage", "Aventus", "Khamrah"].entries()) {
      await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
      await page.getByRole("button", { name: "Full bottle" }).click();
      await page.getByRole("button", { name: "Loved it" }).click();
      if (index === 0) continue;
      const duel = page.getByRole("region", { name: "Which do you like more?" });
      await expect(duel).toBeVisible();
      if (index === 1) {
        // Progress survives a reload in the middle of a question.
        await page.reload();
        await expect(duel).toBeVisible();
      }
      while (await duel.isVisible()) {
        const before = await duel.innerText();
        await duel.locator(".choice").first().click();
        await expect.poll(async () => (await duel.isVisible()) ? duel.innerText() : "").not.toBe(before);
      }
    }
    await expect(page.getByRole("heading", { name: "Your first three" })).toBeVisible();
    await expect(page.getByRole("listitem").first()).toContainText("Khamrah");
  });

  await test.step("sign up and keep the guest list", async () => {
    await page.getByRole("link", { name: "Save my list" }).click();
    await fillSignUp(page, "Journey", email);
    await page.waitForURL("**/collection");
    await expect(page.getByText("3 ranked, 3 in total")).toBeVisible();
    await expect(page.getByRole("listitem").filter({ hasText: "Khamrah" })).toContainText("10.0");
    await expect(page.getByRole("listitem").filter({ hasText: "Sauvage" })).toContainText("8.0");
  });

  await test.step("add and rank six", async () => {
    const started = Date.now();
    await addAndRank(page, "tobaco vanille", "Tobacco Vanille", { label: "Decant" });
    expect(Date.now() - started).toBeLessThan(20_000);
    await addAndRank(page, "santal", "Santal 33", { label: "Sample", winner: "old" });
    await addAndRank(page, "acqua di gio", "Acqua di Giò", { reaction: "It was fine" });
    await addAndRank(page, "cool water", "Cool Water", { reaction: "It was fine", label: "Tried it" });
    await addAndRank(page, "ck one", "CK One", { reaction: "Didn't like it" });
    await addAndRank(page, "black opium", "Black Opium");
    await page.goto("/collection");
    await expect(page.getByText("9 ranked, 9 in total")).toBeVisible();
  });

  await test.step("filter, sort and change view", async () => {
    await page.getByText("Filter", { exact: true }).click();
    await page.getByLabel("Show").selectOption("Decant");
    await expect(page.getByRole("listitem").filter({ has: page.locator("a[href^='/collection/']") })).toHaveCount(1);
    await expect(page).toHaveURL(/show=decant/);
    await page.getByLabel("Season").selectOption("Summer");
    await expect(page.getByText("Nothing here matches")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    await page.getByRole("button", { name: "Shelf" }).click();
    await page.getByLabel("Sort").selectOption("Name");
    await expect(page.locator("main ol > li").first()).toContainText("Acqua di Giò");
    await noSidewaysScroll(page);
  });

  await test.step("vote on a matchup without changing the ranking, then accept the change", async () => {
    await page.goto("/matchups/davidoff-cool-water-edt-vs-dior-sauvage-edt");
    await expect(page.getByText("Only owners vote")).toBeVisible();

    await page.goto("/matchups/dior-sauvage-edt-vs-creed-aventus-edp");
    await expect(page).toHaveURL(/creed-aventus-edp-vs-dior-sauvage-edt$/);
    await expect(page.getByText("Not enough votes yet")).toBeVisible();
    await expect(page.locator("main")).not.toContainText("%");
    await page.locator(".choice", { hasText: "Sauvage" }).click();
    await expect(page.getByText("Vote saved")).toBeVisible();
    await expect(page.getByText("Your list has Aventus above Sauvage")).toBeVisible();

    const position = async () => {
      // Asked by the page itself, because a browser copes with a connection the server just closed.
      const list = await page.evaluate(() => fetch("/api/export?format=json").then((response) => response.json()));
      const rank = (slug: string) => list.collection.find((item: { slug: string }) => item.slug === slug).rank;
      return rank("dior-sauvage-edt") - rank("creed-aventus-edp");
    };
    expect(await position()).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Update my list" }).click();
    await expect(page.getByText("is now just above")).toBeVisible();
    expect(await position()).toBe(-1);
  });

  await test.step("vote through the deck", async () => {
    await page.goto("/matchups");
    const bar = page.getByRole("progressbar");
    await expect(bar).toHaveAttribute("aria-valuenow", "0");
    await page.locator(".choice").first().click();
    await expect(bar).toHaveAttribute("aria-valuenow", "1");
    await page.getByRole("button", { name: "Too close to call" }).click();
    await expect(bar).toHaveAttribute("aria-valuenow", "2");
  });

  await test.step("download the images", async () => {
    await page.goto("/share");
    // Each button appears when its own picture is ready, in either order.
    for (const [name, size] of [["Story", [1080, 1920]], ["Square", [1080, 1080]]] as const) {
      const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("region", { name }).getByRole("link", { name: "Download" }).click()]);
      expect(pngSize(await readFile(await download.path()))).toEqual(size);
    }
  });

  await test.step("log out and back in", async () => {
    await page.goto("/settings");
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page.getByRole("heading", { name: "What do you want to smell like?" })).toBeVisible();
    await page.goto("/collection");
    await expect(page).toHaveURL(/sign-in$/);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(PASSWORD);
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.waitForURL("**/find");
    await page.getByRole("link", { name: "Collection" }).click();
    await expect(page.getByText("9 ranked, 9 in total")).toBeVisible();
  });
});
