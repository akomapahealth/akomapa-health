import { expect, type Page } from "@playwright/test";
import { test } from "./media/playwright";
import { announcementCampaign } from "../src/data/announcements";
import { BRAND } from "../src/config/brand";

/**
 * Static homepage hero E2E coverage:
 * - brand intro only (no announcement slideshow)
 * - primary/secondary CTAs present
 * - no pagination dots or slide chrome
 */

async function dismissAnnouncementPopup(page: Page) {
  await page.addInitScript((version: string) => {
    try {
      localStorage.setItem("akomapa-announcements-dismissed", version);
    } catch {
      /* noop */
    }
  }, announcementCampaign.version);
}

test.describe("Homepage static hero", () => {
  test.beforeEach(async ({ page }) => {
    await dismissAnnouncementPopup(page);
  });

  test("renders brand hero with CTAs and no carousel chrome", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const hero = page.getByTestId("hero-slider");
    await expect(hero).toBeVisible();

    await expect(
      hero.getByRole("heading", { level: 1, name: BRAND.heroHeadline }),
    ).toBeVisible();

    await expect(
      hero.getByRole("link", {
        name: new RegExp(BRAND.heroPrimaryCTA.label, "i"),
      }),
    ).toHaveAttribute("href", BRAND.heroPrimaryCTA.href);

    await expect(
      hero.getByRole("link", {
        name: new RegExp(BRAND.heroSecondaryCTA.label, "i"),
      }),
    ).toHaveAttribute("href", BRAND.heroSecondaryCTA.href);

    await expect(page.getByTestId("hero-slider-pagination")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /previous slide/i })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /next slide/i })).toHaveCount(0);
  });
});

test("visitors can browse field photos and return to the opener", async ({ page }) => {
  await dismissAnnouncementPopup(page);
  await page.goto("/");
  const opener = page.getByRole("button", { name: "View photos" });
  await opener.click();
  const gallery = page.getByRole("dialog", { name: "Community health photographs" });
  await expect(gallery).toBeVisible();
  await expect(gallery.getByRole("button", { name: "Close photos" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(gallery).toContainText("4 / 4");
  await gallery.getByRole("button", { name: "Next photo" }).click();
  await expect(gallery).toContainText("1 / 4");
  await page.keyboard.press("Escape");
  await expect(gallery).toBeHidden();
  await expect(opener).toBeFocused();
});
