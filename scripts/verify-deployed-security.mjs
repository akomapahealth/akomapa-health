import { pathToFileURL } from "node:url";
import { FILLOUT_EMBED_ORIGIN } from "../src/config/external-service-origins.mjs";

const REQUEST_TIMEOUT_MS = 15_000;
const REPRESENTATIVE_ROUTES = [
  "/",
  "/about",
  "/programs",
  "/global-health-immersion-program",
];
const FORBIDDEN_BUNDLE_MARKERS = [
  "FILLOUT_API_KEY",
  "FILLOUT_FORM_CONFIG",
  "RESEND_API_KEY",
  "INTAKE_ADMIN_TOKEN",
  "INTAKE_NOTIFICATION_RECIPIENT",
  "ci-intake-secret-must-not-leak",
  "ci-notification-secret-must-not-leak",
];
const EXPECTED_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
};

export function parseVercelDeploymentUrl(rawUrl) {
  if (typeof rawUrl !== "string" || rawUrl.trim().length === 0) {
    throw new Error("A Vercel deployment URL is required.");
  }

  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new Error("Deployment URL is not a valid absolute URL.");
  }

  const hostname = url.hostname.toLowerCase();
  if (url.protocol !== "https:") {
    throw new Error("Deployment URL must use HTTPS.");
  }
  if (!hostname.endsWith(".vercel.app") || hostname === "vercel.app") {
    throw new Error("Deployment URL must be an exact subdomain of vercel.app.");
  }
  if (url.username || url.password || url.port) {
    throw new Error("Deployment URL must not contain credentials or a port.");
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Deployment URL must point to the deployment root without query or fragment data.");
  }

  url.hostname = hostname;
  return url;
}

function cspDirectiveValues(policy, directive) {
  const normalizedDirective = directive.toLowerCase();
  for (const rawDirective of policy.split(";")) {
    const [name = "", ...values] = rawDirective.trim().split(/\s+/);
    if (name.toLowerCase() === normalizedDirective) return values;
  }
  return [];
}

export function hasCspDirectiveValue(policy, directive, expectedValue) {
  return cspDirectiveValues(policy, directive).includes(expectedValue);
}

export function isVercelAuthenticationRedirect(rawLocation, requestUrl) {
  if (!rawLocation) return false;

  let redirectUrl;
  try {
    redirectUrl = new URL(rawLocation, requestUrl);
  } catch {
    return false;
  }

  return (
    redirectUrl.protocol === "https:" &&
    redirectUrl.hostname === "vercel.com" &&
    redirectUrl.port === "" &&
    redirectUrl.pathname === "/sso-api"
  );
}

async function request(url, init = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      redirect: "manual",
      ...init,
      signal: controller.signal,
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (isVercelAuthenticationRedirect(location, url)) {
        throw new Error(
          "Deployment is protected by Vercel Authentication. Preview Security Smoke requires an anonymously reachable preview because it intentionally uses no deployment credentials.",
        );
      }
      throw new Error(`Request returned an unexpected redirect (${response.status}).`);
    }
    const finalUrl = new URL(response.url);
    if (!finalUrl.hostname.endsWith(".vercel.app")) {
      throw new Error(`Request escaped the approved Vercel boundary: ${response.url}`);
    }
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

function assertStatus(response, expected, label) {
  if (response.status !== expected) {
    throw new Error(`${label} returned ${response.status}; expected ${expected}.`);
  }
}

function assertSafeErrorBody(body, label) {
  const forbidden = [
    "apiKey",
    "authorization",
    "provider-secret",
    "stack",
    "subscriber",
  ];
  for (const marker of forbidden) {
    if (body.toLowerCase().includes(marker.toLowerCase())) {
      throw new Error(`${label} exposed forbidden error detail: ${marker}.`);
    }
  }
}

function extractFirstPartyScripts(html, baseUrl) {
  const scripts = new Set();
  for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
    const url = new URL(match[1], baseUrl);
    if (url.origin === baseUrl.origin) scripts.add(url.href);
  }
  return [...scripts];
}

