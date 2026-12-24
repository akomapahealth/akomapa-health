import { afterEach, describe, expect, it, vi } from "vitest";

import { GET } from "../route";

describe("Chrome DevTools route", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("answers in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({});
  });

  it("returns 404 in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const response = await GET();
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
});
