import { expect, type APIRequestContext } from "@playwright/test";
import { test } from "./media/playwright";
import { mainNavigation, type NavigationNode } from "../src/config/navigation";
import { canonicalSeoRoutes } from "../src/lib/seo-routes";

/** Sitemap pages that are deliberately not linked from the public site. */
const intentionallyUnlinked = new Set<string>([
  // Linked from the Immersion payment section, which only shows when payments are on.
  "/global-health-immersion-program/payment-terms",
]);

/** Menus render on open, so their links are read from the shared config. */
function navigationPaths(items: readonly NavigationNode[]): string[] {
  return items.flatMap((item) => [
    ...(item.href ? [item.href] : []),
    ...("children" in item ? navigationPaths(item.children) : []),
  ]);
}

function internalPaths(html: string, from: string): string[] {
  return Array.from(html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g), ([, href]) => href)
    .filter((href) => href.startsWith("/") && !href.startsWith("//"))
    .map((href) => new URL(href, "http://site").pathname)
    .filter((path) => path !== from);
}

async function crawl(request: APIRequestContext) {
  const linked = new Set(navigationPaths(mainNavigation));
  const queue = ["/", ...linked];
  const visited = new Set<string>();
  const broken: string[] = [];
  const placeholders: string[] = [];

  while (queue.length > 0) {
    const path = queue.shift()!;
    if (visited.has(path)) continue;
    visited.add(path);

    const response = await request.get(path);
    if (!response.ok()) {
      broken.push(`${path} (${response.status()})`);
      continue;
    }
    if (!response.headers()["content-type"]?.includes("text/html")) continue;

    const html = await response.text();
    if (/<a\b[^>]*?\shref="#"/.test(html)) placeholders.push(path);
    for (const target of internalPaths(html, path)) {
      linked.add(target);
      queue.push(target);
    }
  }

  return { linked, broken, placeholders };
}

test("every sitemap page can be reached by links, and no internal link is dead", async ({
  request,
}) => {
  test.setTimeout(120_000);
  const { linked, broken, placeholders } = await crawl(request);

  const orphans = canonicalSeoRoutes
    .map(({ path }) => path)
    .filter((path) => path !== "/" && !linked.has(path) && !intentionallyUnlinked.has(path));

  expect(orphans, "sitemap pages with no inbound link").toEqual([]);
  expect(broken, "internal links that do not load").toEqual([]);
  expect(placeholders, 'pages with an href="#" link').toEqual([]);
  expect([...linked].filter((path) => path.startsWith("/programs"))).toEqual([]);
});

test("retired Programs links redirect to the closest current page", async ({ request }) => {
  for (const [source, destination, status] of [
    ["/programs", "/get-involved", 307],
    ["/programs/akomapa-ghltp", "/academy", 301],
    ["/programs/akomapa-network", "/partnerships", 307],
    ["/programs/akomapa-young-advocates", "/get-involved", 307],
    ["/programs/akomapa-foods", "/get-involved", 307],
  ] as const) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(status);
    expect(response.headers().location, source).toBe(destination);
  }
});
