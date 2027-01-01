import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  createInMemoryRateLimiter,
  createRateLimiter,
  getRequestClientAddress,
  readSecureJson,
} from "@/lib/http/public-api-security";

const { limit } = vi.hoisted(() => ({ limit: vi.fn() }));
vi.mock("@upstash/ratelimit", () => {
  class Ratelimit {
    static fixedWindow = vi.fn(() => "fixed-window");
    limit = limit;
  }
  return { Ratelimit };
});
vi.mock("@upstash/redis", () => ({ Redis: class {} }));

function request(body: string, headers: Record<string, string> = {}) {
  return new NextRequest("https://akomapa.org/api/example", {
    method: "POST",
    body,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      Origin: "https://akomapa.org",
      ...headers,
    },
  });
}

describe("public API request security", () => {
  it("accepts bounded same-origin JSON", async () => {
    const result = await readSecureJson(request('{"ok":true}'), 64);
    expect(result).toEqual({ ok: true, body: { ok: true } });
  });

  it.each([
    ["cross-origin", { Origin: "https://attacker.example" }, 403],
    ["missing origin", { Origin: "" }, 403],
    ["unsupported media type", { "Content-Type": "text/plain" }, 415],
    ["lookalike media type", { "Content-Type": "application/json-patch+json" }, 415],
  ])("rejects %s requests", async (_label, headers, status) => {
    const result = await readSecureJson(request("{}", headers), 64);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.response.status).toBe(status);
      expect(result.response.headers.get("cache-control")).toBe("no-store");
    }
  });

  it("measures UTF-8 bytes instead of JavaScript characters", async () => {
    const result = await readSecureJson(request(JSON.stringify({ value: "💚💚" })), 16);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.response.status).toBe(413);
  });

  it("bounds rate-limit state and resets after the window", () => {
    const limiter = createInMemoryRateLimiter({
      maxEntries: 2,
      maxRequests: 2,
      windowMs: 1_000,
    });
    expect(limiter.isLimited("a", 0)).toBe(false);
    expect(limiter.isLimited("a", 1)).toBe(false);
    expect(limiter.isLimited("a", 2)).toBe(true);
    expect(limiter.isLimited("a", 1_001)).toBe(false);
  });
});

describe("client address", () => {
  afterEach(() => vi.unstubAllEnvs());

  const spoofed = {
    "x-real-ip": "203.0.113.9",
    "x-forwarded-for": "203.0.113.10, 10.0.0.1",
    "x-vercel-forwarded-for": "198.51.100.7, 10.0.0.1",
  };

  it("trusts only the platform header on Vercel", () => {
    vi.stubEnv("VERCEL", "1");
    expect(getRequestClientAddress(request("{}", spoofed))).toBe("198.51.100.7");
    expect(
      getRequestClientAddress(request("{}", { "x-real-ip": "203.0.113.9" })),
    ).toBe("unknown");
  });

  it("falls back to proxy headers off Vercel", () => {
    vi.stubEnv("VERCEL", "");
    expect(getRequestClientAddress(request("{}", spoofed))).toBe("203.0.113.9");
  });
});

describe("shared rate limiter", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    limit.mockReset();
  });

  const options = { prefix: "test", maxEntries: 10, maxRequests: 1, windowMs: 1_000 };

  it("uses in-memory counts when Redis is not configured", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    const limiter = createRateLimiter(options);
    expect(await limiter.isLimited("a")).toBe(false);
    expect(await limiter.isLimited("a")).toBe(true);
    expect(limit).not.toHaveBeenCalled();
  });

  it("uses the shared store when Redis is configured", async () => {
    vi.stubEnv("KV_REST_API_URL", "https://redis.example");
    vi.stubEnv("KV_REST_API_TOKEN", "token");
    limit.mockResolvedValueOnce({ success: true }).mockResolvedValueOnce({ success: false });
    const limiter = createRateLimiter(options);
    expect(await limiter.isLimited("a")).toBe(false);
    expect(await limiter.isLimited("a")).toBe(true);
    expect(limit).toHaveBeenCalledWith("a");
  });

  it("falls back to in-memory counts when Redis fails", async () => {
    vi.stubEnv("KV_REST_API_URL", "https://redis.example");
    vi.stubEnv("KV_REST_API_TOKEN", "token");
    limit.mockRejectedValue(new Error("network"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const limiter = createRateLimiter(options);
    expect(await limiter.isLimited("a")).toBe(false);
    expect(await limiter.isLimited("a")).toBe(true);
  });
});
