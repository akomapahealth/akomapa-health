import { uccPhoto } from "@/data/outreach";
import Image from "@/components/common/Image";
import { EditorialBand, EditorialHeading } from "@/components/shared/EditorialPrimitives";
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
    <EditorialBand tone="cream" id="why-ethical-leadership" aria-labelledby="why-ethical-leadership-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <EditorialHeading id="why-ethical-leadership-heading">The Case for Ethical Leadership</EditorialHeading>
          <div data-motion="media" className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-surface-alt">
            <Image
              src={uccPhoto(2)}
              alt="Akomapa volunteers listening during an outreach briefing"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-2">
          <p data-motion="words" className="font-heading text-[clamp(1.5rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.022em] text-fg">
            {academyOverview.whyItMatters}
          </p>
          <ol className="mt-12 border-t border-hairline">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-b border-hairline py-8">
                <h3 className="font-heading text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-tight tracking-[-0.025em] text-fg">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-fg-muted md:text-lg">{reason.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </EditorialBand>
  );
}
