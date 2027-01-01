import { createRateLimiter } from "@/lib/http/public-api-security";

export const NEWSLETTER_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000;

export const newsletterRateLimiter = createRateLimiter({
  prefix: "newsletter",
  maxEntries: 1_000,
  maxRequests: 5,
  windowMs: NEWSLETTER_RATE_LIMIT_WINDOW_MS,
});

export function resetNewsletterRateLimitForTests() {
  newsletterRateLimiter.reset();
}
