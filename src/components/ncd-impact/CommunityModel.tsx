import type { CSSProperties } from "react";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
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
          <EditorialHeading id="community-model-heading">
            {communityModelContent.heading}
          </EditorialHeading>
          <EditorialLead className="mt-5">
            {communityModelContent.description}
          </EditorialLead>
        </div>
      </FadeIn>

      {/* Staircase: each stage builds on the one before, so the tiles step upward. */}
      <ol
        data-ncd-community-model
        data-motion="stagger"
        className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-5 lg:items-end"
      >
        {stages.map((stage, index) => (
          <li
            key={stage.id}
            data-motion-item
            style={{ "--step": index } as CSSProperties}
            className={`care-step relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:p-7 ${
              index === stages.length - 1 ? "bg-teal-deep text-paper" : "bg-surface-alt text-fg"
            }`}
          >
            <span
              aria-hidden="true"
              className={`font-heading text-[3.25rem] font-medium leading-none tracking-[-0.06em] ${
                index === stages.length - 1 ? "text-gold-light" : "text-teal-deep/25 dark:text-teal-light/30"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="mt-10">
              <h3 className="font-heading text-2xl font-medium leading-tight tracking-[-0.025em]">{stage.title}</h3>
              <p
                className={`mt-2 font-subheading text-sm font-semibold tracking-normal ${
                  index === stages.length - 1 ? "text-gold-light" : "text-teal-deep dark:text-teal-light"
                }`}
              >
                {stage.who}
              </p>
              <p className={`mt-3 text-sm leading-relaxed ${index === stages.length - 1 ? "text-paper/80" : "text-fg-muted"}`}>
                {stage.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
