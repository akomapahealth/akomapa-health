"use client";

import { trackEvent } from "@/lib/analytics";
import { HomeButton, HomeHeading } from "@/components/home/_home-ui";

export default function JoinTheMovementSection() {
  const headingId = "join-heading";

  return (
    <section
      aria-labelledby={headingId}
      data-join-the-movement
      className="relative overflow-hidden bg-teal-deep text-paper"
    >
      <div className="site-container relative mx-auto px-4 pt-24 pb-20 md:pt-32 md:pb-24 lg:pt-40 lg:pb-28">
        <div data-join-copy>
          <HomeHeading
            id={headingId}
            data-motion="lines"
            className="join-statement max-w-[16ch] text-paper"
          >
            Build healthier communities and stronger health leaders <em>with us.</em>
          </HomeHeading>
        </div>
        <div className="mt-14 grid gap-10 border-t border-paper/20 pt-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
          <p className="max-w-md text-base leading-relaxed text-paper/85 md:text-lg">
            Fund community care, bring a hub to your institution, or volunteer
            with a local team.
          </p>
          <div data-join-actions data-motion="rise" className="grid gap-3 sm:grid-cols-2">
            <HomeButton
              href="/donate"
              variant="amber"
              className="min-h-16 w-full justify-between bg-gold px-6 py-4 text-lg text-night hover:bg-gold-light sm:col-span-2"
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
              className="min-h-14 w-full justify-between border-paper/45 px-5 py-4 hover:border-paper hover:bg-paper hover:text-teal-deep"
            >
              Join Akomapa
            </HomeButton>
          </div>
        </div>
      </div>
    </section>
  );
}
