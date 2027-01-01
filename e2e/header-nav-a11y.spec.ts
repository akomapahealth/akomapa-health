import { expect, type Locator, type Page } from "@playwright/test";
import { test } from "./media/playwright";
import { announcementCampaign } from "../src/data/announcements";

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };

async function dismissAnnouncementIfPresent(page: import("@playwright/test").Page) {
  await page.addInitScript(
    ({ storageKey, version }) => {
      localStorage.setItem(storageKey, version);
    },
    {
      storageKey: "akomapa-announcements-dismissed",
      version: announcementCampaign.version,
    }
  );
}

/**
 * Opens a Radix dropdown with Enter and waits for focus to land on its first
 * item. Radix moves focus to the first item only when a document keydown
 * listener, attached in a passive effect after hydration, saw the key. Under
 * CI load the trigger's own key handler can be live before that effect runs,
 * so the menu opens with focus on the menu itself. Retry until it is live.
 *
 * An open modal menu marks the rest of the page aria-hidden, so detect it by
 * its own role (the trigger cannot be found by role meanwhile).
 */
async function openMenuWithKeyboard(
  page: Page,
  trigger: Locator,
  firstItem: Locator,
) {
  const openMenu = page.getByRole("menu");

  await expect(async () => {
    if ((await openMenu.count()) > 0) {
      await page.keyboard.press("Escape");
      await expect(openMenu).toHaveCount(0);
    }
    await trigger.focus();
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(firstItem).toBeFocused({ timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
}

test.describe("skip to main content", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize(DESKTOP_VIEWPORT);
    await dismissAnnouncementIfPresent(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("Tab focuses skip link and Enter moves focus to main content", async ({
    page,
  }) => {
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    const main = page.locator("main#main-content");

    await expect(main).toBeAttached();

    // First Tab from the document should land on the skip link.
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();

    await page.keyboard.press("Enter");
    await expect(main).toBeFocused();
  });
});

test.describe("desktop header dropdown keyboard accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize(DESKTOP_VIEWPORT);
    await dismissAnnouncementIfPresent(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("About dropdown opens with Enter and navigates to child link", async ({
    page,
  }) => {
    const aboutTrigger = page.getByRole("button", { name: "About" });
    const ourStoryLink = page.getByRole("menuitem", { name: "Our Story" });
    const ourTeamLink = page.getByRole("menuitem", { name: "Our Team" });
    await openMenuWithKeyboard(page, aboutTrigger, ourStoryLink);
    await expect(ourTeamLink).toBeVisible();
    await page.keyboard.press("ArrowDown");
    await expect(ourTeamLink).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/about\/team$/);
  });

  test("Our Team is the only current About leaf on /about/team", async ({
    page,
  }) => {
    await page.goto("/about/team");
    await page.waitForLoadState("networkidle");

    const aboutTrigger = page.getByRole("button", { name: "About" });
    await aboutTrigger.click();

    const ourStoryLink = page.getByRole("menuitem", { name: "Our Story" });
    const ourTeamLink = page.getByRole("menuitem", { name: "Our Team" });

    await expect(ourTeamLink).toHaveAttribute("aria-current", "page");
    await expect(ourStoryLink).not.toHaveAttribute("aria-current", "page");
  });

  test("About dropdown closes with Escape and returns focus to trigger", async ({
    page,
  }) => {
    const aboutTrigger = page.getByRole("button", { name: "About" });
    await openMenuWithKeyboard(
      page,
      aboutTrigger,
      page.getByRole("menuitem", { name: "Our Story" }),
    );

    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("menuitem", { name: "Our Story" })
    ).toBeHidden();
    await expect(aboutTrigger).toBeFocused();
  });

  test("Our Work dropdown opens with keyboard and reaches Impact", async ({
    page,
  }) => {
    const workTrigger = page.getByRole("button", {
      name: "Our Work",
    });
    const researchLink = page.getByRole("menuitem", {
      name: "Research & Innovation",
    });
    const impactLink = page.getByRole("menuitem", {
      name: "Impact",
      exact: true,
    });
    await openMenuWithKeyboard(page, workTrigger, researchLink);
    await expect(
      page.getByRole("menuitem", { name: "Community Health Hubs" }),
    ).toHaveCount(0);
    await page.keyboard.press("ArrowDown");
    await expect(
      page.getByRole("menuitem", { name: "Resources", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(impactLink).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/impact$/);
  });

  test("Our Work dropdown lists News and marks it current on /news", async ({
    page,
  }) => {
    const workTrigger = page.getByRole("button", { name: "Our Work" });
    await workTrigger.click();

    const newsLink = page.getByRole("menuitem", { name: "News", exact: true });
    await expect(newsLink).toBeVisible();
    await expect(newsLink).toHaveAttribute("href", "/news");
    await newsLink.click();
    await expect(page).toHaveURL(/\/news$/);

    await page.getByRole("button", { name: "Our Work" }).click();
    await expect(
      page.getByRole("menuitem", { name: "News", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("Community Health Hubs is top-level and reaches individual hubs", async ({
    page,
  }) => {
    const hubsTrigger = page.getByRole("button", {
      name: "Community Health Hubs",
      exact: true,
    });
    const allHubsLink = page.getByRole("menuitem", {
      name: "All Community Health Hubs",
    });
    const uccLink = page.getByRole("menuitem", { name: "Akomapa UCC Hub" });
    await openMenuWithKeyboard(page, hubsTrigger, allHubsLink);
    await page.keyboard.press("ArrowDown");
    await expect(uccLink).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/community-hubs\/ucc$/);
    await hubsTrigger.click();
    await expect(uccLink).toBeVisible();
    await expect(uccLink).toHaveAttribute("aria-current", "page");
    await expect(allHubsLink).not.toHaveAttribute("aria-current", "page");
  });

  test("Learning Experiences under Our Work reaches the Immersion program", async ({
    page,
  }) => {
    const workTrigger = page.getByRole("button", { name: "Our Work" });
    const learningSubmenu = page.getByRole("menuitem", {
      name: "Learning Experiences",
      exact: true,
    });
    await openMenuWithKeyboard(
      page,
      workTrigger,
      page.getByRole("menuitem", { name: "Research & Innovation" }),
    );
    await page.keyboard.press("ArrowDown");
    await expect(
      page.getByRole("menuitem", { name: "Resources", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(
      page.getByRole("menuitem", { name: "Impact", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(learningSubmenu).toBeFocused();
    await page.keyboard.press("ArrowRight");

    const academyLink = page.getByRole("menuitem", {
      name: "Akomapa Academy",
    });
    const immersionLink = page.getByRole("menuitem", {
      name: "Global Health Immersion Program",
    });

    await expect(academyLink).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(immersionLink).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/global-health-immersion-program$/);
    await workTrigger.click();
    await learningSubmenu.hover();
    await expect(immersionLink).toBeVisible();
    await expect(immersionLink).toHaveAttribute("aria-current", "page");
  });

  test("Join Us reaches Partnerships and exposes its active child", async ({
    page,
  }) => {
    const joinTrigger = page.getByRole("button", { name: "Join Us" });
    const involvementLink = page.getByRole("menuitem", {
      name: "Get Involved",
    });
    const partnershipsLink = page.getByRole("menuitem", {
      name: "Partnerships",
    });
    const contactLink = page.getByRole("menuitem", {
      name: "Contact Us",
    });

    await openMenuWithKeyboard(page, joinTrigger, involvementLink);
    await page.keyboard.press("ArrowDown");
    await expect(partnershipsLink).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(contactLink).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(partnershipsLink).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/partnerships$/);
    await joinTrigger.click();
    await expect(partnershipsLink).toHaveAttribute("aria-current", "page");
  });

  test("only one dropdown stays open while moving across the tabs", async ({
    page,
  }) => {
    // Real pointer clicks: the floating masthead keeps its triggers clickable
    // while a modal menu is open, which used to stack every menu (#348).
    const header = page.locator("header").first();
    // Not getByRole: an open modal menu marks earlier menus aria-hidden, so
    // stacked menus would be invisible to role queries.
    const openMenus = page.locator('[role="menu"]');

    for (const name of ["About", "Community Health Hubs", "Our Work", "Join Us"]) {
      const box = await header.locator("nav button", { hasText: name }).boundingBox();
      expect(box).not.toBeNull();
      await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
      await expect(openMenus).toHaveCount(1);
    }

    await expect(
      page.getByRole("menuitem", { name: "Partnerships" }),
    ).toBeVisible();
  });

  test("an open dropdown closes when the route changes", async ({ page }) => {
    // A client-side navigation, so Back is a router change, not a page load.
    // (Not Donate: with donations enabled it rewrites its own query string.)
    const openMenus = page.locator('[role="menu"]');
    await page.locator("header nav button", { hasText: "About" }).click();
    await page.getByRole("menuitem", { name: "Our Team" }).click();
    await expect(page).toHaveURL(/\/about\/team$/);
    await expect(openMenus).toHaveCount(0);

    const ourWorkTrigger = page.locator("header nav button", { hasText: "Our Work" });
    await ourWorkTrigger.click();
    await expect(openMenus).toHaveCount(1);

    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(openMenus).toHaveCount(0);
    await expect(ourWorkTrigger).toHaveAttribute("data-state", "closed");
  });

  test("desktop navigation is spacious and overflow-free at its breakpoint", async ({
    page,
  }) => {
    for (const width of [1280, 1440, 1536]) {
      await page.setViewportSize({ width, height: 900 });
      await page.reload();

      const header = page.locator("header").first();
      const logo = header.locator("a").first();
      const nav = header.getByRole("navigation", { name: "Main" });
      const donate = header.getByRole("link", { name: "Donate" });
      const menuButton = header.getByRole("button", {
        name: "Open main menu",
      });

      await expect(nav).toBeVisible();
      await expect(menuButton).toBeHidden();

      const logoBox = await logo.boundingBox();
      const navBox = await nav.boundingBox();
      const donateBox = await donate.boundingBox();
      expect(logoBox).not.toBeNull();
      expect(navBox).not.toBeNull();
      expect(donateBox).not.toBeNull();
      expect(navBox!.x - (logoBox!.x + logoBox!.width)).toBeGreaterThanOrEqual(
        24,
      );
      const availableCenter =
        (logoBox!.x + logoBox!.width + donateBox!.x) / 2;
      const navigationCenter = navBox!.x + navBox!.width / 2;
      expect(Math.abs(navigationCenter - availableCenter)).toBeLessThanOrEqual(
        4,
      );

      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: window.innerWidth,
      }));
      expect(dimensions.documentWidth).toBeLessThanOrEqual(
        dimensions.viewportWidth + 1,
      );
    }
  });
});

test.describe("mobile grouped navigation", () => {
  test("shows every group and closes after child navigation", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await dismissAnnouncementIfPresent(page);
    await page.goto("/");

    await page.getByRole("button", { name: "Open main menu" }).click();
    const drawer = page.getByRole("dialog");

    await expect(
      drawer.getByRole("link", { name: "Community Health Hubs", exact: true }),
    ).toBeVisible();
    await expect(
      drawer.getByText("Our Work", { exact: true }),
    ).toBeVisible();
    await expect(
      drawer.getByText("Learning Experiences", { exact: true }),
    ).toBeVisible();
    await expect(
      drawer.getByText("Join Us", { exact: true }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "All Community Health Hubs" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Akomapa UCC Hub" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Akomapa UG Hub" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Akomapa NHP Yale Hub" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Research & Innovation" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Resources", exact: true }),
    ).toHaveAttribute("href", "/resources");
    await expect(
      drawer.getByRole("link", { name: "Impact", exact: true }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "News", exact: true }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Get Involved" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Partnerships" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Contact Us" }),
    ).toBeVisible();
    await expect(
      drawer.getByRole("link", { name: "Akomapa Academy" }),
    ).toBeVisible();

    const immersionLink = drawer.getByRole("link", {
      name: "Global Health Immersion Program",
    });
    await expect(immersionLink).toBeVisible();
    expect((await immersionLink.boundingBox())?.height).toBeGreaterThanOrEqual(
      44,
    );
    await immersionLink.click();

    await expect(page).toHaveURL(/\/global-health-immersion-program$/);
    await expect(drawer).toBeHidden();
  });

  test("individual hub links remain touch-friendly and close the drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await dismissAnnouncementIfPresent(page);
    await page.goto("/");

    await page.getByRole("button", { name: "Open main menu" }).click();
    const drawer = page.getByRole("dialog");
    const uccLink = drawer.getByRole("link", { name: "Akomapa UCC Hub" });

    await expect(uccLink).toBeVisible();
    expect((await uccLink.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await uccLink.click();

    await expect(page).toHaveURL(/\/community-hubs\/ucc$/);
    await expect(drawer).toBeHidden();
  });
});
