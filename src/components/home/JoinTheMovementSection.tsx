"use client";

import { FadeIn } from "@/components/animations";
import { trackEvent } from "@/lib/analytics";
import { HomeButton, HomeEyebrow, HomeHeading } from "@/components/home/_home-ui";

export default function JoinTheMovementSection() {
  const headingId = "join-heading";

  return (
    <section
      aria-labelledby={headingId}
      data-join-the-movement
      className="relative overflow-hidden border-t border-teal-light/45 bg-teal-deep text-paper"
    >

      <div className="site-container relative mx-auto px-4 py-16 md:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:items-end lg:gap-16">
          <FadeIn>
            <div data-join-copy className="max-w-3xl">
              <HomeEyebrow
                tone="gold"
                className="text-gold-light dark:text-gold-light"
              >
                Join the Movement
              </HomeEyebrow>
              <HomeHeading id={headingId} className="mt-4 text-paper">
                Build healthier communities and stronger health leaders with
                us.
              </HomeHeading>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/85 md:text-lg">
                Improving chronic disease care takes communities, universities,
                healthcare institutions, policymakers, and supporters working
                together. Join us as we care for today&rsquo;s patients and
                prepare tomorrow&rsquo;s health leaders.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div
              data-join-actions
              className="border-t border-teal-light/65 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            >
              <p className="font-subheading text-sm font-semibold tracking-normal text-paper/75">
                Choose how to take part
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <HomeButton
                  href="/donate"
                  variant="amber"
                  className="min-h-14 w-full justify-between bg-gold px-5 py-4 text-night hover:bg-gold-light sm:col-span-2"
                  onClick={() =>
                    trackEvent({
                      name: "donation_cta_click",
                      location: "home_join_the_movement",
                    })
                  }
                >
                  Support Our Work
                </HomeButton>

                <HomeButton
                  href="/partnerships"
                  variant="light"
                  className="min-h-14 w-full justify-between px-5 py-4 text-teal-deep hover:bg-gold-light hover:text-night"
                >
                  Partner With Us
                </HomeButton>

                <HomeButton
                  href="/get-involved"
                  variant="outline-light"
                  className="min-h-14 w-full justify-between border-teal-light px-5 py-4 hover:border-paper hover:text-teal-deep"
                >
                  Join Akomapa
                </HomeButton>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
