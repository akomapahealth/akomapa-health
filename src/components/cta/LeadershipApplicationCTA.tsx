"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  leadershipApplicationCtaTitle,
  leadershipApplicationCtaShortDescription,
  leadershipApplicationCtaDescription,
  leadershipApplicationCtaButtonLabel,
} from "@/content/leadershipApplication";
import { trackEvent } from "@/lib/analytics";

const primaryButtonClass =
  "group inline-flex items-center justify-center gap-2 rounded-half px-8 py-6 h-auto text-base sm:text-lg font-medium transition-all duration-300 transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-teal hover:bg-teal/80 text-paper shadow-lg hover:shadow-xl focus-visible:ring-teal-pale";

const outlineBlueButtonClass =
  "group inline-flex items-center justify-center gap-2 rounded-half px-8 py-6 h-auto text-base sm:text-lg font-medium transition-all duration-300 transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border-2 border-teal bg-transparent text-teal shadow-none hover:bg-teal/10 hover:shadow-lg focus-visible:ring-teal-pale dark:text-teal-pale dark:hover:bg-teal/20";

const outlineGoldButtonClass =
  "group inline-flex items-center justify-center gap-2 rounded-half px-8 py-6 h-auto text-base sm:text-lg font-medium transition-all duration-300 transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border-2 border-gold bg-transparent text-gold shadow-none hover:bg-gold/10 hover:shadow-lg focus-visible:ring-gold-light dark:text-gold-light dark:hover:bg-gold/20";

export type SecondaryButton = { label: string; href: string };

type LeadershipApplicationCTAProps = {
  title?: string;
  shortDescription?: string;
  description?: string;
  primaryButtonLabel?: string;
  primaryHref: string;
  openInNewTab?: boolean;
  secondaryButtons?: SecondaryButton[];
};

export default function LeadershipApplicationCTA({
  title = leadershipApplicationCtaTitle,
  shortDescription = leadershipApplicationCtaShortDescription,
  description = leadershipApplicationCtaDescription,
  primaryButtonLabel = leadershipApplicationCtaButtonLabel,
  primaryHref,
  openInNewTab = false,
  secondaryButtons = [],
}: LeadershipApplicationCTAProps) {
  return (
    <section className="py-16 md:py-24 bg-paper dark:bg-night">
      <div className="site-container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-night dark:text-paper">
            {title}
          </h2>
          <p className="text-lg text-ink dark:text-mist leading-relaxed">
            {shortDescription}
          </p>
          {description ? (
            <p className="text-lg text-ink dark:text-mist leading-relaxed">
              {description}
            </p>
          ) : null}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            {openInNewTab ? (
              <Button asChild className={primaryButtonClass}>
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${primaryButtonLabel} – opens in new tab`}
                  className="whitespace-nowrap"
                  onClick={() =>
                    trackEvent({
                      name: "application_cta_click",
                      location: "leadership_application_primary",
                      program: title,
                    })
                  }
                >
                  {primaryButtonLabel}
                </a>
              </Button>
            ) : (
              <Button asChild className={primaryButtonClass}>
                <Link
                  href={primaryHref}
                  className="whitespace-nowrap"
                  onClick={() =>
                    trackEvent({
                      name: "application_cta_click",
                      location: "leadership_application_primary",
                      program: title,
                    })
                  }
                >
                  {primaryButtonLabel}
                </Link>
              </Button>
            )}
            {secondaryButtons.map((btn, i) => (
              <Button
                asChild
                key={btn.href + i}
                className={
                  i % 2 === 0 ? outlineBlueButtonClass : outlineGoldButtonClass
                }
              >
                <Link
                  href={btn.href}
                  className="whitespace-nowrap"
                  onClick={() =>
                    trackEvent({
                      name: "application_cta_click",
                      location: "leadership_application_secondary",
                      program: title,
                    })
                  }
                >
                  {btn.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
