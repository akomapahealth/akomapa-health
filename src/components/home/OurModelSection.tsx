import Image from "@/components/common/Image";
import { NKWAPA_URL } from "@/config/links";
import Link from "next/link";
import {
  HomeBand,
  HomeHeading,
  HomeLead,
  InlineArrow,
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
];

export default function OurModelSection() {
  const headingId = "our-model-heading";

  return (
    <HomeBand
      tone="cream"
      className="overflow-clip"
      marker="05"
      aria-labelledby={headingId}
    >
      <div className="chapter-layout initiative-index">
        <div>
          <HomeHeading id={headingId} data-motion="lines">
            Five components, <em>one</em> connected system.
          </HomeHeading>
          <HomeLead className="mt-6 max-w-md">
            The hubs connect care, training, and research. Local partners help
            sustain the work.
          </HomeLead>
          <div className="initiative-images" aria-hidden="true" data-motion="media">
            {components.map((item) => (
              <Image
                key={item.title}
                src={`/highlights/Akomapa-${item.photo}.jpg`}
                alt=""
                fill
                sizes="(min-width:1024px) 32vw, 1px"
                className="object-cover"
              />
            ))}
          </div>
        </div>
        <ul data-motion="rise" className="divide-y divide-hairline border-y border-hairline">
          {components.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="initiative group grid grid-cols-[1fr_auto] items-center gap-x-5 py-6 focus-visible:outline-2 focus-visible:outline-focus"
              >
                <h3 className="font-heading text-2xl font-medium leading-snug text-fg group-hover:text-brand">
                  {item.title}
                </h3>
                <InlineArrow className="h-6 w-6 text-brand" />
                <p className="mt-2 max-w-xl text-base leading-relaxed text-fg-muted">
                  {item.body}
                </p>
                <span className="sr-only">{item.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </HomeBand>
  );
}
