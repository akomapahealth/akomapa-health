"use client";

import OpenImmersionInterestCta from "@/components/immersion/OpenImmersionInterestCta";
import ClosingCall from "@/components/shared/ClosingCall";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";

export default function ApplySection() {
  return (
    <ClosingCall
      id="apply-heading"
      sectionId="apply"
      statement="Ready to lead with purpose?"
      body="The Academy welcomes students and emerging health professionals committed to ethical leadership and lasting change."
      actionNodes={
        <>
          <OpenImmersionInterestCta variant="amber">Apply to the Academy</OpenImmersionInterestCta>
          <EditorialButton href="/get-involved" variant="outline-light">
            Other Ways to Get Involved
          </EditorialButton>
        </>
      }
    />
  );
}
