import { NextResponse, type NextRequest } from "next/server";

import {
  buildContentSecurityPolicy,
  CSP_HEADER_NAME,
  CSP_REPORT_GROUP,
} from "@/config/security-headers";
import { getSentryCspReportUri, isSentryServerEnabled } from "@/lib/sentry-config";

// Fresh nonce per document request. Next reads it from the request CSP header
// and stamps its own scripts; the root layout reads x-nonce for ours.
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  // SENTRY_ENABLED is read at runtime, so e2e can switch reporting off on a production build.
  const reportUri = isSentryServerEnabled() ? getSentryCspReportUri() : undefined;
  const policy = buildContentSecurityPolicy({
    nonce,
    isDev: process.env.NODE_ENV === "development",
    reportUri,
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set(CSP_HEADER_NAME, policy);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(CSP_HEADER_NAME, policy);
  if (reportUri) {
    response.headers.set("Reporting-Endpoints", `${CSP_REPORT_GROUP}="${reportUri}"`);
  }
  return response;
}

export const config = {
  matcher: [
    {
      // Documents only: skip API routes, the Sentry tunnel, build assets and any file with an extension.
      source: "/((?!api|monitoring|_next/static|_next/image|.*\\..*).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
