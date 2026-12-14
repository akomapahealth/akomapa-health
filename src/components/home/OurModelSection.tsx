import NkwapaPreview from "@/components/shared/NkwapaPreview";
import PaperSpread from "@/components/shared/PaperSpread";
import { ugPhoto, uccPhoto } from "@/data/outreach";
import { NKWAPA_URL } from "@/config/links";
import Journey from "@/components/shared/Journey";
import { HomeBand, HomeHeading, HomeLead } from "@/components/home/_home-ui";

const components = [
  {
    title: "Community Learning & Care Hubs",
    image: ugPhoto(33),
    body: "Supervised student teams learn together while providing screening, health education, referrals, and follow-up.",
    href: "/community-hubs",
    cta: "Visit the hubs",
  },
  {
    title: "Ethical Leadership Academy",
    image: uccPhoto(12),
    body: "Preparing the next generation of health professionals through online learning, mentorship, and community-based service.",
    href: "/academy",
    cta: "Enter the Academy",
  },
  {
    title: "Research & Innovation",
    media: <PaperSpread />,
    body: "Generating evidence that improves care, informs policy, and strengthens health systems.",
    href: "/research",
    cta: "See the research",
  },
  {
    title: "Nkwapa Digital Health Platform",
    media: <NkwapaPreview />,
    body: "Secure patient records, longitudinal follow-up, quality improvement, and impact measurement across every hub.",
    href: NKWAPA_URL,
    cta: "Explore the platform",
  },
  {
    title: "Systems Partnerships",
    image: "/highlights/Akomapa-69.jpg",
    body: "Working alongside communities, universities, ministries of health, and institutions to build sustainable primary care.",
    href: "/partnerships",
    cta: "Build with us",
  },
] as const;

export default function OurModelSection() {
  const headingId = "our-model-heading";

  return (
    <HomeBand tone="cream" marker="05" aria-labelledby={headingId}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <HomeHeading
          id={headingId}
          className="lg:col-span-7"
          data-motion="lines"
        >
          Five components, one connected system.
        </HomeHeading>
        <HomeLead className="max-w-md lg:col-span-5">
          The hubs connect care, training, and research. Local partners help
          sustain the work.
        </HomeLead>
      </div>
      <Journey stops={components} />
    </HomeBand>
  );
}
