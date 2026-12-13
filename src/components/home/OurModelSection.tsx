import Link from "next/link";
import { FadeIn } from "@/components/animations";
import {
  HomeBand,
  HomeEyebrow,
  HomeHeading,
  HomeLead,
  InlineArrow,
} from "@/components/home/_home-ui";

const components = [
  {
    title: "Community Learning & Care Hubs",
    body: "Supervised interprofessional student teams deliver screening, diagnosis, education, treatment, referral, and longitudinal follow-up — while the hubs double as living classrooms.",
    href: "/community-hubs",
    cta: "Visit the hubs",
  },
  {
    title: "Ethical Leadership Academy",
    body: "Preparing the next generation of health professionals through online learning, mentorship, and community-based service.",
    href: "/academy",
    cta: "Enter the Academy",
  },
  {
    title: "Research & Innovation",
    body: "Generating evidence that improves care, informs policy, and strengthens health systems.",
    href: "/research",
    cta: "See the research",
  },
  {
    title: "Nkwapa Digital Health Platform",
    body: "Secure patient records, longitudinal follow-up, quality improvement, and impact measurement across every hub.",
    href: "/research",
    cta: "Explore the platform",
  },
  {
    title: "Systems Partnerships",
    body: "Working alongside communities, universities, ministries of health, and institutions to build sustainable primary care.",
    href: "/partnerships",
    cta: "Build with us",
  },
];

export default function OurModelSection() {
  const headingId = "our-model-heading";

  return (
    <HomeBand tone="cream" marker="05" aria-labelledby={headingId}>
      <FadeIn>
        <div className="max-w-3xl">
          <HomeEyebrow>Our Model</HomeEyebrow>
          <HomeHeading id={headingId} className="mt-4">
            Five components, one connected system.
          </HomeHeading>
          <HomeLead className="mt-6">
            Each part reinforces the others: every clinic improves care for
            today&rsquo;s patients, every student encounter prepares
            tomorrow&rsquo;s workforce, and every partnership strengthens local
            health systems.
          </HomeLead>
        </div>
      </FadeIn>

      <div className="mt-14">
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {components.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 0.06}
              as="li"
              className="relative"
            >
              <Link
                href={item.href}
                className="group relative flex h-full flex-col rounded-xl p-3 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal dark:hover:bg-night"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-md border border-night/25 bg-white font-subheading text-base font-bold tracking-[0.1em] text-teal transition-colors group-hover:border-transparent group-hover:bg-teal group-hover:text-paper dark:border-paper/25 dark:bg-night dark:text-teal-light dark:group-hover:bg-teal dark:group-hover:text-paper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-heading text-lg font-medium leading-snug text-night transition-colors group-hover:text-teal dark:text-paper dark:group-hover:text-teal-light">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80 dark:text-mist/80">
                  {item.body}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal dark:text-teal-light">
                  {item.cta}
                  <InlineArrow className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              {/* Dashed connector to the next marker (desktop only), painted
                  above the card so the hover background doesn't break it. The
                  marker centre sits 40px down (12px card padding + 28px half of
                  the 56px square); the line spans this marker's right edge to
                  the next marker's left edge (24px gap + 12px padding). */}
              {index < components.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute hidden border-t border-dashed border-mist-dim dark:border-ink-soft lg:block"
                  style={{ left: "68px", right: "-36px", top: "40px" }}
                />
              ) : null}
            </FadeIn>
          ))}
        </ol>
      </div>
    </HomeBand>
  );
}
