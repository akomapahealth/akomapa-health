"use client";

import {
  GraduationCap,
  Stethoscope,
  FlaskConical,
  HandCoins,
  Users,
} from "lucide-react";
import ClosingCall from "@/components/shared/ClosingCall";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { becomePartnerContent } from "@/data/partnerships";
import type { LucideIcon } from "lucide-react";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Stethoscope,
  FlaskConical,
  HandCoins,
  Users,
};

const ctaVariantMap = {
  amber: "amber",
  teal: "outline-light",
} as const;

export default function BecomePartnerCTA() {
  return (
    <ClosingCall
      sectionId="become-a-partner"
      id="become-partner-heading"
      statement={becomePartnerContent.heading}
      body={
        <>
          <p>{becomePartnerContent.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {becomePartnerContent.partnershipTypes.map((type) => {
              const Icon = iconMap[type.icon];
              return (
                <li
                  key={type.label}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-paper/25 px-4 py-2 text-sm font-medium text-paper"
                >
                  {Icon ? <Icon className="h-4 w-4 text-gold-light" aria-hidden="true" /> : null}
                  {type.label}
                </li>
              );
            })}
          </ul>
        </>
      }
      actionNodes={becomePartnerContent.ctas.map((cta) =>
        cta.label === "Get in Touch" ? (
          <OpenIntakeCta
            key={cta.label}
            request={{ formType: "partnership_request", contextId: "partnerships-page" }}
            variant="amber"
          >
            {cta.label}
          </OpenIntakeCta>
        ) : (
          <EditorialButton key={cta.label} href={cta.href} variant={ctaVariantMap[cta.variant]}>
            {cta.label}
          </EditorialButton>
        ),
      )}
    />
  );
}
