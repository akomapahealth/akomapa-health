"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Loader2, RefreshCw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  getDonationEntryPoint,
  getDonationProviderConfig,
  type DonationEntryPointId,
} from "@/config/donation-provider";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const GIVEBUTTER_SCRIPT_ID = "givebutter-widgets-library";
const GIVEBUTTER_ELEMENT_NAME = "givebutter-giving-form";
const GIVEBUTTER_LOAD_TIMEOUT_MS = 12_000;

type GivebutterCheckoutProps = {
  entryPointId: DonationEntryPointId;
};

type LoadState = "idle" | "loading" | "ready" | "error";

let widgetLibraryPromise: Promise<void> | null = null;

function waitForGivebutterElement(): Promise<void> {
  if (customElements.get(GIVEBUTTER_ELEMENT_NAME)) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve, reject) => {
    const timeoutId = window.setTimeout(
      () => reject(new Error("Givebutter widget registration timed out")),
      GIVEBUTTER_LOAD_TIMEOUT_MS,
    );

    void customElements.whenDefined(GIVEBUTTER_ELEMENT_NAME).then(() => {
      window.clearTimeout(timeoutId);
      resolve();
    });
  });
}

export function loadGivebutterWidgetLibrary(
  widgetLibraryUrl: string,
): Promise<void> {
  if (widgetLibraryPromise) {
    return widgetLibraryPromise;
  }

  widgetLibraryPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById(
      GIVEBUTTER_SCRIPT_ID,
    ) as HTMLScriptElement | null;

    const handleReady = () => {
      void waitForGivebutterElement().then(resolve).catch(reject);
    };
    const handleError = () => {
      reject(new Error("Givebutter widget library failed to load"));
    };

    if (existingScript) {
      if (existingScript.dataset.status === "ready") {
        handleReady();
        return;
      }

      existingScript.addEventListener("load", handleReady, { once: true });
      existingScript.addEventListener("error", handleError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = GIVEBUTTER_SCRIPT_ID;
    script.async = true;
    script.src = widgetLibraryUrl;
    script.referrerPolicy = "strict-origin-when-cross-origin";
    script.addEventListener(
      "load",
      () => {
        script.dataset.status = "ready";
        handleReady();
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        script.dataset.status = "error";
        handleError();
      },
      { once: true },
    );
    document.head.appendChild(script);
  }).catch((error) => {
    widgetLibraryPromise = null;
    throw error;
  });

  return widgetLibraryPromise;
}

export function resetGivebutterWidgetLibraryForRetry(): void {
  widgetLibraryPromise = null;
  document.getElementById(GIVEBUTTER_SCRIPT_ID)?.remove();
}

function syncDonationDefaults(frequency?: "monthly"): void {
  const url = new URL(window.location.href);

  if (frequency) {
    url.searchParams.set("frequency", frequency);
  } else {
    url.searchParams.delete("frequency");
  }

  window.history.replaceState(window.history.state, "", url);
}

