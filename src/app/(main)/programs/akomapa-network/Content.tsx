import TileGrid from "@/components/shared/TileGrid";
import ClosingCall from "@/components/shared/ClosingCall";
import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import ProgramDetailHero from "@/components/programs/ProgramDetailHero";
import ProgramQuoteBand from "@/components/programs/ProgramQuoteBand";
import {
  EditorialArrow,
  EditorialArrowLink,
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";

const networkFeatures = [
  {
    id: "feature-1",
    title: "Peer-to-Peer Mentorship",
    description:
      "Experienced student teams coach new chapters on operations, patient care, and sustainability.",
  },
  {
    id: "feature-2",
    title: "Case-Based Learning",
    description:
      "Real cases from Akomapa clinics are used for shared discussions across sites, building critical reasoning and global clinical competence.",
  },
  {
    id: "feature-3",
    title: "Leadership & Training Access",
    description:
      "All Network members have access to the Akomapa Global Health Leadership Training Program — a certificate-bearing course led by faculty from Yale, UCLA, UCC, and UG.",
  },
  {
    id: "feature-4",
    title: "Collaborative Research",
    description:
      "Network partners co-design and publish studies that evaluate student-led interventions, community outcomes, and leadership development.",
  },
  {
    id: "feature-5",
    title: "Immersion Opportunities",
    description:
      "Clinics across the Network host visiting students and fellows through the Akomapa Global Health Immersion Program, promoting cross-site collaboration and cultural exchange.",
  },
  {
    id: "feature-6",
    title: "Knowledge Exchange",
    description:
      "Members share best practices on community partnership, data collection, and patient-centered education through regular summits and online forums.",
  },
] as const;

const goals = [
  {
    id: "goal-1",
    title: "Strengthen Community-Based Care",
    description:
      "Through sustainable, student-powered models that make preventative care accessible everywhere.",
    value: null as number | null,
    suffix: null as string | null,
    label: null as string | null,
  },
  {
    id: "goal-2",
    title: "Train Global Leaders",
    description:
      "Student leaders globally by 2027 in interprofessional collaboration and ethical leadership.",
    value: 1000,
    suffix: "+",
    label: "Student Leaders by 2027",
  },
  {
    id: "goal-3",
    title: "Establish Global Presence",
    description: "Community clinics across Africa, North America, and beyond.",
    value: 10,
    suffix: "+",
    label: "Community Clinics",
  },
  {
    id: "goal-4",
    title: "Facilitate Joint Learning",
    description:
      "Research that informs health policy and curriculum development.",
    value: null as number | null,
    suffix: null as string | null,
    label: null as string | null,
  },
  {
    id: "goal-5",
    title: "Build Global Platform",
    description:
      "Mentorship and exchange platform connecting students, faculty, and communities.",
    value: 5,
    suffix: "+",
    label: "Countries Connected",
  },
] as const;

const partnerClinics = [
  {
    name: "Akomapa UCC Clinic",
    location: "University of Cape Coast, Ghana",
    description:
      "Our first clinic and proof of concept—serving over 1,000 patients while training 75+ students.",
    href: "/community-hubs/ucc",
    logo: "/images/partners/akomapa-logo.png",
    external: false,
  },
  {
    name: "Neighborhood Health Project",
    location: "New Haven, USA",
    description:
      "A longstanding student-powered organization advancing community health equity in Connecticut.",
    href: "https://nhp.sites.yale.edu/",
    logo: "/images/partners/nhp-logo.png",
    external: true,
  },
  {
    name: "South Side Student-Run Free Clinic",
    location: "University of Chicago, USA",
    description:
      "A model clinic empowering students to lead in primary care and chronic disease management.",
    href: "#",
    logo: "/images/partners/uchicago.png",
    external: false,
  },
] as const;

export default function Content() {
  return (
    <>

      <ProgramDetailHero
        title="Connecting Clinics. Sharing Knowledge. Building the Future of Global Health."
        lead="A global community of student-powered clinics, universities, and mentors working together to reimagine how healthcare is delivered and taught."
        image="/highlights/Akomapa-40.jpg"
        imageAlt="Global network of student healthcare leaders"
        ctas={[
          { href: "/get-involved", label: "Join the Network", variant: "solid" },
          { href: "/partnerships", label: "Partner with Us", variant: "amber" },
        ]}
      />

      <EditorialBand
        tone="cream"
        marker="01"
        id="network-about"
        aria-labelledby="network-about-heading"
      >
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-7">
            <EditorialHeading id="network-about-heading">
              About the Network
            </EditorialHeading>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink/80 dark:text-mist/80 md:text-lg">
              <p>
                The Akomapa Network is a global community of student-powered
                clinics, universities, and mentors working together to reimagine
                how healthcare is delivered and taught.
              </p>
              <p>
                We connect student-powered, expert-supervised clinics from across
                Africa and the United States — uniting them through shared
                learning, leadership training, and collaborative innovation.
              </p>
              <p className="font-semibold text-night dark:text-paper">
                Our goal is simple but bold: to make community-based,
                preventative care accessible everywhere while training the next
                generation of global health leaders.
              </p>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.1} className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-night/10 bg-mist dark:border-paper/15 dark:bg-ink">
              <Image
                src="/highlights/Akomapa-66.jpg"
                alt="Students collaborating across the network"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </EditorialBand>

      <EditorialBand
        tone="teal"
        marker="02"
        id="network-vision"
        aria-labelledby="network-vision-heading"
        className="bg-teal-deep"
      >
        <FadeIn>
          <div className="max-w-6xl">
            <EditorialHeading
              id="network-vision-heading"
              className="text-paper"
            >
              Our Vision
            </EditorialHeading>
            <p data-motion="words" className="mt-8 max-w-[26ch] font-heading text-[clamp(1.9rem,3.6vw,3.4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-paper dark:text-paper">
              To build a global learning ecosystem where student-powered clinics
              don&apos;t work in isolation but as part of a connected movement —
              sharing data, stories, and strategies that strengthen both care
              delivery and education.
            </p>
            <EditorialLead className="mt-10 max-w-2xl border-t border-paper/15 pt-8 text-paper/80 dark:text-paper/80">
              We envision a world where a student team in Ghana can learn from
              one in Chicago, where a New Haven community project can inspire a
              rural screening model, and where young leaders everywhere are
              equipped to bridge the gap between knowledge and action.
            </EditorialLead>
          </div>
        </FadeIn>
      </EditorialBand>

      <EditorialBand
        tone="cream"
        marker="03"
        id="network-does"
        aria-labelledby="network-does-heading"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading id="network-does-heading">
              What the Network Does
            </EditorialHeading>
            <EditorialLead className="mt-5">
              Six core functions that connect, empower, and amplify
              student-powered care across the globe.
            </EditorialLead>
          </div>
        </FadeIn>

        <TileGrid className="mt-12" tone="light" items={networkFeatures.map((feature) => ({ title: feature.title, body: feature.description }))} />
      </EditorialBand>

      <EditorialBand
        tone="teal"
        marker="04"
        id="network-goals"
        aria-labelledby="network-goals-heading"
        className="bg-teal-deep"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading
              id="network-goals-heading"
              className="text-paper"
            >
              What We Hope to Accomplish
            </EditorialHeading>
            <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
              Bold goals that drive our collective mission forward.
            </EditorialLead>
          </div>
        </FadeIn>

        <FadeIn className="mt-12" amount="some">
          <TileGrid
            className="mt-12"
            tone="dark"
            items={goals.map((goal) => ({
              title: goal.title,
              body: goal.description,
              figure: goal.value !== null ? <AnimatedMetric value={goal.value} suffix={goal.suffix ?? ""} /> : undefined,
              figureLabel: goal.label ?? undefined,
            }))}
          />
        </FadeIn>
      </EditorialBand>

      <EditorialBand
        tone="cream"
        marker="05"
        id="network-partners"
        aria-labelledby="network-partners-heading"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading id="network-partners-heading">
              Founding & Partner Clinics
            </EditorialHeading>
            <EditorialLead className="mt-5">
              Student-powered clinics leading the way in community-based care
              and global collaboration.
            </EditorialLead>
          </div>
        </FadeIn>

        <ul data-motion="stagger" className="mt-12 grid gap-3 md:grid-cols-3">
          {partnerClinics.map((clinic) => (
            <li
              key={clinic.name}
              data-motion-item
              className="flex flex-col rounded-[1.75rem] bg-surface-alt p-7 md:p-8"
            >
              <div className="relative mb-8 flex h-28 items-center justify-center rounded-[1.25rem] bg-paper p-4 dark:bg-paper/95">
                <div className="relative h-full w-full max-w-[12rem]">
                  <Image
                    src={clinic.logo}
                    alt={`${clinic.name} logo`}
                    fill
                    sizes="(min-width: 1024px) 20vw, 60vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="font-heading text-2xl font-medium leading-tight tracking-[-0.025em] text-night dark:text-paper">
                {clinic.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-teal dark:text-teal-light">
                {clinic.location}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/80 dark:text-mist/80 md:text-base">
                {clinic.description}
              </p>
              {clinic.external ? (
                <a
                  href={clinic.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light"
                >
                  Visit Page
                  <EditorialArrow className="transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : (
                <EditorialArrowLink href={clinic.href} className="mt-6">
                  Visit Page
                </EditorialArrowLink>
              )}
            </li>
          ))}
        </ul>
      </EditorialBand>

      <EditorialBand
        tone="teal"
        marker="06"
        id="network-matters"
        aria-labelledby="network-matters-heading"
        className="bg-teal-deep"
      >
        <FadeIn>
          <div className="max-w-4xl">
            <EditorialHeading
              id="network-matters-heading"
              className="text-paper"
            >
              Why It Matters
            </EditorialHeading>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-paper/90 md:text-lg">
              <p>
                The Akomapa Network is more than a collaboration — it&apos;s a
                global classroom without walls.
              </p>
              <p>
                Every clinic becomes both a site of care and a site of learning,
                where students grow as clinicians, leaders, and changemakers
                while improving the health of their communities.
              </p>
              <p className="font-semibold text-paper">
                By linking student-powered clinics into one connected system,
                we&apos;re making community care smarter, stronger, and
                sustainable — driven by evidence, compassion, and shared purpose.
              </p>
            </div>
          </div>
        </FadeIn>
      </EditorialBand>



      <ProgramQuoteBand
        tone="cream"
        id="network-quote"
        quote="The Akomapa Network is building a future where a clinic is not just a place of care but a platform for transformation. Together, we're proving that student leadership can move systems, and that collaboration across borders can save lives."
        attribution="Sedem Dankwa"
        role="Global Partnerships Team Lead"
      />
      <ClosingCall
        sectionId="network-cta"
        id="network-cta-heading"
        statement="Join the Movement"
        body={<p>We invite universities, clinics, and community organizations to join a network redefining what it means to learn, lead, and serve.</p>}
        actions={[{ label: "Join the Network", href: "/partnerships" }, { label: "Propose a Partnership", href: "/partnerships" }, { label: "Learn More", href: "/programs" }]}
      />
    </>
  );
}