// Takes the enforced Content-Security-Policy header, which may hold the static
// baseline and the proxy's nonce policy joined by ", " (commas cannot occur
// inside a policy). Returns the nonce to check against the same response's HTML.
export function assertApprovedCspHeaders(enforcedCsp) {
  const policies = enforcedCsp.split(/,\s*/);
  const nonceCsp = policies.find((policy) => cspDirectiveValues(policy, "script-src").length) ?? "";
  for (const [directive, expectedValue] of [
    ["object-src", "'none'"],
    ["base-uri", "'self'"],
    ["frame-ancestors", "'none'"],
  ]) {
    if (!policies.some((policy) => hasCspDirectiveValue(policy, directive, expectedValue))) {
      throw new Error(`Enforced CSP is missing ${directive} ${expectedValue}.`);
    }
  }
  if (
    !hasCspDirectiveValue(nonceCsp, "default-src", "'self'") ||
    !hasCspDirectiveValue(nonceCsp, "frame-src", FILLOUT_EMBED_ORIGIN)
  ) {
    throw new Error(
      "Nonce CSP is missing the approved broad policy or Fillout frame origin.",
    );
  }

  const scriptSources = cspDirectiveValues(nonceCsp, "script-src");
  const nonce = scriptSources
    .find((source) => /^'nonce-[A-Za-z0-9+/=_-]+'$/.test(source))
    ?.slice("'nonce-".length, -1);
  if (!nonce || !scriptSources.includes("'strict-dynamic'")) {
    throw new Error("Nonce CSP script-src is missing a nonce or 'strict-dynamic'.");
  }
  if (scriptSources.includes("'unsafe-inline'") || scriptSources.includes("'unsafe-eval'")) {
    throw new Error("Nonce CSP script-src still allows unsafe script sources.");
  }

  const [reportUri] = cspDirectiveValues(nonceCsp, "report-uri");
  let reportHost = "";
  try {
    reportHost = new URL(reportUri).hostname;
  } catch {
    // Reported below.
  }
  if (!/^[a-z0-9-]+\.ingest\.(?:[a-z]+\.)?sentry\.io$/.test(reportHost)) {
    throw new Error("Nonce CSP does not report violations to Sentry.");
  }

  return nonce;
}

export function assertDocumentUsesNonce(html, nonce) {
  if (!html.includes(`nonce="${nonce}"`)) {
    throw new Error("Document scripts do not carry the CSP nonce from the same response.");
  }
}

export function assertSourceMapNotPublic(response, mapUrl) {
  if (![403, 404, 410].includes(response.status)) {
    throw new Error(
      `Unexpected public source map response (${response.status}) for ${mapUrl}.`,
    );
  }
}

export function assertRateLimitStatusSequence(statuses) {
  if (!Array.isArray(statuses) || statuses.length === 0) {
    throw new Error("Newsletter rate-limit verification produced no responses.");
  }
  const rateLimitIndex = statuses.indexOf(429);
  if (rateLimitIndex === -1 || rateLimitIndex !== statuses.length - 1) {
    throw new Error(
      `Newsletter rate-limit verification expected a terminal 429; received ${statuses.join(", ")}.`,
    );
  }
  if (statuses.slice(0, rateLimitIndex).some((status) => status !== 400)) {
    throw new Error(
      `Newsletter rate-limit verification received an unexpected status sequence: ${statuses.join(", ")}.`,
    );
  }
}

