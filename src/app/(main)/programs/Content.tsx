import Image from "@/components/common/Image";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import PageIntro from "@/components/shared/PageIntro";
import SectionIntro from "@/components/shared/SectionIntro";
import ClosingCall from "@/components/shared/ClosingCall";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { CONTACT } from "@/config/contact";

interface Program {
  id: number;
  title: string;
  description: string;
  details: string[];
  href: string;
  image: string;
  alt: string;
  features?: string[];
  ctaLabel: string;
}

const programs: Program[] = [
  {
    id: 1,
    title: "Akomapa Clinics",
    description:
      "We establish interprofessional, expert-supervised clinics built in partnership with local health authorities, traditional leaders, and community members. These student-powered community health hubs deliver free, community-based care focused on the early detection and management of non-communicable diseases (NCDs), serving as both real-world classrooms for students and lifelines for underserved communities.",
    details: [
      "Interprofessional student teams coordinate care across medical, nursing, pharmacy, nutrition, and public health disciplines",
      "Expert supervision ensures every patient encounter meets the highest clinical and ethical standards",
      "Community-rooted model transforms trusted spaces into care hubs accessible to families",
      "Free services focus on NCD screening, counseling, and referrals with cultural sensitivity",
    ],
    href: "/community-hubs",
    image: "/highlights/Akomapa-28.jpg",
    alt: "Akomapa clinic team providing community healthcare",
    features: [
      "Community-Based Care",
      "Student Leadership",
      "Expert Supervision",
      "Local Partnership",
    ],
    ctaLabel: "Explore Akomapa Clinics",
  },
  {
    id: 2,
    title: "The Akomapa Network",
    description:
      "Our global community of practice connects Akomapa chapters with partner student-powered clinics around the world—like SHAWCO, South Side SRFC, and Yale's Neighborhood Health Project—to share best practices, mentorship, and collaborative research. Together, we're turning local innovations into global impact.",
    details: [
      "Connects student-powered clinics across continents to share innovations and learnings",
      "Facilitates mentorship exchanges between experienced and emerging clinic leaders",
      "Enables collaborative research that strengthens evidence for student-powered care",
      "Builds a global movement of health professionals committed to equity and access",
    ],
    href: "/programs/akomapa-network",
    image: "/highlights/Akomapa-40.jpg",
    alt: "Global network of student healthcare leaders",
    features: [
      "Global Community",
      "Knowledge Sharing",
      "Mentorship Exchange",
      "Collaborative Research",
    ],
    ctaLabel: "Discover the Akomapa Network",
  },
  {
    id: 3,
    title: "Global Health Leadership Training Program",
    description:
      "We equip emerging health leaders with the skills, ethics, and cross-cultural experience needed to drive equitable change. Through expert-led courses, interactive seminars, and global mentorship, students learn to merge clinical care with leadership and systems thinking.",
    details: [
      "Intensive leadership curriculum combining classroom learning with hands-on rotations",
      "Expert-led courses on ethics, cultural humility, and systems thinking",
      "Interactive seminars with global health leaders from Yale, UCLA, and University of Cape Coast",
      "Mentorship program connecting students with experienced practitioners worldwide",
    ],
    href: "/programs/akomapa-ghltp",
    image: "/highlights/Akomapa-66.jpg",
    alt: "Students participating in leadership training",
    features: [
      "Leadership Development",
      "Expert Mentorship",
      "Cross-Cultural Training",
      "Systems Thinking",
    ],
    ctaLabel: "Join the Leadership Program",
  },
  {
    id: 4,
    title: "Akomapa Young Advocates",
    description:
      "The Akomapa Young Advocates Program is a youth empowerment and health education initiative that brings community health, mentorship, and leadership development directly to high schools. Led by interprofessional university health professional students trained through Akomapa clinics, the program equips young people with practical knowledge about non-communicable diseases (NCDs) such as hypertension and diabetes, mental wellness, and preventive health so they can become champions of healthy living and positive change in their schools and communities.",
    details: [
      "Interactive health education sessions delivered directly in high schools by trained student mentors",
      "Practical knowledge about non-communicable diseases (NCDs), stress management, and preventive health measures",
      "Ongoing mentorship that nurtures the next generation of ethical, community-minded leaders",
      "Bridges education and action, empowering youth to become health champions in their communities",
    ],
    href: "/programs/akomapa-young-advocates",
    image: "/highlights/Akomapa-47.jpg",
    alt: "Young advocates participating in health education",
    features: [
      "Youth Empowerment",
      "Health Education",
      "Mentorship",
      "Leadership Development",
    ],
    ctaLabel: "Join the Akomapa Young Advocates",
  },
  {
    id: 5,
    title: "Akomapa Foods & Stores",
    description:
      "The Akomapa Foods & Stores Initiative is the sustainability arm of the Akomapa Health model—connecting food security, economic empowerment, and healthcare access into one self-sustaining ecosystem. We believe that health doesn't start in hospitals; it starts in homes, kitchens, and markets. By linking agriculture and nutrition to our student-powered community health hubs, Akomapa creates a cycle where communities not only receive care but also co-own the means to sustain it.",
    details: [
      "Community farms and food stores that make healthy, affordable food accessible to families",
      "Revenue from food sales directly supports clinic operations, creating a self-sustaining model",
      "Addresses food insecurity while promoting nutrition and reducing long-term health complications",
      "Economic empowerment that strengthens local economies and builds community ownership",
    ],
    href: "/programs/akomapa-foods",
    image: "/highlights/Akomapa-19.jpg",
    alt: "Community farm and food store initiative",
    features: [
      "Food Security",
      "Economic Empowerment",
      "Self-Sustaining Model",
      "Community Ownership",
    ],
    ctaLabel: "Discover the Akomapa Foods & Stores",
  },
];

