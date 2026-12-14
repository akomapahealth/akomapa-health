"use client";

import ImmersionGoogleFormButton from "@/components/immersion/ImmersionGoogleFormButton";
import ClosingCall from "@/components/shared/ClosingCall";
import { IMMERSION_INTEREST_COPY } from "@/lib/immersion-interest";

export default function ImmersionAlertSection() {
  return (
    <div data-immersion-alert-section>
      <ClosingCall
        id="immersion-alert-title"
        statement={IMMERSION_INTEREST_COPY.section.heading}
        body={
          <>
            <p>{IMMERSION_INTEREST_COPY.section.body}</p>
            <p className="mt-4 text-sm text-paper/70">{IMMERSION_INTEREST_COPY.section.reassurance}</p>
          </>
        }
        actionNodes={<ImmersionGoogleFormButton form="application" variant="amber" />}
      />
    </div>
  );
}
