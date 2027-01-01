// @vitest-environment node
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { listSocialCardKeys } from "@/lib/social-card";
import { GET, generateStaticParams } from "@/app/og/[...key]/route";

function request(key: string[]) {
  return GET(new Request("https://akomapa.org/og/test"), {
    params: Promise.resolve({ key }),
  });
}

describe("/og/[...key]-v2.jpg", () => {
  it("prerenders exactly the keys the data produces, each with a .jpg suffix", () => {
    const params = generateStaticParams();
    const listed = listSocialCardKeys();
    expect(params).toHaveLength(listed.length);
    for (const { key } of params) {
      expect(key[key.length - 1]).toMatch(/\.jpg$/);
    }
  });

  it("renders a 1200x630 JPEG for a known key", async () => {
    const response = await request(["static", "about-v2.jpg"]);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("image/jpeg");
    expect(response.headers.get("cache-control")).toContain("must-revalidate");

    const buffer = Buffer.from(await response.arrayBuffer());
    expect(await sharp(buffer).metadata()).toMatchObject({ format: "jpeg", width: 1200, height: 630 });
    expect(buffer.byteLength).toBeLessThan(300_000);
  });

  it("renders detail and default cards", async () => {
    for (const key of [
      ["default-v2.jpg"],
      ["blog", `${listSocialCardKeys().find(([k]) => k === "blog")![1]}-v2.jpg`],
      ["news", "nkwapa-emr-launch-v2.jpg"],
      ["research", "stakeholder-support-student-run-free-clinics-ghana-v2.jpg"],
    ]) {
      const response = await request(key);
      expect(response.status, key.join("/")).toBe(200);
      expect(response.headers.get("content-type"), key.join("/")).toBe("image/jpeg");
    }
  });

  it("refuses keys that are not backed by data", async () => {
    for (const key of [
      ["static", "evil-v2.jpg"],
      ["blog", "phishing-v2.jpg"],
      ["static", "about"],
      ["static", "about.jpg"],
      ["about-v2.jpg"],
      ["static", "about", "deeper-v2.jpg"],
    ]) {
      await expect(request(key), key.join("/")).rejects.toThrow();
    }
  });
});
