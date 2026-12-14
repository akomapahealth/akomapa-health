"use client";

import Image from "@/components/common/Image";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PulseRule from "@/components/shared/PulseRule";
import { FadeIn } from "@/components/animations";
import GhanaMobileMoney from "@/components/donate/GhanaMobileMoney";
import GivebutterCheckout from "@/components/donate/GivebutterCheckout";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { cn } from "@/lib/utils";

const partnerBenefits = [
  {
    title: "Quarterly 'Heartbeat' Updates",
    description: "Clinic impact and stories from the field",
  },
  {
    title: "Early Event Invitations",
    description: "Akomapa events and webinars",
  },
  {
    title: "Behind-the-Scenes Access",
    description: "Research, photos, and clinic milestones",
  },
  {
    title: "Part of Something Bold",
    description: "Deep sense of knowing you're part of something lasting",
  },
];

const impactAreas = [
  {
    title: "Early Disease Detection",
    description:
      "Reach patients with high blood pressure and diabetes before it's too late, while reinforcing that prevention also requires mental health awareness, stress management, emotional well-being, and regular screenings.",
  },
  {
    title: "Professional Development",
    description:
      "Train the next generation of ethical, community-minded health professionals who understand the unique needs of underserved populations.",
  },
  {
    title: "Program Expansion",
    description:
      "Power our upcoming pharmacy and food security programs that will provide comprehensive care beyond clinical services.",
  },
  {
    title: "Scalable Model",
    description:
      "Build a replicable model of healthcare delivery in Ghana and beyond, demonstrating sustainable solutions for underserved communities.",
  },
];

const oneTimeBenefits = [
  {
    title: "Choose any amount",
    description:
      "Select a suggested amount here or choose another amount in the secure form",
  },
  {
    title: "Secure processor checkout",
    description:
      "Givebutter handles payment details, confirmation, and your receipt",
  },
  {
    title: "Support where it matters",
    description:
      "Your gift strengthens patient care, community programs, and clinic operations",
  },
] as const;

// Canonical homepage figures (keep in sync with the homepage).
const proof = [
  { value: "3,000+", label: "people screened for chronic disease risk" },
  { value: "75%+", label: "connected to ongoing primary care" },
  { value: "80%+", label: "followed through outreach and home visits" },
] as const;

const corporateWays = [
  "Financial contributions",
  "Donations of medications and medical supplies",
  "Equipment or service support for our clinics",
  "Collaboration on health education or outreach campaigns",
];

type DonatePageContentProps = {
  initialSection?: "partner" | "one-time";
};

function GiftOption({
  href,
  active,
  title,
  detail,
}: {
  href: string;
  active: boolean;
  title: string;
  detail: string;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex min-h-16 flex-col justify-center rounded-2xl border px-5 py-3 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-ui)]",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
        active
          ? "border-paper bg-paper text-teal-deep"
          : "border-paper/35 text-paper hover:border-paper/70 hover:bg-paper/8",
      )}
    >
      <span className="font-heading text-lg font-medium">{title}</span>
      <span
        className={cn(
          "text-sm",
          active ? "text-teal-deep/75" : "text-paper/70",
        )}
      >
        {detail}
      </span>
    </a>
  );
}

