import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";

import { CSP_HEADER_NAME } from "@/config/security-headers";
import { proxy } from "@/proxy";

function nonceFrom(policy: string | null) {
  return policy?.match(/'nonce-([^']+)'/)?.[1];
}

describe("CSP proxy", () => {
  it("sends the same fresh nonce to the renderer and the browser", () => {
    const first = proxy(new NextRequest("https://akomapa.test/"));
    const second = proxy(new NextRequest("https://akomapa.test/"));

    const responseNonce = nonceFrom(first.headers.get(CSP_HEADER_NAME));
    // NextResponse.next forwards overridden request headers as x-middleware-request-*.
    const requestNonce = first.headers.get("x-middleware-request-x-nonce");
    const requestPolicyNonce = nonceFrom(
      first.headers.get(`x-middleware-request-${CSP_HEADER_NAME.toLowerCase()}`),
    );

    expect(responseNonce).toBeTruthy();
    expect(requestNonce).toBe(responseNonce);
    expect(requestPolicyNonce).toBe(responseNonce);
    expect(nonceFrom(second.headers.get(CSP_HEADER_NAME))).not.toBe(responseNonce);
  });
});
