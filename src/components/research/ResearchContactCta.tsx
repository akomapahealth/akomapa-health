import ClosingCall from "@/components/shared/ClosingCall";
import { CONTACT } from "@/config/contact";

export default function ResearchContactCta() {
  return (
    <ClosingCall
      id="research-contact-heading"
      statement="Questions about our research?"
      body="For collaborations or data access, write to the research team."
      actions={[
        { label: CONTACT.email.display, href: CONTACT.email.href, external: true },
        { label: "Contact page", href: "/contact" },
      ]}
    />
  );
}