export default function DonatePageContent({
  initialSection = "partner",
}: DonatePageContentProps) {
  const isPartner = initialSection === "partner";

  return (
    <div data-rebrand-page className="bg-canvas text-fg">
      <div className="site-container mx-auto">
        <Breadcrumb />
      </div>

      {/* Hero: the decision (how to give) and the proof sit in the first view. */}
      <section
        aria-labelledby="donate-hero-heading"
        className="mx-2 overflow-hidden rounded-[2rem] bg-teal-deep text-paper sm:mx-3"
      >
        <div className="grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="px-4 py-12 sm:px-6 md:px-8 lg:px-10 lg:py-16 xl:px-12 2xl:pl-[max(4rem,calc((100vw-90rem)/2+4rem))]">
            <h1
              id="donate-hero-heading"
              className="hero-entrance max-w-[16ch] font-heading text-display font-medium text-paper"
            >
              Every act of generosity saves a life.
            </h1>
            <PulseRule className="mt-8" />
            <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-paper/85 md:text-lg">
              Healing is a shared calling. Your gift powers a student-led,
              community-rooted and ethically led model of care for people
              who&apos;ve long been left behind.
            </p>

            {/* Native navigation intentionally resets Givebutter's iframe;
                a fresh form is the safe way to restore its one-time default. */}
            <div
              role="group"
              aria-label="Donation options"
              className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2"
            >
              <GiftOption
                href="/donate?entry=partner&frequency=monthly#give"
                active={isPartner}
                title="Partners Program"
                detail="Monthly, from $25"
              />
              <GiftOption
                href="/donate?entry=one-time#give"
                active={!isPartner}
                title="One-Time Gift"
                detail="Any amount, once"
              />
            </div>
            <p className="mt-4 text-sm text-paper/70">
              Secure checkout by Givebutter. Giving from Ghana? Use{" "}
              <a
                href="#mobile-money"
                className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
              >
                MTN Mobile Money
              </a>
              .
            </p>
          </div>

          <div className="field-frame giving-photo relative overflow-clip aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[34rem]">
            <Image
              src="/highlights/Akomapa-66.jpg"
              alt="Akomapa team members gathered outdoors"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="border-t border-paper/15">
          <dl
            aria-label="What your support has made possible"
            className="grid gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6 md:px-8 lg:px-10 xl:px-12"
          >
            {proof.map((item) => (
              <div key={item.label} className="flex items-baseline gap-3">
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-heading text-[clamp(2.25rem,3.6vw,3.25rem)] font-medium leading-none tracking-[-0.035em] tabular-nums text-gold-light">
                  {item.value}
                </dd>
                <dd className="text-sm leading-snug text-paper/80">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Gift: reasons on the left, checkout held in view on the right. */}
      <EditorialBand
        tone="cream"
        id="give"
        aria-labelledby="gift-heading"
        className="scroll-mt-20 overflow-clip"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-16">
          <FadeIn className="lg:col-span-6">
            <EditorialHeading id="gift-heading" as="h2">
              {isPartner
                ? "The Akomapa Partners Program"
                : "Make a One-Time Gift"}
            </EditorialHeading>
            <EditorialLead className="mt-5">
              {isPartner ? (
                <>
                  But we cannot do it alone. The Akomapa Partners Program is a
                  growing community of monthly donors who believe in our mission
                  and walk with us—month by month, life by life. Whether you give
                  $25, $50, $100, or more, your partnership sustains free care,
                  medication, NHIS enrollment, and student training in some of
                  Ghana&apos;s most underserved communities.
                </>
              ) : (
                <>
                  Give at your own pace through Givebutter&apos;s secure
                  checkout. Every one-time contribution, large or small, fuels
                  medications, labs, and care at our clinic sites.
                </>
              )}
            </EditorialLead>
          </FadeIn>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-24">
              <GivebutterCheckout
                entryPointId={isPartner ? "partner" : "oneTime"}
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            {isPartner ? (
              <>
                <dl className="grid grid-cols-2 gap-6 border-y border-hairline py-6">
                  <div>
                    <dt className="text-sm text-fg-muted">
                      Community members reached monthly
                    </dt>
                    <dd className="mt-1 font-heading text-4xl font-normal tabular-nums">
                      50+
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-fg-muted">
                      Monthly impact starts at
                    </dt>
                    <dd className="mt-1 font-heading text-4xl font-normal tabular-nums">
                      $25
                    </dd>
                  </div>
                </dl>

                <h3 className="mt-12 font-heading text-2xl font-medium">
                  Where your partnership goes
                </h3>
                <ul className="mt-2 divide-y divide-hairline">
                  {impactAreas.map((impact) => (
                    <li key={impact.title} className="py-5">
                      <h4 className="font-heading text-lg font-medium">
                        {impact.title}
                      </h4>
                      <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-fg-muted">
                        {impact.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-12 font-heading text-2xl font-medium">
                  As a Partner, you&apos;ll receive
                </h3>
                <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {partnerBenefits.map((benefit) => (
                    <li key={benefit.title} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep dark:bg-gold-light"
                      />
                      <span>
                        <span className="block font-medium">
                          {benefit.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-fg-muted">
                          {benefit.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="divide-y divide-hairline border-y border-hairline">
                {oneTimeBenefits.map((benefit) => (
                  <li key={benefit.title} className="py-5">
                    <h3 className="font-heading text-lg font-medium">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-fg-muted">
                      {benefit.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </EditorialBand>

      <EditorialBand
        tone="white"
        id="mobile-money"
        aria-label="Giving from Ghana"
        className="scroll-mt-20 overflow-clip"
      >
        <GhanaMobileMoney journey={isPartner ? "partner" : "oneTime"} />
      </EditorialBand>

      <EditorialBand
        tone="teal"
        aria-labelledby="corporate-giving-heading"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <EditorialHeading id="corporate-giving-heading" className="text-paper">
              Corporate Sponsorship Opportunities
            </EditorialHeading>
            <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
              We welcome corporate partnerships with mission-aligned businesses
              and organizations seeking to invest in health equity. Your
              company&apos;s support can transform lives, and we&apos;re happy
              to work with you to recognize your contribution, including
              co-branding opportunities, features in our updates, and
              involvement in community events.
            </EditorialLead>
            <ul className="mt-8 divide-y divide-paper/15 border-y border-paper/15 text-base text-paper/90">
              {corporateWays.map((item) => (
                <li key={item} className="py-3">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <EditorialButton
                href="/partnerships/corporate-sponsorship"
                variant="light"
              >
                Learn More About Corporate Sponsorship
              </EditorialButton>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/highlights/Akomapa-73.jpg"
                alt="Corporate partnerships and collaboration"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </EditorialBand>
    </div>
  );
}
