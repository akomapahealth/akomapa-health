import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

function token(name: string) {
  return read("src/app/globals.css").match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"))?.[1];
}

describe("web manifest", () => {
  it("uses the design token colours", () => {
    const manifest = JSON.parse(read("public/site.webmanifest"));

    expect(token("ivory")).toBeTruthy();
    expect(token("teal-deep")).toBeTruthy();
    expect(manifest.background_color).toBe(token("ivory"));
    expect(manifest.theme_color).toBe(token("teal-deep"));
  });
});
