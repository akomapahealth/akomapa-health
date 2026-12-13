"use client";

import { useRef } from "react";
import Image from "@/components/common/Image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion/gsap";
import type { CareGapMetric } from "@/components/home/ChallengeSection";

type Props = {
  metrics: readonly CareGapMetric[];
  images: readonly { src: string; position?: string }[];
};

/**
 * Scrollytelling for the care gap: the stage pins and one figure at a time takes it,
 * while the photograph beside it is wiped over by the next. Server markup (and reduced
 * motion) is the plain two-column list; GSAP adds `is-sequenced` only when it runs.
 */
export default function GapSequence({ metrics, images }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 64rem) and (min-height: 40rem)`, () => {
        el.classList.add("is-sequenced");
        const facts = gsap.utils.toArray<HTMLElement>(".gap-fact", el);
        const photos = gsap.utils.toArray<HTMLElement>(".gap-photo-layer", el);
        const ticks = gsap.utils.toArray<HTMLElement>(".gap-tick", el);

        gsap.set(facts.slice(1), { opacity: 0, yPercent: 40 });
        gsap.set(photos.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(ticks[0], { "--tick": 1 });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut", duration: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${window.innerHeight * (facts.length - 0.4)}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        facts.forEach((fact, i) => {
          if (i === 0) return;
          const at = i - 0.5;
          tl.to(facts[i - 1], { opacity: 0, yPercent: -30, duration: 0.45, ease: "power2.in" }, at)
            .to(fact, { opacity: 1, yPercent: 0, duration: 0.55, ease: "power3.out" }, at + 0.45)
            .to(photos[Math.min(i, photos.length - 1)], { clipPath: "inset(0% 0% 0% 0%)" }, at)
            .to(photos[Math.min(i - 1, photos.length - 1)].querySelector("img"), { scale: 1.12, yPercent: -6 }, at)
            .to(ticks[i], { "--tick": 1 }, at);
        });
        tl.to({}, { duration: 0.4 });

        return () => el.classList.remove("is-sequenced");
      });
      return () => mm.revert();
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
              <div key={metric.value} className="gap-fact" data-kind={metric.kind ?? "figure"}>
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>
          <div className="gap-ticks" aria-hidden="true">
            {metrics.map((metric) => (
              <span key={metric.value} className="gap-tick" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
