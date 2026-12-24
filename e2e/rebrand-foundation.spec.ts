import { expect, type Page } from "@playwright/test";
import { test } from "./media/playwright";
import { announcementCampaign } from "../src/data/announcements";
import { BRAND } from "../src/config/brand";

const homepageTitle = "Community Health and Leadership Training in Ghana | Akomapa Health";
const homepageDescription =
  "Akomapa works with communities in Ghana to screen for chronic disease, connect people to follow-up care and train the next generation of health leaders.";

const quickLinks = [
  { label: "Our Philosophy", href: "/philosophy" },
  { label: "NCD Impact", href: "/ncd-impact" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Impact", href: "/impact" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Resources", href: "/resources" },
] as const;

const initiativeLinks = [
  { label: "Community Health Hubs", href: "/community-hubs" },
  { label: "Academy", href: "/academy" },
  { label: "Immersion Program", href: "/global-health-immersion-program" },
  { label: "Research & Innovation", href: "/research" },
  { label: "Get Involved", href: "/get-involved" },
] as const;

const destinationRoutes = [
  { path: "/about", heading: "A student-powered movement for ethical global health." },
  { path: "/philosophy", heading: "Care rooted in ethics, built through partnership and measured by impact that lasts." },
  { path: "/academy", heading: "Akomapa Academy" },
  { path: "/ncd-impact", heading: "The Silent Epidemic" },
  { path: "/partnerships", heading: "Building Together, Not For" },
  { path: "/impact", heading: "Our Impact" },
  { path: "/community-hubs", heading: "Student-Powered Community Health Hubs" },
  { path: "/get-involved", heading: "Find your place in the work." },
] as const;

async function preparePage(page: Page, theme?: "light" | "dark") {
  await page.addInitScript(
    ({ announcementVersion, storedTheme }) => {
      localStorage.setItem(
        "akomapa-announcements-dismissed",
        announcementVersion,
      );

      if (storedTheme) {
        localStorage.setItem("akomapa-theme", storedTheme);
      }
    },
    {
      announcementVersion: announcementCampaign.version,
      storedTheme: theme ?? null,
    },
  );
}

async function hasHorizontalOverflow(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth > 1,
  );
}