export async function verifyDeployment(rawUrl) {
  const baseUrl = parseVercelDeploymentUrl(rawUrl);
  let homeHtml = "";

  for (const route of REPRESENTATIVE_ROUTES) {
    const response = await request(new URL(route, baseUrl));
    assertStatus(response, 200, route);
    const body = await response.text();
    if (!body.toLowerCase().includes("akomapa")) {
      throw new Error(`${route} did not contain the expected site identity.`);
    }
    if (route === "/") homeHtml = body;
  }

  if (!/href=["']\/about(?:["'#?])/i.test(homeHtml)) {
    throw new Error("Home page is missing the critical About navigation target.");
  }

  const headerResponse = await request(baseUrl);
  for (const [key, expected] of Object.entries(EXPECTED_HEADERS)) {
    if (headerResponse.headers.get(key) !== expected) {
      throw new Error(`${key} is missing or differs from the approved value.`);
    }
  }
  if (headerResponse.headers.has("content-security-policy-report-only")) {
    throw new Error("CSP is still report-only; the nonce policy must be enforced.");
  }
  const nonce = assertApprovedCspHeaders(
    headerResponse.headers.get("content-security-policy") ?? "",
  );
  assertDocumentUsesNonce(await headerResponse.text(), nonce);
  if (!headerResponse.headers.get("reporting-endpoints")?.includes("csp-endpoint=")) {
    throw new Error("Reporting-Endpoints header is missing the CSP endpoint.");
  }

  const scripts = extractFirstPartyScripts(homeHtml, baseUrl);
  if (scripts.length === 0) throw new Error("No first-party client scripts were discovered.");
  for (const scriptUrl of scripts) {
    const scriptResponse = await request(scriptUrl);
    assertStatus(scriptResponse, 200, scriptUrl);
    const contents = await scriptResponse.text();
    for (const marker of FORBIDDEN_BUNDLE_MARKERS) {
      if (contents.includes(marker)) {
        throw new Error(`Client bundle ${scriptUrl} exposed forbidden marker ${marker}.`);
      }
    }
    if (/sourceMappingURL\s*=/.test(contents)) {
      throw new Error(`Client bundle ${scriptUrl} advertises a source map.`);
    }

    const mapUrl = new URL(scriptUrl);
    mapUrl.pathname += ".map";
    const mapResponse = await request(mapUrl, { method: "HEAD" });
    assertSourceMapNotPublic(mapResponse, mapUrl);
  }

  const apiUrl = new URL("/api/newsletter", baseUrl);
  assertStatus(await request(apiUrl), 405, "newsletter GET");

  const crossOrigin = await request(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://attacker.example" },
    body: "{}",
  });
  assertStatus(crossOrigin, 403, "newsletter cross-origin request");
  assertSafeErrorBody(await crossOrigin.text(), "newsletter cross-origin request");

  const wrongContentType = await request(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain", Origin: baseUrl.origin },
    body: "{}",
  });
  assertStatus(wrongContentType, 415, "newsletter content-type request");

  const oversized = await request(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: baseUrl.origin },
    body: "x".repeat(2_049),
  });
  assertStatus(oversized, 413, "newsletter oversized request");

  const malformedJson = await request(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: baseUrl.origin },
    body: "{",
  });
  assertStatus(malformedJson, 400, "newsletter malformed JSON request");
  assertSafeErrorBody(await malformedJson.text(), "newsletter malformed JSON request");

  const rateResponses = [];
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await request(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: baseUrl.origin },
      body: "{}",
    });
    rateResponses.push(response);
    if (response.status === 400) {
      assertSafeErrorBody(await response.text(), "newsletter bounded validation request");
      continue;
    }
    if (response.status === 429) {
      assertSafeErrorBody(await response.text(), "newsletter rate-limit request");
      if (!response.headers.get("retry-after")) {
        throw new Error("Newsletter rate-limit response is missing Retry-After.");
      }
      break;
    }
    throw new Error(
      `Newsletter rate-limit verification returned unexpected status ${response.status}.`,
    );
  }
  assertRateLimitStatusSequence(rateResponses.map((response) => response.status));

  console.log(`Deployment security verification passed for ${baseUrl.origin}.`);
}

async function main() {
  const rawUrl = process.argv[2] ?? process.env.DEPLOYMENT_URL;
  await verifyDeployment(rawUrl);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
