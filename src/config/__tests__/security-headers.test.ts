import { describe, expect, it } from "vitest";

import {
  buildContentSecurityPolicy,
  composeSecurityHeaders,
  CSP_HEADER_NAME,
  GLOBAL_SECURITY_HEADERS,
  GLOBAL_SECURITY_ROUTE,
  GIVEBUTTER_CONNECT_ORIGINS,
  GOOGLE_ANALYTICS_ORIGINS,
  GOOGLE_TAG_ORIGIN,
} from "@/config/security-headers";
import { FILLOUT_EMBED_ORIGIN } from "@/lib/intake/immersion-registry";

function value(headers: ReturnType<typeof composeSecurityHeaders>, key: string) {
  return headers.find((header) => header.key === key)?.value;
}

describe("shared security headers", () => {
  it("enforces anti-framing, MIME, referrer, capability, and transport policy", () => {
    expect(GLOBAL_SECURITY_ROUTE).toBe("/:path*");
    expect(value(GLOBAL_SECURITY_HEADERS, "X-Frame-Options")).toBe("DENY");
    expect(value(GLOBAL_SECURITY_HEADERS, "X-Content-Type-Options")).toBe(
      "nosniff",
    );
    expect(value(GLOBAL_SECURITY_HEADERS, "Referrer-Policy")).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(value(GLOBAL_SECURITY_HEADERS, "Permissions-Policy")).toContain(
      "camera=()",
    );
    expect(value(GLOBAL_SECURITY_HEADERS, "Strict-Transport-Security")).toBe(
      "max-age=31536000; includeSubDomains",
    );
  });

  it("enforces stable CSP directives and leaves the nonce policy to the proxy", () => {
    const enforced = value(GLOBAL_SECURITY_HEADERS, "Content-Security-Policy");

    expect(enforced).toContain("object-src 'none'");
    expect(enforced).toContain("base-uri 'self'");
    expect(enforced).toContain("frame-ancestors 'none'");
    expect(enforced).not.toContain("default-src");
    expect(
      value(GLOBAL_SECURITY_HEADERS, "Content-Security-Policy-Report-Only"),
    ).toBeUndefined();
    expect(CSP_HEADER_NAME).toBe("Content-Security-Policy");
  });

  describe("nonce policy", () => {
    const reportUri = "https://o1.ingest.sentry.io/api/2/security/?sentry_key=k";
    const policy = buildContentSecurityPolicy({ nonce: "abc123", reportUri });
    const directive = (name: string, source = policy) =>
      source
        .replace(/;$/, "")
        .split("; ")
        .find((entry) => entry.startsWith(`${name} `));

    it("allows scripts by nonce, never by 'unsafe-inline'", () => {
      expect(directive("script-src")).toBe(
        `script-src 'self' 'nonce-abc123' 'strict-dynamic' ${GOOGLE_TAG_ORIGIN}`,
      );
      expect(directive("script-src")).not.toContain("'unsafe-inline'");
      expect(directive("script-src")).not.toContain("*");
    });

    it("adds 'unsafe-eval' only in development", () => {
      const dev = buildContentSecurityPolicy({ nonce: "n", isDev: true, reportUri });
      expect(directive("script-src", dev)).toContain("'unsafe-eval'");
      expect(policy).not.toContain("'unsafe-eval'");
    });

    it("keeps the approved origins and reports violations to Sentry", () => {
      expect(directive("default-src")).toBe("default-src 'self'");
      expect(directive("frame-src")).toContain(`'self' ${FILLOUT_EMBED_ORIGIN}`);
      expect(directive("frame-src")).toContain("https://givebutter.com");
      expect(directive("img-src")).toContain(GOOGLE_ANALYTICS_ORIGINS);
      expect(directive("media-src")).toBe("media-src 'self' https://*.imagekit.io");
      expect(directive("connect-src")).toContain(GOOGLE_TAG_ORIGIN);
      expect(directive("connect-src")).toContain(GOOGLE_ANALYTICS_ORIGINS);
      expect(directive("connect-src")).toContain(GIVEBUTTER_CONNECT_ORIGINS);
      expect(directive("report-uri")).toBe(`report-uri ${reportUri}`);
      expect(directive("report-to")).toBe("report-to csp-endpoint");
    });

    it("omits reporting when no endpoint is given", () => {
      const quiet = buildContentSecurityPolicy({ nonce: "n" });
      expect(quiet).not.toContain("report-uri");
      expect(quiet).not.toContain("report-to");
      expect(quiet.endsWith("worker-src 'self' blob:;")).toBe(true);
    });
  });

  it("adds the exact Fillout origin only to the immersion enforcement policy", () => {
    const immersion = composeSecurityHeaders({ allowFilloutFrame: true });
    const enforced = value(immersion, "Content-Security-Policy");
    expect(enforced).toContain(`frame-src 'self' ${FILLOUT_EMBED_ORIGIN}`);
    expect(enforced).not.toContain("*");
  });
});