test.describe("Akomapa rebrand foundation", () => {
  test.beforeEach(async ({ page }) => {
    await preparePage(page);
  });

  test("publishes the exact homepage metadata", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(page).toHaveTitle(homepageTitle);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      homepageDescription,
    );
  });

  test("composes the homepage in the repositioned narrative order", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(
      page.getByRole("heading", { name: BRAND.heroHeadline, exact: true }),
    ).toBeVisible();

    const narrativeHeadings = [
      BRAND.heroHeadline,
      "How care continues.",
      "Research before implementation.",
      "Five components, one connected system.",
      'Akomapa means "A Good Heart."',
      "Every community deserves high-quality chronic disease care.",
      "Designed with evidence. Driven by collaboration.",
    ];

    const headingOrder = await page.locator("main").evaluate(
      (main, expectedHeadings) => {
        const headings = Array.from(
          main.querySelectorAll("h1, h2, h3, h4"),
        ).map((heading) => heading.textContent?.trim());

        return expectedHeadings.map((heading) => headings.indexOf(heading));
      },
      narrativeHeadings,
    );

    expect(headingOrder.every((index) => index >= 0)).toBe(true);
    expect(headingOrder).toEqual([...headingOrder].sort((a, b) => a - b));

    await expect(
      page.getByRole("heading", {
        name: "Nkwapa connects care, learning, and evidence.",
        exact: true,
      }),
    ).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Gallery" })).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /latest updates/i }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", {
        name: /responding to a global health crisis/i,
      }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", {
        name: /local impact with national potential/i,
      }),
    ).toHaveCount(0);
  });

  test("renders the new footer mission and navigation", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toContainText(BRAND.footerMission);
    await expect(footer).toContainText(BRAND.legalNotice);

    const quickLinksColumn = footer
      .getByRole("heading", { name: "Quick Links" })
      .locator("..");
    for (const link of quickLinks) {
      await expect(
        quickLinksColumn.getByRole("link", { name: link.label, exact: true }),
      ).toHaveAttribute("href", link.href);
    }

    const initiativesColumn = footer
      .getByRole("heading", { name: "Our Initiatives" })
      .locator("..");
    for (const link of initiativeLinks) {
      await expect(
        initiativesColumn.getByRole("link", {
          name: link.label,
          exact: true,
        }),
      ).toHaveAttribute("href", link.href);
    }

    await expect(
      footer.getByRole("heading", { name: "Join the Akomapa newsletter" }),
    ).toBeVisible();
  });

  for (const destination of destinationRoutes) {
    test(`serves the ${destination.path} destination`, async ({ page }) => {
      const response = await page.goto(destination.path, {
        waitUntil: "domcontentloaded",
      });

      expect(response?.status()).toBeLessThan(400);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: destination.heading,
          exact: true,
        }),
      ).toBeVisible();
      await expect(page.locator("[data-rebrand-page]")).toBeVisible();
    });
  }

  test("validates and submits the compact newsletter form", async ({
    page,
  }) => {
    await page.route("**/api/newsletter", async (route) => {
      const body = route.request().postDataJSON() as { email?: string };

      if (body.email === "failure@example.com") {
        await route.fulfill({
          status: 500,
          contentType: "application/json",
          body: JSON.stringify({ error: "Newsletter service unavailable" }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          message: "Successfully subscribed to newsletter",
          subscriber: { email: body.email, status: "active" },
        }),
      });
    });

    await page.goto("/", { waitUntil: "networkidle" });

    const newsletter = page.locator("[data-newsletter]");
    await newsletter.scrollIntoViewIfNeeded();
    const emailInput = newsletter.getByRole("textbox", {
      name: "Email address",
    });
    const subscribeButton = newsletter.getByRole("button", {
      name: "Subscribe",
      exact: true,
    });

    // Ensure the form is hydrated before interacting
    await expect(subscribeButton).toBeEnabled();

    await emailInput.fill("not-an-email");
    await subscribeButton.click();
    await expect(
      newsletter.getByText("Please enter a valid email address."),
    ).toBeVisible();

    await emailInput.fill("leader@example.com");
    await subscribeButton.click();
    await expect(
      newsletter.getByText("Thanks for subscribing!", { exact: false }),
    ).toBeVisible();
    await expect(
      newsletter.getByRole("button", { name: "Subscribed" }),
    ).toBeDisabled();

    // The button morphs back to "Subscribe" after the success hold.
    await expect(subscribeButton).toBeEnabled({ timeout: 5_000 });
    await emailInput.fill("failure@example.com");
    await subscribeButton.click();
    await expect(newsletter.getByRole("alert")).toContainText(
      "Newsletter service unavailable",
    );
  });

  // The directory pairs columns on phones and spreads to four from tablet up.
  const layouts = [
    { name: "mobile", width: 375, height: 812, columns: 2 },
    { name: "tablet", width: 768, height: 1024, columns: 4 },
    { name: "desktop", width: 1440, height: 900, columns: 4 },
  ] as const;

  for (const layout of layouts) {
    test(`${layout.name} footer uses ${layout.columns} column layout`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: layout.width,
        height: layout.height,
      });
      await page.goto("/", { waitUntil: "domcontentloaded" });

      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();
      const columnCount = await footer
        .locator("[data-footer-grid]")
        .evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").length,
        );

      expect(columnCount).toBe(layout.columns);
      expect(await hasHorizontalOverflow(page)).toBe(false);
    });
  }

  for (const theme of ["light", "dark"] as const) {
    test(`footer remains readable in ${theme} mode`, async ({ page }) => {
      await preparePage(page, theme);
      await page.goto("/", { waitUntil: "domcontentloaded" });

      // Disable CSS transitions so colour sampling is deterministic. The global
      // dark-mode theme transition otherwise interpolates background/text
      // colours (serialised as oklab() mid-flight), making getComputedStyle
      // flaky depending on when it runs relative to the transition.
      await page.addStyleTag({
        content:
          "*,*::before,*::after{transition:none !important;animation:none !important;}",
      });

      await expect(page.locator("html")).toHaveClass(new RegExp(theme));

      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();
      await expect(footer).toBeVisible();
      await expect(footer.locator("[data-newsletter]")).toBeVisible();
      await expect(
        footer.getByRole("link", { name: "Our Philosophy" }),
      ).toBeVisible();

      if (theme === "dark") {
        const darkStyles = await footer.evaluate((footerElement) => {
          const mission = footerElement.querySelector("p");
          const legalNotice = Array.from(footerElement.querySelectorAll("p")).find(
            (p) => p.textContent?.includes("501(c)(3)"),
          );
          const quickLink = footerElement.querySelector("a[href='/philosophy']");
          const newsletterHeading = footerElement.querySelector(
            "#footer-newsletter-heading",
          );
          const emailInput = footerElement.querySelector("input[type='email']");
          const submitButton = footerElement.querySelector("button[type='submit']");

          return {
            footerBackground: getComputedStyle(footerElement).backgroundColor,
            missionColor: mission ? getComputedStyle(mission).color : "",
            legalNoticeColor: legalNotice
              ? getComputedStyle(legalNotice).color
              : "",
            quickLinkColor: quickLink ? getComputedStyle(quickLink).color : "",
            newsletterHeadingColor: newsletterHeading
              ? getComputedStyle(newsletterHeading).color
              : "",
            emailInputColor: emailInput ? getComputedStyle(emailInput).color : "",
            emailInputBackground: emailInput
              ? getComputedStyle(emailInput).backgroundColor
              : "",
            submitColor: submitButton ? getComputedStyle(submitButton).color : "",
            submitBackground: submitButton
              ? getComputedStyle(submitButton).backgroundColor
              : "",
          };
        });

        const floralWhitePattern = /rgb\(250, 249, 244\)|oklab\(0\.9[6-9]/;
        const softWhitePattern = /rgb\(230, 231, 231\)|oklab\(0\.92/;

        expect(darkStyles.footerBackground).toBe("rgb(6, 29, 35)");
        expect(darkStyles.missionColor).toMatch(floralWhitePattern);
        expect(darkStyles.legalNoticeColor).toMatch(softWhitePattern);
        expect(darkStyles.quickLinkColor).toMatch(floralWhitePattern);
        expect(darkStyles.newsletterHeadingColor).toMatch(floralWhitePattern);
        // The field is a translucent pill on midnight: ivory text, faint ivory fill.
        expect(darkStyles.emailInputColor).toMatch(floralWhitePattern);
        expect(darkStyles.emailInputBackground).toMatch(/rgba\(250, 249, 244, 0\.06\)|oklab\(0\.9[6-9][^)]*\/ 0\.06\)/);
        expect(darkStyles.submitColor).toBe("rgb(6, 29, 35)");
        expect(darkStyles.submitBackground).toBe("rgb(238, 186, 43)");
      }
      expect(await hasHorizontalOverflow(page)).toBe(false);
    });
  }

  test("footer controls expose visible keyboard focus", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const footerLink = page
      .locator("footer")
      .getByRole("link", { name: "Our Philosophy" });
    await footerLink.scrollIntoViewIfNeeded();
    await footerLink.focus();

    const focusStyle = await footerLink.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        boxShadow: style.boxShadow,
        outlineStyle: style.outlineStyle,
      };
    });

    expect(
      focusStyle.boxShadow !== "none" || focusStyle.outlineStyle !== "none",
    ).toBe(true);
  });
});