const impactMetrics = [
  {
    value: 1000,
    suffix: "+",
    label: "Students Trained",
    description:
      "Emerging health leaders equipped with skills to transform healthcare systems",
  },
  {
    value: 15,
    suffix: "+",
    label: "Partner Clinics",
    description:
      "Student-powered clinics connected through the Akomapa Network worldwide",
  },
  {
    value: 6,
    label: "Programs & Initiatives",
    description:
      "Comprehensive programs working together to deliver holistic healthcare",
  },
  {
    value: 50,
    suffix: "+",
    label: "Global Mentors",
    description:
      "Expert practitioners guiding the next generation of health leaders",
  },
] as const;

const metricDividerClasses = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t lg:border-l lg:border-t-0",
  "border-t sm:border-l lg:border-l",
] as const;

export default function Content() {
  return (
    <>
      <PageIntro
        id="programs-hero-heading"
        rule={false}
        className="page-intro--medium"
        title="Students. Communities. Partnerships. One Vision for Health."
        lead={
          <p>
            Student-powered hubs, leadership pathways and global partnerships
            that widen access to care while preparing the health workforce of
            tomorrow.
          </p>
        }
        actions={
          <EditorialButton href="#programs-list" variant="solid">
            See the programs
          </EditorialButton>
        }
        media={
          <ul aria-label="Programs" className="grid grid-cols-2 gap-3 md:grid-cols-5 md:items-start">
            {programs.map((program, index) => (
              <li key={program.id} className={index % 2 === 1 ? "md:mt-16" : ""}>
                <a
                  href={`#program-${program.id}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-teal-midnight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
                >
                  <Image
                    src={program.image}
                    alt=""
                    fill
                    priority={index < 3}
                    sizes="(min-width: 768px) 20vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.04]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-midnight/90 via-teal-midnight/20 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 font-heading text-base font-medium leading-tight text-paper md:text-lg">
                    {program.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        }
      />

      <EditorialBand
        tone="cream"
        id="programs-list"
        aria-labelledby="programs-list-heading"
      >
        <SectionIntro
          id="programs-list-heading"
          title="Integrated Pathways for Impact"
          lead="Each program builds on the others: preparing students, serving communities and strengthening health systems."
        />

        <ol className="mt-14 border-t border-hairline">
          {programs.map((program, index) => (
            <li
              key={program.id}
              id={`program-${program.id}`}
              className="scroll-mt-28 border-b border-hairline py-14 lg:py-20"
            >
              <FadeIn>
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`relative lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div data-motion="media" className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-mist dark:bg-ink lg:aspect-[4/5]">
                      <Image
                        src={program.image}
                        alt={program.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h3 data-motion="lines" className="font-heading text-[clamp(2.1rem,4.2vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-fg">
                      {program.title}
                    </h3>
                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
                      {program.description}
                    </p>

                    {program.features ? (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {program.features.map((feature) => (
                          <li
                            key={feature}
                            className="inline-flex min-h-8 items-center rounded-full bg-teal-deep/[0.07] px-3 text-sm font-semibold text-teal-deep dark:bg-teal-light/10 dark:text-teal-light"
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <ul className="mt-7 max-w-2xl divide-y divide-hairline border-y border-hairline">
                      {program.details.slice(0, 2).map((detail) => (
                        <li
                          key={detail}
                          className="py-3.5 text-base leading-relaxed text-fg-muted"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <EditorialButton href={program.href} variant="solid">
                        {program.ctaLabel}
                      </EditorialButton>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </EditorialBand>

      <EditorialBand
        tone="teal"
        id="programs-impact"
        aria-labelledby="programs-impact-heading"
        className="bg-teal-deep"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading
              id="programs-impact-heading"
              className="text-paper"
            >
              Building a Movement, One Program at a Time
            </EditorialHeading>
            <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
              Our programs work together to create lasting change—training
              leaders, connecting communities, and transforming healthcare
              systems worldwide.
            </EditorialLead>
          </div>
        </FadeIn>

        <FadeInStagger className="mt-12">
          <dl className="grid border-y border-paper/25 sm:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((metric, index) => (
              <FadeInStaggerItem key={metric.label} direction="up"
                className={`flex min-h-40 flex-col justify-between px-1 py-7 sm:px-6 ${metricDividerClasses[index]} border-paper/25`}
              >
                <dt className="font-subheading text-sm font-semibold tracking-normal text-paper/70">
                  {metric.label}
                </dt>
                <dd className="mt-6">
                  <AnimatedMetric
                    value={metric.value}
                    suffix={"suffix" in metric ? metric.suffix : ""}
                    className="font-heading text-4xl font-medium tracking-tight text-paper md:text-5xl"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-paper/80">
                    {metric.description}
                  </p>
                </dd>
              </FadeInStaggerItem>
            ))}
          </dl>
        </FadeInStagger>
      </EditorialBand>

      <ClosingCall
        id="programs-cta-heading"
        sectionId="programs-cta"
        statement="Be part of the movement."
        body="Your support powers every program, through giving, in-kind support or strategic partnership."
        actions={[
          { href: "/partnerships", label: "Partner with Us" },
          { href: CONTACT.email.href, label: "Contact Us", external: true },
        ]}
      />
    </>
  );
}