export default function GivebutterCheckout({
  entryPointId,
}: GivebutterCheckoutProps) {
  const provider = useMemo(() => getDonationProviderConfig(), []);
  const entryPoint = getDonationEntryPoint(entryPointId, provider);
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [attempt, setAttempt] = useState(0);
  const widgetKey = useMemo(
    () => `${entryPoint.id}-${entryPoint.frequency ?? "once"}`,
    [entryPoint.frequency, entryPoint.id],
  );

  useEffect(() => {
    if (!provider.enabled) {
      return;
    }

    let cancelled = false;
    syncDonationDefaults(entryPoint.frequency);
    setLoadState("loading");

    void loadGivebutterWidgetLibrary(provider.widgetLibraryUrl)
      .then(() => {
        if (cancelled) return;
        setLoadState("ready");
        trackEvent({
          name: "donation_widget_load",
          entry_point: entryPoint.id,
          success: true,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setLoadState("error");
        trackEvent({
          name: "donation_widget_load",
          entry_point: entryPoint.id,
          success: false,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [attempt, entryPoint.frequency, entryPoint.id, provider]);

  if (!provider.enabled) {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-card)] border border-hairline bg-surface px-5 py-6 text-center sm:px-8 sm:py-8"
        data-testid="donation-provider-unavailable"
      >
        <ShieldCheck
          aria-hidden="true"
          className="mx-auto h-7 w-7 text-teal dark:text-teal-light"
        />
        <h3 className="mt-4 font-heading text-xl font-medium">
          Secure online giving is being finalized
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink/80 dark:text-mist/80 sm:text-base">
          {provider.unavailableMessage}
        </p>
      </div>
    );
  }

  return (
    <section
      aria-labelledby={`givebutter-checkout-${entryPoint.id}`}
      className="rounded-[var(--radius-card)] border border-hairline bg-surface px-4 py-6 shadow-[0_24px_48px_-32px_rgb(6_29_35/0.28)] sm:px-6 sm:py-8"
      data-testid={`givebutter-checkout-${entryPoint.id}`}
    >
      {/* Wide bordered frame; content stays in a shared 560px column. */}
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-stretch">
        <div className="w-full">
          <h3
            id={`givebutter-checkout-${entryPoint.id}`}
            className="flex items-center gap-2 font-heading text-xl font-medium sm:text-2xl"
          >
            <ShieldCheck
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-teal dark:text-teal-light"
            />
            Complete your gift securely
          </h3>
          <p className="mt-2 text-sm leading-6 text-fg-muted">
            Givebutter processes your payment and sends your receipt and thank-you
            email after a confirmed donation. Review the final amount and
            frequency in the secure form before submitting.
          </p>
        </div>

        <div
          className="mx-auto mt-6 grid min-h-44 w-full place-items-center"
          data-testid="givebutter-widget-host"
        >
          {loadState === "loading" || loadState === "idle" ? (
            <div
              role="status"
              aria-live="polite"
              className="flex min-h-44 w-full flex-col items-center justify-center gap-3 text-sm text-fg-muted"
            >
              <Loader2 aria-hidden="true" className="h-6 w-6 animate-spin motion-reduce:animate-none" />
              Loading secure donation form…
            </div>
          ) : null}

          {loadState === "ready" ? (
            <givebutter-giving-form
              key={widgetKey}
              campaign={provider.campaignCode}
              max-width="100%"
              data-testid="givebutter-giving-form"
              className="block w-full justify-self-center"
              style={{
                display: "block",
                width: "100%",
                maxWidth: "560px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            />
          ) : null}

          {loadState === "error" ? (
            <div
              role="alert"
              className="w-full rounded-xl border border-gold-deep/35 bg-gold-light/10 px-4 py-5 text-center"
            >
              <p className="text-sm leading-6 text-ink dark:text-paper">
                {provider.configurationErrorMessage}
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-4 cursor-pointer border-night/30 dark:border-paper/30"
                onClick={() => {
                  resetGivebutterWidgetLibraryForRetry();
                  setAttempt((current) => current + 1);
                }}
              >
                <RefreshCw aria-hidden="true" className="h-4 w-4" />
                Retry secure form
              </Button>
            </div>
          ) : null}
        </div>

        <div className="mt-6 w-full border-t border-hairline pt-5">
          <a
            href={provider.campaignUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-2 px-1 font-semibold text-teal-strong underline decoration-teal-strong/35 underline-offset-4 transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 dark:text-teal-light dark:hover:text-teal-pale",
            )}
            onClick={() =>
              trackEvent({
                name: "donation_fallback_click",
                entry_point: entryPoint.id,
              })
            }
          >
            Open the secure Givebutter campaign
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <p className="mt-3 text-sm leading-6 text-fg-muted">
            By donating, you also agree to Givebutter&apos;s checkout terms. Read
            Akomapa&apos;s{" "}
            <Link
              href="/terms#donations"
              className="inline-flex min-h-11 cursor-pointer items-center px-1 underline underline-offset-2"
            >
              donation and refund terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="inline-flex min-h-11 cursor-pointer items-center px-1 underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
