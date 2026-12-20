import { describe, expect, it } from "vitest";
import createNextConfig from "../../../next.config";
import { news } from "@/data/news";

async function getRedirects() {
  const config = await createNextConfig();
  return (await config.redirects?.()) ?? [];
}

describe("legacy numeric news links", () => {
  it("permanently redirect each numeric id to its story slug", async () => {
    const redirects = await getRedirects();

    for (const story of news) {
      expect(redirects).toContainEqual({
        source: `/news/${story.id}`,
        destination: `/news/${story.slug}`,
        statusCode: 301,
      });
    }
  });

  it("does not redirect ids that were never published", async () => {
    const sources = (await getRedirects()).map((redirect) => redirect.source);
    const unknownId = String(news.length + 1);

    expect(sources).not.toContain(`/news/${unknownId}`);
  });
});
