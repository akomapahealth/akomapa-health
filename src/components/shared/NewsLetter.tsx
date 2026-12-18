"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type FormValues = z.infer<typeof formSchema>;
type Status = "idle" | "loading" | "success";

/** How long the button holds "Subscribed" before returning to "Subscribe". */
const SUCCESS_HOLD_MS = 2_500;

/** Brand palette shared with AnnouncementConfetti, in a small radial burst. */
const BURST_COLORS = ["#0097b2", "#eeba2b", "#0F4C5C", "#66C4DC", "#F5C94D"];
const BURST = Array.from({ length: 10 }, (_, index) => {
  const angle = (index / 10) * 2 * Math.PI;
  return {
    x: Math.cos(angle) * 56,
    y: Math.sin(angle) * 34,
    color: BURST_COLORS[index % BURST_COLORS.length],
  };
});

export default function Newsletter() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (status !== "success") return;
    const timer = window.setTimeout(() => setStatus("idle"), SUCCESS_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: data.email }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to subscribe");
      }

      setStatus("success");
      form.reset();
      trackEvent({
        name: "newsletter_signup",
        page_path:
          typeof window !== "undefined" ? window.location.pathname : "",
        success: true,
      });
    } catch (error) {
      setStatus("idle");
      console.error("Newsletter subscription error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.",
      );
      trackEvent({
        name: "newsletter_signup",
        page_path:
          typeof window !== "undefined" ? window.location.pathname : "",
        success: false,
      });
    }
  }

  return (
    <section
      data-newsletter
      aria-labelledby="footer-newsletter-heading"
      className="relative text-paper"
    >
      <div className="grid gap-7">
        <div data-newsletter-copy>
          <h2
            id="footer-newsletter-heading"
            className="max-w-md font-heading text-3xl leading-tight text-paper md:text-[2.5rem]"
          >
            Join the Akomapa newsletter
          </h2>
          <p className="mt-3 max-w-md font-body text-base leading-relaxed text-paper/75">
            Receive updates on community care, research, leadership programs,
            and opportunities to get involved.
          </p>
        </div>

        <div className="min-w-0 space-y-3">
          {error && (
            <div
              role="alert"
              className="flex items-center gap-3 rounded-lg border border-red-300/60 bg-red-50 p-3 dark:bg-red-950/40"
            >
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-700 dark:text-red-200" />
              <p className="font-body text-sm text-red-700 dark:text-red-100">
                {error}
              </p>
            </div>
          )}

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              data-newsletter-form
              className="flex flex-col gap-3 pe-20 sm:flex-row sm:items-start sm:pe-[5.5rem]"
              noValidate
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field, fieldState }) => (
                  <FormItem className="min-w-0 flex-1">
                    <FormLabel className="sr-only">Email address</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email address"
                        {...field}
                        disabled={status === "loading"}
                        className="h-14 rounded-full border-paper/25 bg-paper/[0.06] px-6 text-base text-paper placeholder:text-paper/55 focus-visible:border-gold-light focus-visible:ring-focus/40 dark:border-paper/25 dark:bg-paper/[0.06] dark:text-paper dark:placeholder:text-paper/55"
                      />
                    </FormControl>
                    <FormMessage
                      role="alert"
                      className="font-body text-sm text-gold-light"
                    >
                      {fieldState.error?.message}
                    </FormMessage>
                  </FormItem>
                )}
              />
              <div className="relative flex shrink-0 flex-col items-center sm:items-start">
                <Button
                  asChild
                  className={cn(
                    "h-14 rounded-full bg-gold font-semibold text-night-deep hover:bg-gold-light focus-visible:ring-gold-light disabled:cursor-not-allowed disabled:opacity-100",
                    status === "loading"
                      ? "w-14 px-0"
                      : "w-full px-7 sm:w-auto sm:px-8",
                  )}
                >
                  <motion.button
                    type="submit"
                    layout={!prefersReducedMotion}
                    // Framer only scale-corrects radius set through style.
                    style={{ borderRadius: 9999 }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    disabled={status !== "idle"}
                    aria-label={
                      status === "loading" ? "Subscribing" : undefined
                    }
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={status}
                        layout={!prefersReducedMotion}
                        className="inline-flex items-center"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.18,
                        }}
                      >
                        {status === "loading" ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : status === "success" ? (
                          <>
                            Subscribed <Check className="ml-2 h-4 w-4" />
                          </>
                        ) : (
                          <>
                            Subscribe <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </Button>
                {status === "success" && !prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-7"
                  >
                    {BURST.map((dot, index) => (
                      <motion.span
                        key={index}
                        className="absolute h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: dot.color }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{ x: dot.x, y: dot.y, opacity: 0, scale: 0.4 }}
                        transition={{
                          duration: 0.7,
                          ease: "easeOut",
                          delay: 0.12,
                        }}
                      />
                    ))}
                  </span>
                )}
              </div>
            </form>
          </Form>

          <div aria-live="polite">
            <AnimatePresence>
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-body text-sm text-gold-light"
                >
                  Thanks for subscribing! You&apos;ll now receive Akomapa
                  updates.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <p className="font-body text-xs text-paper/65">
            By subscribing, you agree to our Privacy Policy and consent to
            receive updates from Akomapa Health.
          </p>
        </div>
      </div>
    </section>
  );
}
