import TileGrid from "@/components/shared/TileGrid";
import ClosingCall from "@/components/shared/ClosingCall";
import Image from "@/components/common/Image";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import ProgramDetailHero from "@/components/programs/ProgramDetailHero";
import ProgramQuoteBand from "@/components/programs/ProgramQuoteBand";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";

const whatWeDo = [
  {
    id: "ncd-education",
    title: "Educate on NCDs",
    description:
      "We translate complex topics—hypertension, diabetes, mental health, and nutrition—into relatable lessons, helping students see how these non-communicable concerns connect to stress, emotional well-being, and long-term health.",
  },
  {
    id: "screenings",
    title: "Provide Health Screenings",
    description:
      "Students receive free blood pressure and glucose checks with pathways to local Akomapa clinics for follow-up care when needed.",
  },
  {
    id: "healthy-lifestyles",
    title: "Promote Healthy Lifestyles",
    description:
      "Interactive demonstrations share practical strategies for preventing hypertension, diabetes, and mental health challenges through balanced nutrition, movement, stress management, and emotional well-being.",
  },
  {
    id: "advocate-training",
    title: "Train Young Advocates",
    description:
      "We mentor student leaders to run awareness campaigns on hypertension, diabetes, and mental health—leading peer education and championing wellness initiatives on their campuses.",
  },
  {
    id: "career-mentorship",
    title: "Offer Career Mentorship",
    description:
      "Storytelling circles expose students to careers in medicine, nursing, pharmacy, public health, and leadership while demystifying the journey ahead.",
  },
] as const;

const mentorshipBenefits = [
  {
    title: "Leadership Coaching",
    description:
      "Continued mentorship in health leadership, communication, and advocacy keeps every Young Advocate supported.",
  },
  {
    title: "Training Studios",
    description:
      "Periodic workshops dive into community engagement and prevention of hypertension, diabetes, and mental health challenges using real cases from Akomapa clinics.",
  },
  {
    title: "Student Projects",
    description:
      "Advocates design and lead school-based health campaigns, service projects, and storytelling activations.",
  },
  {
    title: "Youth Forums",
    description:
      "Invitations to leadership forums and community health days connect students to regional clinic partners.",
  },
] as const;

const mentorshipHighlights = [
  {
    label: "Mentor Circles",
    title: "Guided by University Mentors",
    description:
      "Each advocate is paired with an interprofessional mentor who blends compassion, accountability, and lived experience.",
  },
  {
    label: "Leadership in Action",
    title: "Projects that Matter",
    description:
      "Students launch wellness clubs, awareness drives, and research projects that keep momentum alive between visits.",
  },
  {
    label: "Community Connection",
    title: "Clinic-Linked Support",
    description:
      "Mentorship stays tethered to Akomapa clinics so referrals, data, and storytelling always feed back into care.",
  },
] as const;

const howItWorks = [
  {
    eyebrow: "Step 01",
    title: "Clinic Partnerships",
    description:
      "Local Akomapa clinics collaborate with nearby high schools to co-design immersive health education experiences.",
  },
  {
    eyebrow: "Step 02",
    title: "Student Facilitation",
    description:
      "Interprofessional university teams deliver interactive sessions that blend storytelling, demonstrations, and screenings for hypertension, diabetes, and mental wellness.",
  },
  {
    eyebrow: "Step 03",
    title: "Young Advocate Pathway",
    description:
      "Students who show passion join the Young Advocates track for deeper mentorship and leadership development.",
  },
  {
    eyebrow: "Step 04",
    title: "Sustained Engagement",
    description:
      "Regional clinic teams host mentorship circles, community projects, and annual leadership events to keep momentum strong.",
  },
] as const;

const impactMetrics = [
  {
    id: "students",
    eyebrow: "Health Education",
    value: 9000,
    suffix: "+",
    label: "Students Reached",
    description:
      "Educating high school students on preventing hypertension, diabetes, and mental health challenges—building lifelong health literacy.",
  },
  {
    id: "advocates",
    eyebrow: "Peer Leadership",
    value: 300,
    suffix: "+",
    label: "Youth Advocates",
    description:
      "Training peer leaders to champion healthy habits and support students around hypertension, diabetes, mental health, and stress on their campuses.",
  },
  {
    id: "partnerships",
    eyebrow: "Community Care",
    value: 6,
    suffix: "+",
    label: "Clinic Regions",
    description:
      "Linking schools to clinic teams that reinforce prevention and referrals for hypertension, diabetes, mental health, and whole-person care across regions.",
  },
  {
    id: "pipeline",
    eyebrow: "Future Leaders",
    value: 1,
    suffix: "",
    label: "Leadership Pipeline",
    description:
      "Building an early pathway into compassionate health leadership grounded in care for body and mind.",
  },
] as const;

