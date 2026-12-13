import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialButton,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { CONTACT } from "@/config/contact";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";

export default function GetInvolvedCTA() {
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="get-involved-cta-heading"
      className="border-t border-paper/15 bg-teal-deep"
    >
      <FadeIn className="mx-auto max-w-3xl text-center">
        <EditorialEyebrow tone="gold" className="text-gold-light">
          Still deciding?
        </EditorialEyebrow>
        <EditorialHeading
          id="get-involved-cta-heading"
          className="mt-4 text-paper"
        >
          Have questions? Reach out.
        </EditorialHeading>
        <EditorialLead className="mx-auto mt-6 max-w-2xl text-paper/85 dark:text-paper/85">
          Not sure which pathway fits you best? We&apos;re happy to help you
          find the right way to get involved with Akomapa.
        </EditorialLead>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <OpenIntakeCta
            request={{
              formType: "get_involved",
              pathway: "other",
              contextId: "undecided",
            }}
            variant="amber"
          >
            Contact Us
          </OpenIntakeCta>
          <EditorialButton
            href={CONTACT.email.href}
            variant="outline-light"
            external
          >
            Email Us
          </EditorialButton>
        </div>

        <p className="mt-6 text-sm text-paper/75">
          Or email us directly at{" "}
          <a
            href={CONTACT.email.href}
            className="inline-flex min-h-11 items-center font-semibold text-gold-light underline-offset-4 transition-colors hover:text-paper hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-teal-deep"
          >
            {CONTACT.email.display}
          </a>
        </p>
      </FadeIn>
    </EditorialBand>
  );
}
