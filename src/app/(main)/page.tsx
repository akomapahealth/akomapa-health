import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import { buildPageMetadata, buildWebPageJsonLd, serializeJsonLd } from "@/lib/seo";

import ChallengeSection from "@/components/home/ChallengeSection";
import WhyAkomapaSection from "@/components/home/WhyAkomapaSection";
import BuiltOnEvidenceSection from "@/components/home/BuiltOnEvidenceSection";
import OurModelSection from "@/components/home/OurModelSection";
import AkomapaMeaningSection from "@/components/home/AkomapaMeaningSection";
import TransformationalImpactSection from "@/components/home/TransformationalImpactSection";
import VisionSection from "@/components/home/VisionSection";
import StoriesOfImpactSection from "@/components/home/StoriesOfImpactSection";
import PartnersSection from "@/components/home/PartnersSection";
import JoinTheMovementSection from "@/components/home/JoinTheMovementSection";

export const metadata: Metadata = buildPageMetadata("/");

export default function Home() {
  return (
    <div className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildWebPageJsonLd("/")) }} />
      <HeroSection />
      <ChallengeSection />
      <WhyAkomapaSection />
      <TransformationalImpactSection />
      <BuiltOnEvidenceSection />
      <OurModelSection />
      <AkomapaMeaningSection />
      <VisionSection />
      <StoriesOfImpactSection />
      <PartnersSection />
      <JoinTheMovementSection />
    </div>
  );
}
