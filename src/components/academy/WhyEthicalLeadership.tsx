import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { academyOverview } from "@/data/academy";

const reasons = [
  {
    title: "The Gap in Health Education",
    description:
      "Most health professional training emphasizes clinical knowledge but overlooks ethics, power analysis, and community partnership — the skills that determine whether interventions help or harm.",
  },
  {
    title: "Why Ethics and Partnership Matter",
    description:
      "Health professionals make decisions that affect communities, institutions, and public trust. Ethical leadership equips them to examine power, listen across differences, and use evidence responsibly.",
  },
  {
    title: "The Akomapa Difference",
    description:
      "The Academy combines faculty dialogue, case-based study, community practice, and mentorship — preparing leaders who build solutions with the people those solutions are intended to serve.",
  },
] as const;

export default function WhyEthicalLeadership() {
  return (
    <EditorialBand
      tone="cream"
      marker="01"
      id="why-ethical-leadership"
      aria-labelledby="why-ethical-leadership-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialEyebrow className="text-teal-deep dark:text-teal-light">
            Why It Matters
          </EditorialEyebrow>
          <EditorialHeading id="why-ethical-leadership-heading" className="mt-4">
            The Case for Ethical Leadership
          </EditorialHeading>
          <EditorialLead className="mt-5">
            {academyOverview.whyItMatters}
          </EditorialLead>
        </div>
      </FadeIn>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <FadeIn direction="up" delay={0.1} className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-night/15 bg-paper dark:border-paper/20 dark:bg-night-deep">
            <Image
              src="/highlights/Akomapa-61.jpg"
              alt="Students and faculty engaged in collaborative learning"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="lg:col-span-7">
          <ol className="border-t border-night/15 dark:border-paper/20">
            {reasons.map((reason, index) => (
              <li
                key={reason.title}
                className="grid gap-4 border-b border-night/15 py-7 sm:grid-cols-[auto_1fr] sm:gap-8 dark:border-paper/20"
              >
                <span
                  aria-hidden="true"
                  className="font-heading text-3xl font-medium tracking-[-0.06em] text-teal/55 dark:text-teal-light/65"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-medium text-night dark:text-paper">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-mist/80 md:text-base">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </FadeIn>
      </div>
    </EditorialBand>
  );
}
