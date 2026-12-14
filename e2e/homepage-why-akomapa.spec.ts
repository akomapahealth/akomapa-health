import { expect, type Locator, type Page } from "@playwright/test";
import { test } from "./media/playwright";
import { announcementCampaign } from "../src/data/announcements";

const heading = "How care continues.";

const introduction =
  "At our Community Learning & Care Hubs, students learn ethical leadership alongside health professionals at every step of care.";

const steps = [
  {
    marker: "01",
    accent: "teal",
    title: "Screen for risk",
    body: "Teams check for hypertension, diabetes, and related risks. A screening result can signal the need for further assessment.",
  },
  {
    marker: "02",
    accent: "gold",
    title: "Connect people to care",
    body: "Teams make referrals and track whether people reach ongoing primary care.",
  },
  {
    marker: "03",
    accent: "teal",
    title: "Follow up",
    body: "Community outreach and home visits help teams stay in touch with patients after screening day.",
  },
] as const;

const closingStatement =
  "Students practise listening, patient advocacy, and culturally respectful care throughout the journey.";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "ipad-pro", width: 1024, height: 1366 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

const themes = ["light", "dark"] as const;

type Rgba = { red: number; green: number; blue: number; alpha: number };

function parseCssColor(color: string): Rgba {
  const channels = color.match(/[\d.]+/g)?.map(Number);

  if (!channels || channels.length < 3) {
    throw new Error(`Unsupported CSS color: ${color}`);
  }

  const usesNormalizedSrgb = color.trimStart().startsWith("color(srgb ");
  const channelScale = usesNormalizedSrgb ? 255 : 1;

  return {
    red: channels[0] * channelScale,
    green: channels[1] * channelScale,
    blue: channels[2] * channelScale,
    alpha: channels[3] ?? 1,
  };
}

function composite(foreground: Rgba, background: Rgba): Rgba {
  const alpha = foreground.alpha + background.alpha * (1 - foreground.alpha);
  const blend = (foregroundChannel: number, backgroundChannel: number) =>
    (foregroundChannel * foreground.alpha +
      backgroundChannel * background.alpha * (1 - foreground.alpha)) /
    alpha;

  return {
    red: blend(foreground.red, background.red),
    green: blend(foreground.green, background.green),
    blue: blend(foreground.blue, background.blue),
    alpha,
  };
}

function relativeLuminance({ red, green, blue }: Rgba) {
  const linearize = (channel: number) => {
    const normalized = channel / 255;
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  };

  return (
    0.2126 * linearize(red) +
    0.7152 * linearize(green) +
    0.0722 * linearize(blue)
  );
}

function contrastRatio(foregroundCss: string, backgroundCss: string) {
  const background = parseCssColor(backgroundCss);
  const foreground = composite(parseCssColor(foregroundCss), background);
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);

  return (
    (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
    (Math.min(foregroundLuminance, backgroundLuminance) + 0.05)
  );
}

async function preparePage(
  page: Page,
  theme: (typeof themes)[number],
  reducedMotion = false,
) {
  await page.emulateMedia({
    colorScheme: theme,
    reducedMotion: reducedMotion ? "reduce" : "no-preference",
  });
  await page.addInitScript(
    ({ announcementVersion, storedTheme }) => {
      localStorage.setItem(
        "akomapa-announcements-dismissed",
        announcementVersion,
      );
      localStorage.setItem("akomapa-theme", storedTheme);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(storedTheme);
    },
    {
      announcementVersion: announcementCampaign.version,
      storedTheme: theme,
    },
  );
}

function getSection(page: Page) {
  return page.getByRole("region", { name: heading, exact: true });
}

