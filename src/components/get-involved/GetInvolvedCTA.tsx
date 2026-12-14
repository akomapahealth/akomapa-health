import ClosingCall from "@/components/shared/ClosingCall";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { CONTACT } from "@/config/contact";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";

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
          <OpenIntakeCta
            request={{ formType: "get_involved", pathway: "other", contextId: "undecided" }}
            variant="amber"
          >
            Contact Us
          </OpenIntakeCta>
          <EditorialButton href={CONTACT.email.href} variant="outline-light" external>
            Email Us
          </EditorialButton>
        </>
      }
    />
  );
}
