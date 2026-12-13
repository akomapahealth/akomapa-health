"use client";

import { FadeIn } from "@/components/animations";
import OpenImmersionInterestCta from "@/components/immersion/OpenImmersionInterestCta";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";

export default function ApplySection() {
  return (
    <EditorialBand
      tone="teal"
      marker="06"
      id="apply"
      aria-labelledby="apply-heading"
      className="border-t border-paper/15 bg-teal-deep"
    >
      <FadeIn>
        <div className="mx-auto max-w-3xl text-center">
          <EditorialHeading
            id="apply-heading"
            className="text-paper md:text-[2.6rem]"
          >
            Ready to Lead With Purpose?
          </EditorialHeading>
          <EditorialLead className="mx-auto mt-6 max-w-2xl text-paper/85 dark:text-paper/85">
            The Akomapa Academy welcomes students and emerging health
            professionals who are committed to ethical leadership, community
            partnership, and creating lasting change in global health.
          </EditorialLead>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <OpenImmersionInterestCta variant="amber">
              Apply to the Academy
            </OpenImmersionInterestCta>
            <EditorialButton href="/get-involved" variant="outline-light">
              Other Ways to Get Involved
            </EditorialButton>
          </div>
        </div>
      </FadeIn>
    </EditorialBand>
  );
}
