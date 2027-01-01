import { FILLOUT_EMBED_ORIGIN } from "../lib/intake/immersion-registry";

export const GLOBAL_SECURITY_ROUTE = "/:path*" as const;

// Google's documented CSP for GA4 without Ads features. gtag.js is only
// requested after a visitor accepts optional analytics cookies.
// https://developers.google.com/tag-platform/security/guides/csp
export const GOOGLE_TAG_ORIGIN = "https://www.googletagmanager.com";
export const GOOGLE_ANALYTICS_ORIGINS = "https://*.google-analytics.com";
const GOOGLE_ANALYTICS_CONNECT_ORIGINS = `${GOOGLE_TAG_ORIGIN} ${GOOGLE_ANALYTICS_ORIGINS} https://*.google.com`;
// The donate page's Givebutter widget calls its API and loads its own images.
export const GIVEBUTTER_CONNECT_ORIGINS = "https://givebutter.com https://widgets.givebutter.com";
const GIVEBUTTER_IMG_ORIGINS = "https://givebutter.com https://givebuttercdn.com";
// Basemap tiles for the impact page map.
const MAP_TILE_ORIGIN = "https://server.arcgisonline.com";

// Enforced after a clean report-only cycle in Sentry (issue #361). Set to false
// to drop back to report-only if a release starts blocking something real.
export const CSP_ENFORCED = true;
export const CSP_HEADER_NAME = CSP_ENFORCED
  ? "Content-Security-Policy"
  : "Content-Security-Policy-Report-Only";
export const CSP_REPORT_GROUP = "csp-endpoint";

type ContentSecurityPolicyOptions = {
  nonce: string;
  isDev?: boolean;
  // Omitted when Sentry is off (local and e2e runs) so test traffic is not reported.
  reportUri?: string;
};

export function buildContentSecurityPolicy({
  nonce,
  isDev = false,
  reportUri,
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
    `img-src 'self' data: blob: https://*.imagekit.io https://img.youtube.com https://i.ytimg.com ${GOOGLE_TAG_ORIGIN} ${GOOGLE_ANALYTICS_ORIGINS} ${GIVEBUTTER_IMG_ORIGINS} ${MAP_TILE_ORIGIN}`,
    // The immersion hero video streams from ImageKit.
    "media-src 'self' https://*.imagekit.io",
    "font-src 'self' data:",
    `connect-src 'self' https://*.sentry.io https://*.ingest.sentry.io ${GOOGLE_ANALYTICS_CONNECT_ORIGINS} ${GIVEBUTTER_CONNECT_ORIGINS}`,
    `frame-src 'self' ${FILLOUT_EMBED_ORIGIN} https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://givebutter.com`,
    "worker-src 'self' blob:",
    ...(reportUri ? [`report-uri ${reportUri}`, `report-to ${CSP_REPORT_GROUP}`] : []),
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
