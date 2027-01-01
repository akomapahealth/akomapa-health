import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { researchPapers } from "@/data/research-papers";
import { resources } from "@/data/resources";

const publicFile = (path: string) => join(process.cwd(), "public", path);

describe("resources library data", () => {
  it("lists every research paper and nothing without a real source", () => {
    expect(resources.map((resource) => resource.id)).toEqual(
      expect.arrayContaining(researchPapers.map((paper) => paper.slug)),
    );
    for (const resource of resources) {
      expect(
        resource.href ?? resource.downloadUrl ?? resource.externalUrl,
        `${resource.id} has nothing to open`,
      ).toBeTruthy();
    }
  });

  it("uses unique ids", () => {
    const ids = resources.map((resource) => resource.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("links downloads to committed files", () => {
    for (const { id, downloadUrl } of resources) {
      if (!downloadUrl) continue;
      expect(downloadUrl.startsWith("/"), `${id} download is not a local file`).toBe(true);
      expect(existsSync(publicFile(downloadUrl)), `${id}: missing public${downloadUrl}`).toBe(true);
    }
  });

  it("links detail pages to existing research routes", () => {
    const researchRoutes = new Set(researchPapers.map((paper) => `/research/${paper.slug}`));
    for (const { id, href } of resources) {
      if (!href) continue;
      expect(researchRoutes.has(href), `${id}: ${href} is not a page`).toBe(true);
    }
  });

  it("links external originals over https and never to placeholders", () => {
    for (const { id, externalUrl } of resources) {
      if (!externalUrl) continue;
      const url = new URL(externalUrl);
      expect(url.protocol, id).toBe("https:");
      expect(url.hostname, id).not.toMatch(/(^|\.)example\.(com|org)$/);
    }
  });

  it("uses committed cover images", () => {
    for (const { id, image } of resources) {
      if (!image?.startsWith("/static/")) continue;
      expect(existsSync(publicFile(image)), `${id}: missing public${image}`).toBe(true);
    }
  });
});
