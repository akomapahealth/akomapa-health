"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { getInvolvedFaqs } from "@/data/get-involved";
import { cn } from "@/lib/utils";

export default function GetInvolvedFAQ() {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <EditorialBand
      tone="cream"
      aria-labelledby="get-involved-faq-heading"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <FadeIn className="lg:col-span-4">
        <EditorialHeading id="get-involved-faq-heading">
          Questions, answered
        </EditorialHeading>
        <EditorialLead className="mt-5">
          Time commitment, eligibility and how to start.
        </EditorialLead>
      </FadeIn>

      <div className="border-t border-hairline lg:col-span-8">
        {getInvolvedFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          const panelId = `${baseId}-panel-${faq.id}`;
          const buttonId = `${baseId}-button-${faq.id}`;

          return (
            <div
              key={faq.id}
              className="border-b border-hairline"
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() =>
                    setOpenId((current) => (current === faq.id ? null : faq.id))
                  }
                  className="group flex min-h-16 w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="font-heading text-xl font-medium tracking-[-0.02em] text-fg transition-colors group-hover:text-teal-deep sm:text-2xl dark:group-hover:text-teal-light">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-fg/20 transition-[transform,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                      isOpen && "rotate-45 border-teal-deep bg-teal-deep text-paper",
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              </h3>

              {/*
                CSS grid 0fr→1fr animates height without measuring content,
                which avoids the layout flicker that instant show/hide caused.
              */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.25,0.4,0.25,1)] motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <p
                    className={cn(
                      "max-w-[62ch] pb-7 pr-16 text-base leading-relaxed text-fg-muted transition-opacity duration-300 ease-out motion-reduce:transition-none md:text-lg",
                      isOpen ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {faq.answer}
                    {faq.id === "how-to-start" && (
                      <>{" "}<Link href="/contact#contact-form" className="font-semibold underline underline-offset-4">Contact us</Link> and we’ll help you choose.</>
                    )}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </EditorialBand>
  );
}
