import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { addAndRank, expect, noSidewaysScroll, signUp, test } from "./helpers";

async function accessible(page: Page, name: string) {
  await noSidewaysScroll(page);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map(({ id, nodes }) => `${name} ${id}: ${nodes[0].html}`)).toEqual([]);
}

test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: "reduce" }));

test("logging a day you missed, then taking it back", async ({ page }) => {
  await signUp(page);
  await addAndRank(page, "aventus", "Aventus");
  await page.goto("/wear");
  await page.getByRole("button", { name: "Previous month" }).click();
  await page.getByRole("button", { name: /\b10\b.*nothing logged/ }).click();
  await page.getByRole("button", { name: "Add Aventus" }).click();
  await expect(page.getByRole("link", { name: "Wore Aventus" })).toBeVisible();

  // Still there after a reload, on the same day.
  await page.reload();
  await page.getByRole("button", { name: "Previous month" }).click();
  await page.getByRole("button", { name: /\b10\b.*: Aventus/ }).click();
  await accessible(page, "/wear");
  await page.getByRole("button", { name: "Remove Aventus" }).click();
  await expect(page.getByRole("button", { name: /\b10\b.*nothing logged/ })).toBeVisible();
  await expect(page.getByRole("region", { name: "Most worn" })).toBeHidden();
});

test("a year page needs a real year", async ({ page }) => {
  await signUp(page);
  expect((await page.request.get("/wear/year/1999")).status()).toBe(404);
  expect((await page.request.get("/wear/year/soon")).status()).toBe(404);
  await page.goto(`/wear/year/${new Date().getFullYear()}`);
  await accessible(page, "/wear/year");
});

test("pasting a list adds only what was picked", async ({ page }) => {
  await signUp(page);
  await page.goto("/add/paste");
  await page.getByLabel("One scent per line").fill("1. Creed Aventus EDP\n- Lattafa Khamrah\nqzxv blorp\nCreed Aventus EDP");
  await page.getByRole("button", { name: "Look up 3 scents" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("ready to add");
  await expect(page.getByText("qzxv blorp").first()).toBeVisible();
  await accessible(page, "/add/paste");
  await page.getByRole("button", { name: /^Add \d+ to my collection$/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("added");
  await page.getByRole("link", { name: "See my collection" }).click();
  await expect(page.getByText("Aventus").first()).toBeVisible();
});

test("browsing by house and narrowing the catalog", async ({ page }) => {
  await page.goto("/houses");
  await accessible(page, "/houses");
  await page.getByRole("link", { name: /^Lattafa\b/ }).first().click();
  await page.waitForURL("**/houses/lattafa");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Lattafa");
  await page.getByRole("link", { name: "Khamrah", exact: false }).first().click();
  await page.waitForURL("**/fragrances/lattafa-khamrah*");

  await page.goto("/fragrances");
  await page.getByRole("button", { name: /^Middle Eastern/ }).click();
  await page.getByRole("button", { name: /^Under \$50/ }).click();
  // Until the second filter shows as picked, the count still belongs to the first one.
  await expect(page.getByRole("button", { name: /^Under \$50/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText(/^\d+ found\.$/)).toBeVisible();
  const found = await page.getByText(/^\d+ found\.$/).innerText();
  // The filters live in the address, so a reload or a shared link shows the same list.
  await page.reload();
  await expect(page.getByText(found)).toBeVisible();
  await accessible(page, "/fragrances");
  await page.getByRole("button", { name: "Clear filters" }).or(page.getByRole("link", { name: "Clear filters" })).click();
  await expect(page.getByText(found)).toBeHidden();
});

test("a bad house address is a 404", async ({ request }) => {
  expect((await request.get("/houses/no-such-house")).status()).toBe(404);
});

test("comparing any two scents by searching for them", async ({ page }) => {
  await page.goto("/matchups");
  await expect(page.getByRole("button", { name: "Compare" })).toBeDisabled();
  await page.getByLabel("First fragrance").fill("creed aventus");
  await page.getByRole("button", { name: /^Aventus\s*Creed/ }).first().click();
  // Focus moves to the second search, so the keyboard alone is enough.
  await expect(page.getByLabel("Second fragrance")).toBeFocused();
  await page.keyboard.type("lattafa khamrah");
  await expect(page.getByRole("button", { name: /^Khamrah/ }).first()).toBeVisible();
  await accessible(page, "/matchups");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Compare" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.waitForURL("**/matchups/creed-aventus-edp-vs-lattafa-khamrah-edp");
});

test("cost per wear appears after three wears and a price", async ({ page }) => {
  await signUp(page);
  await addAndRank(page, "aventus", "Aventus");
  await page.goto("/wear");
  await page.getByRole("button", { name: "Previous month" }).click();
  for (const day of [10, 11, 12]) {
    await page.getByRole("button", { name: new RegExp(`\\b${day}\\b.*nothing logged`) }).click();
    await page.getByRole("button", { name: "Add Aventus" }).click();
    await expect(page.getByRole("link", { name: "Wore Aventus" })).toBeVisible();
  }
  await page.goto("/collection/creed-aventus-edp");
  const cost = page.getByRole("region", { name: "Cost per wear" });
  await expect(cost).toContainText("Add the price you paid");
  await page.getByLabel("Price paid").fill("90");
  await page.getByRole("button", { name: "Save details" }).click();
  await expect(cost).toContainText("30.00");
  await expect(cost).toContainText("3 wears");
  // Finishing the bottle keeps its rank and its cost, and stops it from being suggested.
  await page.getByRole("button", { name: "Used up" }).click();
  await expect(cost).toContainText("per logged wear in the end");
  await expect(page.getByText("Number 1.")).toBeVisible();
  await accessible(page, "/collection/[slug]");
});

test("a real bottle photo is credited on its page and in the credits", async ({ page }) => {
  await page.goto("/fragrances/versace-eros-edt");
  await expect(page.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0");
  await page.getByRole("contentinfo").getByRole("link", { name: "Photo credits" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Photo credits");
  await expect(page.getByRole("link", { name: "Versace Eros" })).toBeVisible();
  await expect(page.getByText("by Benny191")).toBeVisible();
  // A picture that can't be read has no natural size.
  const image = page.locator('img[src="/bottles/versace-eros-edt.svg?small"]');
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await accessible(page, "/credits");
});
