"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/motion/gsap";

/**
 * Site-wide scroll choreography, opted into with markup so server components stay server components:
 *
 *   data-motion="lines"  headline lines rise out of a mask (split after webfonts load, unsplit after)
 *   data-motion="words"  statement words brighten as the reader scrolls through them (scrubbed)
 *   data-motion="rise"   direct children rise in sequence
 *   data-motion="media"  a photo frame opens from an inset and the image settles from a zoom
 *   data-motion="reveal-under"  contents drift up from beneath the previous section (footer)
 *   data-motion="tilt"   a wide photo enters tipped back in 3D and lies flat as it arrives (scrubbed)
 *   data-speed="0.15"    the frame's image drifts against the scroll (parallax); frame must clip
 *   media frames also shear slightly with scroll velocity and settle when scrolling stops
 *
 * Everything is skipped under prefers-reduced-motion; the server markup is the finished state.
 */
export default function ScrollDirector() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

        // Chart bars grow from the left to their rendered width.
        q(".comparison-bar").forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
          });
        });

        // Stacked story panels: as the next panel covers one, it sinks back and dims.
        q("[data-story-stack]").forEach((stack) => {
          const cards = gsap.utils.toArray<HTMLElement>(".story-card", stack);
          cards.slice(0, -1).forEach((card, i) => {
            gsap.to(card, {
              scale: 0.92,
              filter: "brightness(0.55)",
              ease: "none",
              scrollTrigger: {
                trigger: cards[i + 1],
                start: "top bottom",
                end: "top 6rem",
                scrub: true,
              },
            });
          });
        });

        // Container tilt: the frame tips back in perspective, then lies flat by mid-viewport.
        q("[data-motion='tilt']").forEach((el) => {
          gsap.fromTo(
            el,
            { rotateX: 26, scale: 0.8, yPercent: 8, borderRadius: "3rem", transformPerspective: 1400, transformOrigin: "50% 100%" },
            {
              rotateX: 0,
              scale: 1,
              yPercent: 0,
              borderRadius: "0rem",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 18%", scrub: 0.4 },
            },
          );
        });

        // Inertia: photo frames shear with scroll velocity, then ease back when scrolling stops.
        const sheared = q("[data-motion='media'], .story-card, .panorama");
        if (sheared.length) {
          const setSkew = gsap.quickSetter(sheared, "skewY", "deg");
          const clampSkew = gsap.utils.clamp(-3, 3);
          const proxy = { skew: 0 };
          ScrollTrigger.create({
            onUpdate: (self) => {
              const skew = clampSkew(self.getVelocity() / -450);
              if (Math.abs(skew) > Math.abs(proxy.skew)) {
                proxy.skew = skew;
                gsap.to(proxy, {
                  skew: 0,
                  duration: 0.9,
                  ease: "power3",
                  overwrite: true,
                  onUpdate: () => setSkew(proxy.skew),
                });
              }
            },
          });
        }

        q("[data-motion='rise']").forEach((el) => {
          gsap.from(el.children, {
            y: 48,
            opacity: 0,
            duration: 1.1,
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 86%", toggleActions: "play none none none" },
          });
        });

        q("[data-motion='media']").forEach((el) => {
          const img = el.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" } });
          tl.fromTo(
            el,
            { clipPath: "inset(14% 10% 0% 10% round 2.5rem)" },
            { clipPath: "inset(0% 0% 0% 0% round 0rem)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
          );
          if (img) tl.from(img, { scale: 1.28, duration: 1.8, ease: "expo.out" }, 0);
        });

        // The footer's contents travel up slower than the page, as if revealed from beneath it.
        q("[data-motion='reveal-under']").forEach((el) => {
          gsap.from(el.firstElementChild, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true },
          });
        });

        q("[data-speed]").forEach((frame) => {
          const target = frame.querySelector("img") ?? frame;
          const speed = Number(frame.dataset.speed) || 0.15;
          gsap.fromTo(
            target,
            { yPercent: -speed * 50, scale: 1 + speed },
            {
              yPercent: speed * 50,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });

      // Text splits wait for the webfonts so line breaks are final. Line splits revert once
      // revealed, so later resizes reflow as plain text; word splits are inline and reflow anyway.
      let cancelled = false;
      let splitMedia: gsap.MatchMedia | undefined;
      (document.fonts?.ready ?? Promise.resolve()).then(() => {
        if (cancelled) return;
        splitMedia = gsap.matchMedia();
        splitMedia.add(MOTION_OK, () => {
          gsap.utils.toArray<HTMLElement>("[data-motion='lines']").forEach((el) => {
            const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
            gsap.from(split.lines, {
              yPercent: 110,
              duration: 1.25,
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
              onComplete: () => split.revert(),
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-motion='words']").forEach((el) => {
            const split = SplitText.create(el, { type: "words", wordsClass: "split-word" });
            gsap.fromTo(
              split.words,
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: 0.6 },
              },
            );
          });
        });
        ScrollTrigger.refresh();
      });

      // Late images change section heights; recompute trigger positions once they land.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      return () => {
        cancelled = true;
        window.removeEventListener("load", refresh);
        splitMedia?.revert();
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
