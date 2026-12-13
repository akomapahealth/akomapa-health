import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import ImmersionAlertSection from "@/components/immersion/ImmersionAlertSection";
import ImmersionGoogleFormButton from "@/components/immersion/ImmersionGoogleFormButton";
import ImmersionHeroMedia from "@/components/immersion/ImmersionHeroMedia";
import { resolveImmersionHeroVideoSrcs } from "@/components/immersion/immersion-hero-video";
import ImmersionPaymentSection from "@/components/immersion/ImmersionPaymentSection";
import {
  PublicCta,
  SectionEyebrow,
} from "@/components/shared/PublicPagePrimitives";
import { immersionProgram } from "@/data/immersion-program";
import { cn } from "@/lib/utils";
import { getImmersionConfig } from "@/lib/payments/immersion";
import { IMMERSION_BALANCE_DUE_LABEL, IMMERSION_REFUND_REQUEST_CUTOFF_LABEL } from "@/lib/payments/immersion-terms";

const sectionContainerClass =
  "site-container mx-auto px-4 py-16 md:py-20 lg:py-24";

function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  id: string;
}) {
  return (
    <div className="max-w-3xl">
      <SectionEyebrow tone={tone === "light" ? "light" : "teal"}>
        {eyebrow}
      </SectionEyebrow>
      <h2
        id={id}
        className={cn(
          "mt-4 max-w-3xl font-heading text-[1.9rem] font-medium leading-[1.14] tracking-tight md:text-[2.4rem] lg:text-[2.8rem]",
          tone === "light" ? "text-paper" : "text-night dark:text-paper",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-7 md:text-lg",
            tone === "light"
              ? "text-paper/78"
              : "text-ink/78 dark:text-mist/78",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function EditorialLinkArrow() {
  return (
    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
      →
    </span>
  );
}

function GlanceItem({
  label,
  value,
  description,
  className,
}: {
  label: string;
  value: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-b border-night/12 py-7 dark:border-paper/12 md:px-6",
        className,
      )}
    >
      <dt className="text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
        {label}
      </dt>
      <dd className="mt-3">
        <span className="block font-heading text-2xl font-medium leading-tight">
          {value}
        </span>
        <span className="mt-2 block text-sm leading-6 text-ink/68 dark:text-mist/68">
          {description}
        </span>
      </dd>
    </div>
  );
}

export default function Content() {
  const paymentConfig = getImmersionConfig();
  const paymentEnabled = Boolean(paymentConfig);
  const {
    eyebrow,
    applicationStatus,
    title,
    introduction,
    overview,
    vision,
    facts,
    registration,
    experiences,
    audiences,
    hostCities,
    images,
  } = immersionProgram;
  const displayedRegistration = paymentEnabled
    ? [
        {
          label: "Program fee",
          price: "$2,299",
          description: `Standard full program fee for the January 2027 cohort. If you cancel by ${IMMERSION_REFUND_REQUEST_CUTOFF_LABEL}, $1,149.50 is refundable; the deposit portion is not.`,
        },
        {
          label: "Deposit option",
          price: "$1,149.50",
          description:
            `Nonrefundable on participant cancellation. This counts toward the program fee; the remaining $1,149.50 is due ${IMMERSION_BALANCE_DUE_LABEL} and can be paid from the verified page.`,
        },
      ]
    : registration;

  return (
    <div
      data-immersion-page
      className="bg-paper text-night dark:bg-night-deep dark:text-paper"
    >
      <div className="site-container mx-auto">
        <Breadcrumb />
      </div>

      <section
        data-immersion-hero
        aria-labelledby="immersion-title"
        className="relative isolate flex min-h-[max(700px,calc(100svh-7.75rem))] items-center overflow-hidden border-y border-paper/12 bg-teal-deep text-paper"
      >
        <ImmersionHeroMedia
          {...resolveImmersionHeroVideoSrcs(images.hero.videoSrc)}
          posterSrc={images.hero.src}
          posterAlt={images.hero.alt}
          posterPosition={images.hero.position}
        />

        <div className="site-container relative z-10 mx-auto w-full px-4 py-12 md:py-16 lg:py-20">
          <div
            data-immersion-hero-panel
            className="max-w-2xl border border-paper/22 bg-teal-night/32 p-5 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-6 lg:p-7"
          >
            <SectionEyebrow tone="light">{eyebrow}</SectionEyebrow>
            <p className="mt-4 inline-flex border border-gold-light/55 bg-gold-light/12 px-3 py-2 text-sm font-semibold tracking-normal text-gold-light">
              {applicationStatus}
            </p>
            <h1
              id="immersion-title"
              className="mt-4 max-w-3xl font-heading text-[2.15rem] font-medium leading-[1.06] tracking-[-0.025em] text-paper sm:text-[2.75rem] lg:text-[3.5rem]"
            >
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-paper/82 sm:text-base sm:leading-7">
              {introduction}
            </p>
            <div className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
              <ImmersionGoogleFormButton
                form="application"
                variant="amber"
                className="min-h-12 justify-center"
              />
              <PublicCta
                href="#experience"
                variant="outline-light"
                className="min-h-12 justify-center"
              >
                Explore the Experience
              </PublicCta>
            </div>
          </div>
        </div>

        <p
          data-immersion-hero-credit
          className="pointer-events-none absolute bottom-5 left-4 z-20 max-w-[14rem] text-[11px] font-medium leading-snug tracking-wide text-paper/75 sm:bottom-7 sm:left-6 sm:max-w-none sm:text-xs md:left-8 lg:left-10"
        >
          *Video courtesy Ghana Tourism Authority
        </p>

        <Link
          href="#program-overview"
          aria-label="Scroll to the program overview"
          className="absolute bottom-5 right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/45 bg-teal-night/45 px-4 py-2 text-sm font-semibold tracking-normal text-paper backdrop-blur-sm transition-colors hover:border-gold-light hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-teal-deep motion-reduce:transition-none sm:bottom-7 sm:right-6 md:right-8 lg:right-10"
        >
          <span className="hidden sm:inline">Scroll to explore</span>
          <ChevronDown
            aria-hidden="true"
            className="h-5 w-5 motion-safe:animate-bounce"
          />
        </Link>
      </section>

      <section
        id="program-overview"
        aria-labelledby="program-facts-title"
        className="border-b border-night/12 bg-white dark:border-paper/12 dark:bg-night"
      >
        <div className="site-container mx-auto px-4 py-12 md:py-16">
          <div className="border-b border-night/16 pb-6 dark:border-paper/16">
            <div>
              <SectionEyebrow>Program overview</SectionEyebrow>
              <h2
                id="program-facts-title"
                className="mt-3 font-heading text-2xl font-medium tracking-tight md:text-3xl"
              >
                At a glance
              </h2>
            </div>
          </div>

          <dl data-immersion-glance className="grid md:grid-cols-6">
            {facts.map((fact, index) => (
              <GlanceItem
                key={fact.label}
                label={fact.label}
                value={fact.value}
                description={fact.description}
                className={cn(
                  "md:col-span-2 md:border-b-0",
                  index > 0 && "md:border-l",
                  index === 0 && "md:pl-0",
                )}
              />
            ))}
            {displayedRegistration.map((option, index) => (
              <GlanceItem
                key={option.label}
                label={option.label}
                value={option.price}
                description={option.description ?? ""}
                className={cn(
                  "md:col-span-3 md:border-t",
                  index > 0 && "md:border-l",
                  index === 0 && "md:pl-0",
                )}
              />
            ))}
          </dl>
        </div>
      </section>

      {paymentConfig ? <ImmersionPaymentSection mode={paymentConfig.mode} /> : null}

      <section
        aria-labelledby="program-purpose-title"
        className="bg-paper dark:bg-night-deep"
      >
        <div
          className={cn(
            sectionContainerClass,
            "grid items-center gap-12 lg:grid-cols-12 lg:gap-16",
          )}
        >
          <FadeIn className="lg:col-span-6">
            <SectionHeading
              eyebrow="The program"
              title="See health through community, culture, and connection."
              id="program-purpose-title"
            />
            <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-ink/82 dark:text-mist/80 md:text-lg md:leading-8">
              {overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="mt-9 border-l-4 border-gold pl-5">
              <p className="font-heading text-xl font-medium leading-8 text-teal-deep dark:text-paper md:text-2xl">
                {vision}
              </p>
            </blockquote>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[16/11] overflow-hidden border border-night/14 bg-mist dark:border-paper/14 dark:bg-ink">
                <Image
                  src={images.overview.src}
                  alt={images.overview.alt}
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: images.overview.position }}
                />
              </div>
              <figcaption className="mt-3 text-sm font-semibold tracking-normal text-ink/58 dark:text-paper/58">
                Learning grounded in place and partnership
              </figcaption>
            </figure>
          </FadeIn>
        </div>
      </section>

      <section
        id="experience"
        aria-labelledby="participant-experience-title"
        data-section-tone="teal"
        className="scroll-mt-24 border-y border-paper/14 bg-teal-deep text-paper"
      >
        <div className={sectionContainerClass}>
          <FadeIn>
            <SectionHeading
              eyebrow="The experience"
              title="What participants experience"
              description="Four connected experiences bring global health learning to life."
              tone="light"
              id="participant-experience-title"
            />
          </FadeIn>

          <ol className="mt-12 grid gap-6 md:grid-cols-2">
            {experiences.map((experience, index) => (
              <li
                key={experience.title}
                className="group overflow-hidden border border-paper/18 bg-paper text-night shadow-[0_20px_50px_rgba(7,25,29,0.18)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist dark:bg-ink">
                  <Image
                    src={experience.image.src}
                    alt={experience.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                    style={{ objectPosition: experience.image.position }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 border border-paper/35 bg-teal-night/78 px-3 py-2 font-heading text-xs font-medium tracking-[0.16em] text-gold-light backdrop-blur-sm"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-heading text-xl font-medium leading-7 md:text-2xl">
                    {experience.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-ink/72 md:text-base md:leading-7">
                    {experience.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="eligibility-title"
        className="bg-paper dark:bg-night-deep"
      >
        <div className={sectionContainerClass}>
          <FadeIn>
            <SectionHeading
              eyebrow="Eligibility"
              title="Who the program is for"
              description="For learners ready to approach community health with curiosity, humility, and care."
              id="eligibility-title"
            />
          </FadeIn>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience) => (
              <li
                key={audience.title}
                className="group overflow-hidden border border-night/12 bg-white dark:border-paper/12 dark:bg-night"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist dark:bg-ink">
                  <Image
                    src={audience.image.src}
                    alt={audience.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                    style={{ objectPosition: audience.image.position }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-medium leading-7 md:text-xl">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink/72 dark:text-mist/72 md:text-base md:leading-7">
                    {audience.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="host-cities-title"
        data-section-tone="teal"
        className="border-t border-paper/14 bg-teal-deep text-paper"
      >
        <div
          className={cn(
            sectionContainerClass,
            "grid items-center gap-12 lg:grid-cols-12 lg:gap-16",
          )}
        >
          <figure className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden border-b-4 border-gold bg-mist dark:bg-ink">
              <Image
                src={hostCities.image.src}
                alt={hostCities.image.alt}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
                style={{ objectPosition: hostCities.image.position }}
              />
            </div>
          </figure>

          <div className="lg:col-span-6">
            <SectionEyebrow tone="light">{hostCities.heading}</SectionEyebrow>
            <h2
              id="host-city-title"
              className="mt-4 font-heading text-[1.9rem] font-medium leading-[1.14] tracking-tight md:text-[2.4rem] lg:text-[2.8rem]"
            >
              {hostCities.name}
            </h2>
            <p className="mt-6 inline-flex border-y border-paper/24 py-3 text-sm font-semibold tracking-normal text-gold-light">
              {hostCities.status}
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-paper/78 md:text-lg">
              {hostCities.description}
            </p>

            <div className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row lg:flex-col 2xl:flex-row">
              <ImmersionGoogleFormButton
                form="application"
                variant="amber"
                className="min-h-12 justify-center"
              />
            </div>
            <Link
              href="/partnerships"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-paper underline decoration-gold-light decoration-2 underline-offset-4 hover:text-gold-light"
            >
              Partner as a faculty mentor
              <EditorialLinkArrow />
            </Link>
          </div>
        </div>
      </section>

      <ImmersionAlertSection />
    </div>
  );
}