async function getSectionColors(section: Locator) {
  return section.evaluate((element) => {
    // Normalize any CSS color (Tailwind v4 emits oklab for alpha utilities)
    // to rgba via a canvas pixel so the contrast math reads real channels.
    const context = document.createElement("canvas").getContext("2d")!;
    const toRgba = (color: string) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
      return `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
    };
    // Steps are an open sequence on the band, not cards.
    const card = element.querySelector<HTMLElement>("ol > li");
    const title = card?.querySelector<HTMLElement>("h3");
    const body = card?.querySelector<HTMLElement>("p");
    const markers = Array.from(
      element.querySelectorAll<HTMLElement>('span[data-accent]'),
    );
    const connector = element.querySelector<HTMLElement>(
      '[data-testid="why-akomapa-connector"]',
    );

    if (!card || !title || !body || markers.length !== 3 || !connector) {
      throw new Error("Why Akomapa contrast targets were not rendered");
    }

    let surface: HTMLElement | null = card;
    while (
      surface &&
      getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)"
    ) {
      surface = surface.parentElement;
    }
    const background = surface
      ? getComputedStyle(surface).backgroundColor
      : "rgb(255, 255, 255)";

    return {
      background,
      markers: markers.map((marker) => {
        const markerStyles = getComputedStyle(marker);
        return {
          background: markerStyles.backgroundColor,
          border: markerStyles.borderTopColor,
          color: markerStyles.color,
          transitionDuration: markerStyles.transitionDuration,
        };
      }),
      title: getComputedStyle(title).color,
      body: getComputedStyle(body).color,
      connector: toRgba(getComputedStyle(connector).backgroundColor),
    };
  });
}

test.describe("homepage Why Akomapa model", () => {
  for (const theme of themes) {
    for (const viewport of viewports) {
      test(`${viewport.name} ${theme}: preserves copy, sequence, layout, and contrast`, async ({
        page,
      }) => {
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });
        // Reduced motion avoids mid-FadeIn opacity compositing flaking contrast.
        await preparePage(page, theme, true);
        await page.goto("/", { waitUntil: "domcontentloaded" });

        const section = getSection(page);
        const list = section.locator("ol");
        const listItems = list.locator(":scope > li");
        const connectors = section.getByTestId("why-akomapa-connector");

        await expect(section).toBeVisible();
        await expect(
          section.getByRole("heading", {
            level: 2,
            name: heading,
            exact: true,
          }),
        ).toBeVisible();
        await expect(section.getByText(introduction, { exact: true })).toBeVisible();
        await expect(
          section.getByText(closingStatement, { exact: true }),
        ).toBeVisible();
        await expect(list).toHaveCount(1);
        await expect(listItems).toHaveCount(steps.length);
        await expect(section.locator("a, button")).toHaveCount(0);

        for (const [index, step] of steps.entries()) {
          const listItem = listItems.nth(index);
          const marker = listItem.locator('span[aria-hidden="true"]').first();

          await expect(marker).toHaveText(step.marker);
          await expect(marker).toHaveAttribute("data-accent", step.accent);
          await expect(
            listItem.getByRole("heading", {
              level: 3,
              name: step.title,
              exact: true,
            }),
          ).toBeVisible();
          await expect(listItem.getByText(step.body, { exact: true })).toBeVisible();
        }

        const geometry = await listItems.evaluateAll((items) =>
          items.map((item) => {
            const rect = item.getBoundingClientRect();
            const content = Array.from(
              item.querySelectorAll<HTMLElement>("h3, p"),
            );

            return {
              top: rect.top,
              right: rect.right,
              bottom: rect.bottom,
              left: rect.left,
              width: rect.width,
              contentClips: content.some(
                (element) => element.scrollWidth - element.clientWidth > 1,
              ),
            };
          }),
        );

        expect(geometry.every((card) => !card.contentClips)).toBe(true);

        expect(Math.abs(geometry[0].left - geometry[1].left)).toBeLessThan(2);
        expect(geometry[1].top).toBeGreaterThan(geometry[0].bottom);
        expect(geometry[2].top).toBeGreaterThan(geometry[1].bottom);
        const film = section.locator(".care-film");
        await expect(film.locator("img")).toHaveCount(3);
        const frame = await film.boundingBox();
        expect(frame).not.toBeNull();
        if (frame && viewport.width >= 1024) {
          expect(frame.x + frame.width).toBeLessThan(geometry[0].left);
        } else if (frame) {
          expect(frame.y + frame.height).toBeLessThan(geometry[0].top);
        }

        await expect(connectors).toHaveCount(2);
        for (let index = 0; index < 2; index += 1) {
          const connector = connectors.nth(index);
          const display = await connector.evaluate(
            (element) => getComputedStyle(element).display,
          );

          expect(display).toBe("block");
        }

        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth > 1,
          ),
        ).toBe(false);

        const colors = await getSectionColors(section);
        // The 20px semibold card title qualifies as WCAG large text.
        expect(contrastRatio(colors.title, colors.background)).toBeGreaterThanOrEqual(
          3,
        );
        expect(contrastRatio(colors.body, colors.background)).toBeGreaterThanOrEqual(
          4.5,
        );
        for (const marker of colors.markers) {
          expect(marker.transitionDuration).toBe("0s");
          expect(
            contrastRatio(marker.color, marker.background),
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            contrastRatio(marker.border, colors.background),
          ).toBeGreaterThanOrEqual(3);
        }
        expect(
          contrastRatio(colors.connector, colors.background),
        ).toBeGreaterThanOrEqual(3);
      });
    }
  }

  test("reduced motion keeps the sequence visible without transform movement", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await preparePage(page, "light", true);
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const section = getSection(page);
    const listItems = section.locator("ol > li");

    await section.scrollIntoViewIfNeeded();
    await expect(listItems).toHaveCount(steps.length);

    for (let index = 0; index < steps.length; index += 1) {
      await expect
        .poll(() =>
          listItems.nth(index).evaluate((element) => {
            const styles = getComputedStyle(element);
            return { opacity: styles.opacity, transform: styles.transform };
          }),
        )
        .toEqual({ opacity: "1", transform: "none" });
    }
  });
});

test("care photography follows the reader in both directions and respects reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await preparePage(page, "light");
  await page.goto("/");
  const frames = page.locator(".care-film img");
  const referral = frames.nth(1);
  const supportsTimeline = await page.evaluate(() =>
    CSS.supports("(timeline-scope: --referral) and (animation-timeline: view())"),
  );

  if (supportsTimeline) {
    const step = page.locator("#linkage");
    for (const y of [750, 300, 750]) {
      await step.evaluate((el, target) => {
        window.scrollBy({
          top: el.getBoundingClientRect().top - target,
          behavior: "instant",
        });
      }, y);
      await expect.poll(() =>
        referral.evaluate((el) => parseFloat(getComputedStyle(el).clipPath.slice(6))),
      ).toBe(y === 300 ? 0 : 100);
    }
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(frames.first()).toBeVisible();
  await expect(referral).toBeHidden();
  await expect(frames.last()).toBeHidden();
  await expect(page.locator("#follow-up")).toBeVisible();
});
