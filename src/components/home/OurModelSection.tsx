import { NKWAPA_URL } from "@/config/links";
import Image from "@/components/common/Image";
import Link from "next/link";
import {
  HomeBand,
  HomeHeading,
  HomeLead,
} from "@/components/home/_home-ui";

const components = [
  {
    title: "Community Learning & Care Hubs",
    photo: 20,
    body: "Supervised student teams learn together while providing screening, health education, referrals, and follow-up.",
    href: "/community-hubs",
    cta: "Visit the hubs",
  },
  {
    title: "Ethical Leadership Academy",
    photo: 73,
    body: "Preparing the next generation of health professionals through online learning, mentorship, and community-based service.",
    href: "/academy",
    cta: "Enter the Academy",
  },
  {
    title: "Research & Innovation",
    photo: 61,
    body: "Generating evidence that improves care, informs policy, and strengthens health systems.",
    href: "/research",
    cta: "See the research",
  },
  {
    title: "Nkwapa Digital Health Platform",
    photo: 47,
    body: "Secure patient records, longitudinal follow-up, quality improvement, and impact measurement across every hub.",
    href: NKWAPA_URL,
    cta: "Explore the platform",
  },
  {
    title: "Systems Partnerships",
    photo: 69,
    body: "Working alongside communities, universities, ministries of health, and institutions to build sustainable primary care.",
    href: "/partnerships",
    cta: "Build with us",
  },
] as const;

export default function OurModelSection() {
  const headingId = "our-model-heading";

  return (
    <HomeBand
      tone="cream"
      marker="05"
      aria-labelledby={headingId}
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <HomeHeading id={headingId} className="lg:col-span-7" data-motion="lines">
          Five components, one connected system.
        </HomeHeading>
        <HomeLead className="max-w-md lg:col-span-5">
          The hubs connect care, training, and research. Local partners help
          sustain the work.
        </HomeLead>
      </div>
      {/* A winding path joins the five; it draws with scroll and each stop fills as it arrives. */}
      <div data-journey className="journey">
        <svg className="journey-path" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
          <path className="journey-track" d="M50 0 L50 100 C92 170 92 230 50 300 C8 370 8 430 50 500 C92 570 92 630 50 700 C8 770 8 830 50 900 L50 1000" />
          <path className="journey-draw" d="M50 0 L50 100 C92 170 92 230 50 300 C8 370 8 430 50 500 C92 570 92 630 50 700 C8 770 8 830 50 900 L50 1000" pathLength="1" />
        </svg>
        <span className="journey-rail" aria-hidden="true" />
        <ol className="journey-stops">
          {components.map((item) => (
            <li key={item.title} className="journey-stop">
              <span className="journey-dot" aria-hidden="true" />
              <Link href={item.href} className="journey-link group">
                <span className="journey-photo">
                  <Image
                    src={`/highlights/Akomapa-${item.photo}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 34vw, 90vw"
                    className="object-cover"
                  />
                </span>
                <span className="journey-text">
                  <h3 className="journey-title font-heading">{item.title}</h3>
                  <p className="journey-body">{item.body}</p>
                  <span className="journey-cta">{item.cta} <span aria-hidden="true">→</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </HomeBand>
  );
}
