import {
  FadeIn,
  FadeInStagger,
  FadeInStaggerItem,
} from "@/components/animations";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { ncdFutureVisionContent } from "@/data/ncd-impact";

const metricDividerClasses = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t lg:border-l lg:border-t-0",
  "border-t sm:border-l lg:border-l",
  "border-t lg:border-l",
] as const;

export default function NCDFutureVision() {
  return (
    <EditorialBand
      tone="teal"
      marker="06"
      id="ncd-future-vision"
      aria-labelledby="ncd-future-heading"
      className="bg-teal-deep"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="ncd-future-heading" className="text-paper">
            {ncdFutureVisionContent.heading}
          </EditorialHeading>
          <p className="mt-2 font-subheading text-sm font-semibold tracking-normal text-paper/65">
            Future targets — not yet achieved
          </p>
          <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
            {ncdFutureVisionContent.description}
          </EditorialLead>
        </div>
      </FadeIn>

      <FadeInStagger className="mt-12" staggerDelay={0.08}>
        <dl
          data-ncd-future-targets
          className="grid border-y border-paper/25 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ncdFutureVisionContent.targets.map((target, index) => (
            <FadeInStaggerItem
              key={target.label}
              direction="up"
              className={`flex min-h-40 flex-col justify-between border-paper/25 px-1 py-7 sm:px-6 ${metricDividerClasses[index]}`}
            >
              <dt className="font-subheading text-sm font-semibold tracking-normal text-paper/70">
                {target.label}
              </dt>
              <dd className="mt-4">
                <p className="font-subheading text-xs font-semibold tracking-normal text-gold-light/90">
                  Target by {target.futureYear}
                </p>
                <p className="mt-2 font-heading text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.04em] text-gold-light">
                  {target.futureValue}
                </p>
              </dd>
            </FadeInStaggerItem>
          ))}
        </dl>
      </FadeInStagger>

      <FadeIn direction="up" delay={0.15}>
        <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
          {ncdFutureVisionContent.ctas.map((cta) => (
            <EditorialButton
              key={cta.label}
              href={cta.href}
              variant={cta.variant === "amber" ? "amber" : "outline-light"}
            >
              {cta.label}
            </EditorialButton>
          ))}
        </div>
      </FadeIn>
    </EditorialBand>
  );
}
