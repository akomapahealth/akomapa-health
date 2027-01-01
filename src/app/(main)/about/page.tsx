import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import OrganizationalTimeline from "@/components/about/OrganizationalTimeline";
import WhatWeDoSection from "@/components/about/WhatWeDoSection";
import ExploreMoreSection from "@/components/about/ExploreMoreSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/about");

export default function AboutPage() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <AboutHero />
      <MissionVisionSection />
      <OrganizationalTimeline />
      <WhatWeDoSection />
      <ExploreMoreSection />
    </div>
  );
}
