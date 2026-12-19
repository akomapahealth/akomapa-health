import { FILLOUT_EMBED_ORIGIN } from "../lib/intake/immersion-registry";
import { getSentryCspReportUri } from "../lib/sentry-config";

export const GLOBAL_SECURITY_ROUTE = "/:path*" as const;

// Google's documented CSP for GA4 without Ads features. gtag.js is only
// requested after a visitor accepts optional analytics cookies.
// https://developers.google.com/tag-platform/security/guides/csp
export const GOOGLE_TAG_ORIGIN = "https://www.googletagmanager.com";
export const GOOGLE_ANALYTICS_ORIGINS = "https://*.google-analytics.com";
const GOOGLE_ANALYTICS_CONNECT_ORIGINS = `${GOOGLE_TAG_ORIGIN} ${GOOGLE_ANALYTICS_ORIGINS} https://*.google.com`;

// Report-only until a release cycle of Sentry reports is clean (issue #361);
// flipping this enforces the nonce policy that src/proxy.ts sends.
export const CSP_ENFORCED = false;
export const CSP_HEADER_NAME = CSP_ENFORCED
  ? "Content-Security-Policy"
  : "Content-Security-Policy-Report-Only";
export const CSP_REPORT_GROUP = "csp-endpoint";

type ContentSecurityPolicyOptions = {
  nonce: string;
  isDev?: boolean;
  reportUri?: string;
};

export function buildContentSecurityPolicy({
  nonce,
  isDev = false,
  reportUri = getSentryCspReportUri(),
}: ContentSecurityPolicyOptions) {
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    // 'strict-dynamic' trusts scripts a nonced script loads (gtag, Givebutter);
    // React needs eval only for dev error overlays.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${GOOGLE_TAG_ORIGIN}${isDev ? " 'unsafe-eval'" : ""}`,
    // framer-motion writes inline style attributes; scripts are the XSS vector.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https://*.imagekit.io https://img.youtube.com https://i.ytimg.com ${GOOGLE_TAG_ORIGIN} ${GOOGLE_ANALYTICS_ORIGINS}`,
    "font-src 'self' data:",
    `connect-src 'self' https://*.sentry.io https://*.ingest.sentry.io ${GOOGLE_ANALYTICS_CONNECT_ORIGINS}`,
    `frame-src 'self' ${FILLOUT_EMBED_ORIGIN} https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://givebutter.com`,
    "worker-src 'self' blob:",
    `report-uri ${reportUri}`,
    `report-to ${CSP_REPORT_GROUP}`,
  ].join("; ") + ";";
}

type SecurityHeaderOptions = {
  allowFilloutFrame?: boolean;
};

export function composeSecurityHeaders({
  allowFilloutFrame = false,
}: SecurityHeaderOptions = {}) {
  const enforcedCsp = [
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    ...(allowFilloutFrame
      ? [`frame-src 'self' ${FILLOUT_EMBED_ORIGIN}`]
      : []),
  ].join("; ");

  return [
    { key: "Content-Security-Policy", value: `${enforcedCsp};` },
    {
      key: "Reporting-Endpoints",
      value: `${CSP_REPORT_GROUP}="${getSentryCspReportUri()}"`,
    },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    },
    {
      key: "Strict-Transport-Security",
      value: "max-age=31536000; includeSubDomains",
    },
  ] as const;
}

export const GLOBAL_SECURITY_HEADERS = composeSecurityHeaders();
