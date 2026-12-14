"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion/gsap";

/**
 * Set a YouTube/Vimeo URL to enable a "Watch video" control that opens
 * HeroVideoModal. Leave null to keep the static image hero.
 */
export const HERO_BACKGROUND_VIDEO_URL: string | null = null;

const HeroVideoModal = dynamic(() => import("@/components/home/HeroVideoModal"), {
  ssr: false,
});

/**
 * Small client island for hero analytics (+ optional video).
 * LCP image and copy stay in the Server Component hero path.
 */
export default function HeroInteractive() {
  const [videoOpen, setVideoOpen] = useState(false);
  const hasHeroVideo = Boolean(HERO_BACKGROUND_VIDEO_URL);

  useEffect(() => {
    trackEvent({
      name: "hero_slide_view",
      slide_id: "brand-intro",
      slide_index: 0,
    });
  }, []);

  // Scroll recede: the full-bleed opening settles into an inset card as the evidence begins.
  useGSAP(() => {
    const stage = document.querySelector<HTMLElement>(".home-opening .opening-stage");
    if (!stage) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stage, start: "top top", end: "bottom top", scrub: true },
        })
        .fromTo(
          stage,
          { clipPath: "inset(0% 0% 0% 0% round 0rem)" },
          { clipPath: "inset(0% 3% 7% 3% round 2.25rem)" },
          0,
        )
        .to(stage.querySelector(".opening-photo"), { yPercent: 18 }, 0)
        .to(stage.querySelector(".opening-composition"), { yPercent: -14, opacity: 0.25 }, 0);
    });
    return () => mm.revert();
  });

  return (
    <>
      {hasHeroVideo && (
        <div className="absolute bottom-28 left-4 z-20 sm:left-6 md:bottom-24 md:left-8">
          <Button
            type="button"
            size="lg"
            onClick={() => setVideoOpen(true)}
            className="rounded-full bg-paper text-teal-deep hover:bg-white"
            aria-label="Watch hero background video"
          >
            <Play className="mr-2 h-5 w-5" aria-hidden="true" />
            Watch video
          </Button>
        </div>
      )}

      {hasHeroVideo && (
        <HeroVideoModal
          open={videoOpen}
          videoUrl={HERO_BACKGROUND_VIDEO_URL}
          title="Akomapa hero video"
          onOpenChange={setVideoOpen}
        />
      )}
    </>
  );
}
