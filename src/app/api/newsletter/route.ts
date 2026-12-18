import { NextRequest } from "next/server";
import { z } from "zod";
import {
  getMailerLiteClient,
  normalizeMailerLiteError,
  upsertSubscriber,
} from "@/lib/mailerlite";
import {
  getRequestClientAddress,
  noStoreJson,
  readSecureJson,
} from "@/lib/http/public-api-security";
import {
  NEWSLETTER_RATE_LIMIT_WINDOW_MS,
  newsletterRateLimiter,
} from "@/lib/newsletter/security";
import { captureException } from "@/lib/sentry";

const MAX_BODY_BYTES = 2_048;
const UNAVAILABLE_MESSAGE =
  "Newsletter signup is temporarily unavailable. Please try again later.";

// Log status and kind only: the raw provider error carries the API key and the visitor's email.
function reportFailure(status: number | null, kind: string) {
  console.error("Newsletter signup failed", { status, kind });
  void captureException(new Error("MailerLite newsletter signup failed"), {
    status,
    kind,
  });
}

const newsletterSchema = z
  .object({ email: z.string().trim().email().max(254) })
  .strict();

export async function POST(request: NextRequest) {
  const payload = await readSecureJson(request, MAX_BODY_BYTES);
  if (!payload.ok) return payload.response;

  if (
    await newsletterRateLimiter.isLimited(
      `newsletter:${getRequestClientAddress(request)}`,
    )
  ) {
    return noStoreJson(
      { error: "Too many requests. Please try again later." },
      429,
      { "Retry-After": String(NEWSLETTER_RATE_LIMIT_WINDOW_MS / 1_000) },
    );
  }

  const parsed = newsletterSchema.safeParse(payload.body);
  if (!parsed.success) {
    return noStoreJson({ error: "Please enter a valid email address" }, 400);
  }

  try {
    const { email } = parsed.data;

    const mailerlite = await getMailerLiteClient();
    if (!mailerlite) {
      reportFailure(null, "missing_api_key");
      return noStoreJson({ error: UNAVAILABLE_MESSAGE }, 503);
    }

    // Group membership is what triggers the welcome automation; unset means no group.
    const groupId = process.env.MAILERLITE_NEWSLETTER_GROUP_ID;
    await upsertSubscriber(mailerlite, {
      email,
      status: "active",
      ...(groupId && { groups: [groupId] }),
    });
    return noStoreJson(
      { message: "Successfully subscribed to newsletter" },
      200,
    );
  } catch (error: unknown) {
    const normalized = normalizeMailerLiteError(error);
    reportFailure(normalized.status, normalized.kind);

    if (normalized.kind === "validation") {
      return noStoreJson(
        { error: "Please check your email address and try again." },
        400,
      );
    }

    if (normalized.kind === "rate_limited") {
      return noStoreJson(
        { error: "Too many requests. Please try again later." },
        429,
        { "Retry-After": "60" },
      );
    }

    if (normalized.kind === "unauthorized" || normalized.kind === "forbidden") {
      return noStoreJson({ error: UNAVAILABLE_MESSAGE }, 503);
    }

    return noStoreJson(
      { error: "An unexpected error occurred. Please try again later." },
      502,
    );
  }
}
