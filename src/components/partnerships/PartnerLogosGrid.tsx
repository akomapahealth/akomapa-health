"use client";

import NextImage from "next/image";
import Link from "next/link";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import { allPartnerLogos } from "@/data/partnerships";

export default function PartnerLogosGrid() {
  return (
    <EditorialBand
      tone="white"
      aria-labelledby="partner-logos-heading"
    >
      <SectionIntro
        id="partner-logos-heading"
        title="Partners & Collaborators"
        lead={`${allPartnerLogos.length} institutions and organizations advancing global health equity with us.`}
        className="mb-14"
      />

      <FadeInStagger
        className="grid grid-cols-2 overflow-hidden rounded-[1.75rem] border border-hairline bg-hairline [gap:1px] sm:grid-cols-3 lg:grid-cols-4"
        staggerDelay={0.05}
      >
        {allPartnerLogos.map((partner) => {
          const inner = (
            <div className="group flex h-32 items-center justify-center bg-white p-6 transition-colors sm:h-40">
              <div className="relative h-14 w-full sm:h-16">
                <NextImage
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  fill
                  sizes="(min-width: 1024px) 180px, (min-width: 768px) 160px, 140px"
                  className="object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
            </div>
          );

          return (
            <FadeInStaggerItem key={partner.name} direction="up" className="bg-white">
              {partner.url ? (
                <Link
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${partner.name}`}
                  className="block min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
                >
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </FadeInStaggerItem>
          );
        })}
        {/* Blank cells complete the last row: 12 divides evenly at 2, 3 and 4 columns. */}
        {Array.from({ length: (12 - (allPartnerLogos.length % 12)) % 12 }, (_, i) => (
          <div key={`fill-${i}`} aria-hidden="true" className="bg-white" />
        ))}
      </FadeInStagger>
    </EditorialBand>
  );
}
