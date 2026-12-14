import ClosingCall from "@/components/shared/ClosingCall";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { CONTACT } from "@/config/contact";

export default function GetInvolvedCTA() {
  return (
    <ClosingCall
      id="get-involved-cta-heading"
      statement="Have questions? Reach out."
      body={
        <>
          Not sure which pathway fits? We will help you find it. Or write to{" "}
          <a
            href={CONTACT.email.href}
            className="font-semibold text-gold-light underline underline-offset-4 hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {CONTACT.email.display}
          </a>
          .
        </>
      }
      actionNodes={
        <>
          <EditorialButton
            href="/contact#contact-form"
            variant="amber"
          >
            Contact Us
          </EditorialButton>
          <EditorialButton href={CONTACT.email.href} variant="outline-light" external>
            Email Us
          </EditorialButton>
        </>
      }
    />
  );
}