export default function Content() {
  return (
    <>

      <ProgramDetailHero
        title="Educating. Empowering. Inspiring the Next Generation of Health Leaders."
        lead="Led by university students trained through Akomapa clinics, the Young Advocates Program brings education on hypertension, diabetes, mental health, and whole-person wellness—alongside mentorship and leadership development—directly to high schools."
        image="/gallery/gallery-pic-2.jpg"
        imageAlt="Young advocates participating in a health education session"
        ctas={[
          { href: "/partnerships", label: "Partner with Us", variant: "solid" },
          {
            href: "/get-involved",
            label: "Volunteer as a University Student",
            variant: "amber",
          },
        ]}
      />

      <EditorialBand
        tone="cream"
        marker="01"
        id="ya-about"
        aria-labelledby="ya-about-heading"
      >
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-7">
            <EditorialHeading id="ya-about-heading">
              About the Program
            </EditorialHeading>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink/80 dark:text-mist/80 md:text-lg">
              <p>
                The Young Advocates Program brings community health, mentorship,
                and leadership development directly to high schools. University
                student teams trained through Akomapa clinics facilitate
                learning, screenings, and storytelling that meet teens where they
                are.
              </p>
              <p>
                Education on hypertension, diabetes, and mental health—as key
                non-communicable concerns—helps students understand how
                lifestyle, stress, and emotional well-being shape long-term
                health outcomes.
              </p>
              <p className="font-semibold text-night dark:text-paper">
                Every session bridges education and community care—nurturing
                ethical, community-minded leaders who champion physical and
                mental well-being in their schools and neighborhoods.
              </p>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.1} className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-night/10 bg-mist dark:border-paper/15 dark:bg-ink">
              <Image
                src="/highlights/Akomapa-66.jpg"
                alt="University mentors guiding high school students"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </FadeIn>
        </div>
      </EditorialBand>

      <EditorialBand
        tone="teal"
        marker="02"
        id="ya-mission"
        aria-labelledby="ya-mission-heading"
        className="bg-teal-deep"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading
              id="ya-mission-heading"
              className="text-paper"
            >
              Our Mission
            </EditorialHeading>
            <p data-motion="words" className="mt-8 max-w-[26ch] font-heading text-[clamp(1.9rem,3.6vw,3.4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-paper dark:text-paper">
              To cultivate youth leaders who understand their power to improve
              community health, advocate for well-being, and serve as role models
              of compassion and integrity.
            </p>
          </div>
        </FadeIn>
      </EditorialBand>

      <EditorialBand
        tone="cream"
        marker="03"
        id="ya-what"
        aria-labelledby="ya-what-heading"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading id="ya-what-heading">
              What We Do
            </EditorialHeading>
            <EditorialLead className="mt-5">
              University student teams lead immersive sessions that turn
              classrooms into hubs of curiosity and leadership—where students
              learn to prevent hypertension, diabetes, and mental health
              challenges through health literacy and peer support.
            </EditorialLead>
          </div>
        </FadeIn>

        <TileGrid className="mt-12" tone="light" items={whatWeDo.map((item) => ({ title: item.title, body: item.description }))} />
      </EditorialBand>

      <EditorialBand
        tone="teal"
        marker="04"
        id="ya-mentorship"
        aria-labelledby="ya-mentorship-heading"
        className="bg-teal-deep"
      >
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <EditorialHeading
              id="ya-mentorship-heading"
              className="text-paper"
            >
              Ongoing Mentorship
            </EditorialHeading>
            <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
              Students who show enthusiasm join a long-term mentorship journey
              guided by university mentors from local Akomapa clinics—turning
              curiosity into consistent leadership, resilience, and peer support.
            </EditorialLead>

            <dl className="mt-10 border-t border-paper/25">
              {mentorshipHighlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="border-b border-paper/25 py-6"
                >
                  <dt className="font-subheading text-sm font-semibold tracking-normal text-gold-light">
                    {highlight.label}
                  </dt>
                  <dd className="mt-2">
                    <h3 className="font-heading text-lg font-medium text-paper">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/80">
                      {highlight.description}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-6">
            <TileGrid className="mt-10" tone="dark" items={mentorshipBenefits.map((benefit) => ({ title: benefit.title, body: benefit.description }))} />
          </FadeIn>
        </div>
      </EditorialBand>

      <EditorialBand
        tone="cream"
        marker="05"
        id="ya-how"
        aria-labelledby="ya-how-heading"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading id="ya-how-heading">
              How It Works
            </EditorialHeading>
            <EditorialLead className="mt-5">
              A simple, repeatable model ensures every region delivers quality
              mentorship anchored in community care.
            </EditorialLead>
          </div>
        </FadeIn>

        <TileGrid className="mt-12" tone="light" items={howItWorks.map((step) => ({ title: step.title, body: step.description, meta: step.eyebrow }))} />
      </EditorialBand>

      <EditorialBand
        tone="teal"
        marker="06"
        id="ya-impact"
        data-testid="young-advocates-impact-section"
        aria-labelledby="ya-impact-heading"
        className="bg-teal-deep"
      >
        <FadeIn>
          <div className="max-w-3xl">
            <EditorialHeading
              id="ya-impact-heading"
              className="text-paper"
            >
              Our Impact
            </EditorialHeading>
            <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
              Every classroom conversation is part of a larger movement to build
              a healthier, more compassionate generation.
            </EditorialLead>
          </div>
        </FadeIn>

        <FadeInStagger className="mt-12">
          <div
            data-testid="young-advocates-impact-grid"
            className="grid w-full max-w-[90rem] grid-cols-1 items-stretch gap-3 md:grid-cols-2 xl:grid-cols-4"
          >
            {impactMetrics.map((metric) => (
              <FadeInStaggerItem key={metric.id} direction="up" className="h-full min-w-0">
                <article
                  data-testid="young-advocates-impact-card"
                  className="flex h-full min-w-0 flex-col rounded-[1.75rem] bg-paper/[0.07] p-7 text-paper ring-1 ring-paper/10 md:p-8"
                >
                  <p className="font-subheading text-sm font-semibold tracking-normal text-teal-light">
                    {metric.eyebrow}
                  </p>
                  <div className="mt-4 space-y-3">
                    <AnimatedMetric
                      value={metric.value}
                      suffix={metric.suffix ?? ""}
                      className="font-heading text-[clamp(3rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.05em] text-gold-light"
                    />
                    <h3 className="font-heading text-2xl font-medium leading-tight text-paper md:text-[1.75rem]">
                      {metric.label}
                    </h3>
                  </div>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-paper/75">
                    {metric.description}
                  </p>
                </article>
              </FadeInStaggerItem>
            ))}
          </div>
        </FadeInStagger>
      </EditorialBand>

      <EditorialBand
        tone="cream"
        marker="07"
        id="ya-clinics"
        aria-labelledby="ya-clinics-heading"
      >
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <FadeIn direction="left" className="relative order-1 lg:order-2 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-night/10 bg-mist dark:border-paper/15 dark:bg-ink">
              <Image
                src="/highlights/Akomapa-19.jpg"
                alt="Akomapa clinic mentors supporting youth"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </FadeIn>
          <FadeIn className="order-2 lg:order-1 lg:col-span-7">
            <EditorialHeading id="ya-clinics-heading">
              Powered by Akomapa Clinics
            </EditorialHeading>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink/80 dark:text-mist/80 md:text-lg">
              <p>
                Each local Akomapa clinic leads the Young Advocates Program in
                its region. The Akomapa UCC Clinic runs the initiative across
                high schools in Cape Coast and surrounding towns, mentoring
                students to become youth health ambassadors connected to real
                community care.
              </p>
              <p>
                Partnerships between clinics, faculty mentors, and education
                authorities ensure students receive accurate information and
                compassionate guidance on hypertension, diabetes, and mental
                health—with real pathways to care that support whole-person
                well-being.
              </p>
            </div>
          </FadeIn>
        </div>
      </EditorialBand>

      <ProgramQuoteBand
        tone="teal"
        marker="08"
        id="ya-quote"
        className="bg-teal-deep"
        quote="The Akomapa Young Advocates Program believes that leadership begins with empathy. By empowering young people to care for their health and their communities, we are building a generation of changemakers with good hearts."
        attribution="Akomapa Executive Team"
        role="Founders of the Young Advocates Program"
        image="/images/team/brian-fleischer.jpeg"
        imageAlt="Akomapa Health"
      />

      <ClosingCall
        sectionId="ya-cta"
        id="ya-cta-heading"
        statement="Partner or Get Involved"
        body={<p>We welcome partnerships with schools, education authorities, and organizations dedicated to youth development and community health.</p>}
        actions={[{ label: "Partner with Us", href: "/partnerships" }, { label: "Volunteer as a Student", href: "/get-involved" }, { label: "Support the Program", href: "/donate" }]}
      />
    </>
  );
}
