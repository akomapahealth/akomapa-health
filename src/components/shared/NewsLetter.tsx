"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { CheckCircle2, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function Newsletter() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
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

      setIsSubmitted(true);
      form.reset();
      trackEvent({
        name: "newsletter_signup",
        page_path: typeof window !== "undefined" ? window.location.pathname : "",
        success: true,
      });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.",
      );
      trackEvent({
        name: "newsletter_signup",
        page_path: typeof window !== "undefined" ? window.location.pathname : "",
        success: false,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      data-newsletter
      aria-labelledby="footer-newsletter-heading"
      className="relative mt-14 overflow-hidden border border-teal-light/45 bg-teal-deep p-5 text-paper sm:p-7 lg:p-9"
    >

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12">
        <div data-newsletter-copy>
          <p className="mb-3 font-subheading text-sm font-semibold tracking-normal text-gold-light">
            Stay Connected
          </p>
          <h2
            id="footer-newsletter-heading"
            className="max-w-md font-heading text-3xl font-medium leading-tight tracking-tight text-paper md:text-4xl"
          >
            Join the Akomapa newsletter
          </h2>
          <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-paper/75">
            Receive updates on community care, research, leadership programs,
            and opportunities to get involved.
          </p>
        </div>

        {isSubmitted ? (
          <div
            aria-live="polite"
            className="flex flex-col gap-4 bg-paper p-5 text-ink sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal" />
              <div>
                <h3 className="font-heading font-medium">
                  Thank you for subscribing!
                </h3>
                <p className="mt-1 font-body text-sm text-ink/75">
                  You&apos;ll now receive the latest Akomapa updates.
                </p>
              </div>
            </div>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setError(null);
              }}
              variant="outline"
              className="shrink-0 border-teal text-teal hover:bg-teal hover:text-white"
            >
              Subscribe another email
            </Button>
          </div>
        ) : (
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
                          disabled={isLoading}
                          className="h-12 border-paper/30 bg-paper text-ink placeholder:text-ink/60 focus-visible:border-gold focus-visible:ring-gold/40 dark:border-paper/30 dark:bg-paper dark:text-ink dark:placeholder:text-ink/60"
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
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 shrink-0 bg-gold-light px-6 font-semibold text-night-deep hover:bg-paper focus-visible:ring-gold-light disabled:cursor-not-allowed disabled:opacity-50 sm:px-8"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </Form>

            <p className="font-body text-xs text-paper/65">
              By subscribing, you agree to our Privacy Policy and consent to
              receive updates from Akomapa Health.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
