import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { communityModelContent } from "@/data/ncd-impact";

export default function CommunityModel() {
  const { stages } = communityModelContent;

  return (
    <EditorialBand
      tone="cream"
      marker="03"
      id="community-model"
      aria-labelledby="community-model-heading"
      className="scroll-mt-20"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialEyebrow>{communityModelContent.eyebrow}</EditorialEyebrow>
          <EditorialHeading id="community-model-heading" className="mt-4">
            {communityModelContent.heading}
          </EditorialHeading>
          <EditorialLead className="mt-5">
            {communityModelContent.description}
          </EditorialLead>
        </div>
      </FadeIn>

      <ol
        data-ncd-community-model
        className="mt-14 space-y-0 border-t border-night/15 dark:border-paper/20"
      >
        {stages.map((stage, index) => (
          <li
            key={stage.id}
            className="border-b border-night/15 py-8 dark:border-paper/20 lg:py-10"
          >
            <FadeIn>
              <div className="grid gap-4 sm:grid-cols-[5rem_1fr] sm:gap-8">
                <span
                  aria-hidden="true"
                  className="font-heading text-3xl font-medium tracking-tight text-teal/55 dark:text-teal-light/65"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-medium text-night dark:text-paper md:text-xl">
                    {stage.title}
                  </h3>
                  <p className="mt-1 font-subheading text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
                    {stage.who}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75 dark:text-mist/75 md:text-base">
                    {stage.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
