import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import SentryExamplePage, { metadata } from "../page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));
vi.mock("@/lib/sentry", () => ({ loadSentry: vi.fn().mockResolvedValue(null) }));

describe("Sentry example page", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders the diagnostics page in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    render(<SentryExamplePage />);
    expect(
      await screen.findByRole("heading", { name: "sentry-example-page" }),
    ).toBeInTheDocument();
  });

  it("stays out of search and is titled honestly", () => {
    expect(metadata.robots).toMatchObject({ index: false });
    expect(metadata.openGraph?.title).toBe("Sentry Diagnostics | Akomapa Health");
    expect(metadata.alternates?.canonical).toBeNull();
  });

  it("is not found in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(() => SentryExamplePage()).toThrow("NEXT_NOT_FOUND");
  });
});
