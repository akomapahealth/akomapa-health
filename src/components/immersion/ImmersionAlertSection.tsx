"use client";

import { FadeIn } from "@/components/animations";
import ImmersionGoogleFormButton from "@/components/immersion/ImmersionGoogleFormButton";
import { SectionEyebrow } from "@/components/shared/PublicPagePrimitives";
import { IMMERSION_INTEREST_COPY } from "@/lib/immersion-interest";

export default function ImmersionAlertSection() {
  return (
    <section
      aria-labelledby="immersion-alert-title"
      data-immersion-alert-section
      className="border-t border-night/12 bg-paper dark:border-paper/12 dark:bg-night-deep"
    >
      <div className="site-container mx-auto px-4 py-16 md:py-20 lg:py-24">
        <FadeIn>
          <div className="relative overflow-hidden border border-teal/25 border-t-4 border-t-gold bg-white px-6 py-10 dark:border-teal-light/25 dark:border-t-gold-light dark:bg-night sm:px-10 sm:py-12 lg:px-14">
            <div className="max-w-3xl">
              <SectionEyebrow>
                {IMMERSION_INTEREST_COPY.section.eyebrow}
              </SectionEyebrow>
              <h2
                id="immersion-alert-title"
                className="mt-4 max-w-3xl font-heading text-[1.9rem] font-medium leading-[1.14] tracking-tight text-night dark:text-paper md:text-[2.4rem] lg:text-[2.8rem]"
              >
                {IMMERSION_INTEREST_COPY.section.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink/78 dark:text-mist/78 md:text-lg">
                {IMMERSION_INTEREST_COPY.section.body}
              </p>
              <div className="mt-8 flex max-w-xl">
                <ImmersionGoogleFormButton
                  form="application"
                  variant="solid"
                  className="min-h-12 w-full justify-center !text-night sm:w-auto sm:min-w-48"
                />
              </div>
              <p className="mt-4 text-sm leading-6 text-ink/65 dark:text-mist/65">
                {IMMERSION_INTEREST_COPY.section.reassurance}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
