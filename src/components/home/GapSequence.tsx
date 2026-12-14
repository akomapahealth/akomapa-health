"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion/gsap";
import Image from "@/components/common/Image";
import type { CareGapMetric } from "@/components/home/ChallengeSection";

type Props = {
  metrics: readonly CareGapMetric[];
  images: readonly { src: string; position?: string }[];
};

export default function GapSequence({ metrics, images }: Props) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const media = gsap.matchMedia();
      media.add(
        MOTION_OK + " and (min-width: 64rem) and (min-height: 40rem)",
        () => {
          const rows = gsap.utils.toArray<HTMLElement>(".gap-fact", section);
          const layers = gsap.utils.toArray<HTMLElement>(
            ".gap-photo-layer",
            section,
          );
          // Complete each wipe even when the reader stops scrolling mid-transition.
          layers.slice(1).forEach((layer, i) => {
            gsap.fromTo(
              layer,
              { clipPath: "inset(100% 0 0)" },
              {
                clipPath: "inset(0% 0 0)",
                duration: 0.72,
                ease: "power3.inOut",
                scrollTrigger: {
                  trigger: rows[i + 1],
                  start: "top 50%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          });
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="gap-sequence">
      <div className="gap-stage">
        <div className="gap-media" aria-hidden="true">
          {images.map((image) => (
            <div key={image.src} className="gap-photo-layer">
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 44vw, 90vw"
                className="object-cover"
                style={{ objectPosition: image.position ?? "center" }}
              />
            </div>
          ))}
        </div>
        <div className="gap-copy">
          <dl className="gap-facts">
            {metrics.map((metric) => (
              <div
                key={metric.value}
                className="gap-fact"
                data-kind={metric.kind ?? "figure"}
              >
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
