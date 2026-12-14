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
 *   data-motion="fade"   FadeIn: rises into place once (data-direction, data-delay)
 *   data-motion="stagger" FadeInStagger: its [data-motion-item] children rise in sequence
 *   data-motion="draw"   an SVG's paths (pathLength="1") draw once on entry
 *   data-motion="line"   a connector rule draws from its start
 *   data-motion="tilt"   a wide photo enters tipped back in 3D and lies flat as it arrives (scrubbed)
 *   data-speed="0.15"    the frame's image drifts against the scroll (parallax); frame must clip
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

        // The care line draws once, left to right, when it comes into view (never left half-drawn).
        q("[data-motion='draw'] path:not(.pulse-trace)").forEach((path) => {
          gsap.fromTo(
            path,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              clearProps: "strokeDasharray,strokeDashoffset",
              duration: 2.4,
              ease: "power2.inOut",
              scrollTrigger: { trigger: path, start: "top 95%", toggleActions: "play none none none" },
            },
          );
        });

        // Connector lines draw from their start (top on mobile, left on desktop).
        q("[data-motion='line']").forEach((line) => {
          gsap.from(line, {
            scale: 0,
            transformOrigin: "0 0",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: line.parentElement ?? line, start: "top 85%", toggleActions: "play none none none" },
          });
        });

        // Journey: the winding path (or mobile rail) draws with scroll; each stop's dot fills when reached.
        q("[data-journey]").forEach((journey) => {
          journey.classList.add("is-journeying");
          const draw = journey.querySelector<SVGPathElement>(".journey-draw");
          const rail = journey.querySelector<HTMLElement>(".journey-rail");
          const scrub = { trigger: journey, start: "top 65%", end: "bottom 65%", scrub: 0.6 };
          if (draw) gsap.fromTo(draw, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: scrub });
          if (rail) gsap.fromTo(rail, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { ...scrub } });
          journey.querySelectorAll<HTMLElement>(".journey-stop").forEach((stop) => {
            ScrollTrigger.create({
              trigger: stop.querySelector(".journey-dot") ?? stop,
              start: "center 65%",
              end: "max",
              toggleClass: { targets: stop, className: "is-reached" },
            });
          });
        });

        // FadeIn / FadeInStagger (interior pages): a short rise into place, once, on entry.
        const offset = { up: { y: 36 }, down: { y: -36 }, left: { x: -36 }, right: { x: 36 }, none: {} } as const;
        q("[data-motion='fade']").forEach((el) => {
          const dir = (el.dataset.direction ?? "up") as keyof typeof offset;
          gsap.from(el, {
            ...(offset[dir] ?? offset.up),
            opacity: 0,
            duration: 1,
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
          });
        });
        q("[data-motion='stagger']").forEach((el) => {
          const items = el.querySelectorAll<HTMLElement>("[data-motion-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 32,
            opacity: 0,
            duration: 0.95,
            stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 86%", toggleActions: "play none none none" },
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

        q("[data-motion='rise']").forEach((el) => {
          gsap.from(el.children, {
            y: 48,
            opacity: 0,
            duration: 1.1,
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 86%", toggleActions: "play none none none" },
          });
        });

        // Interior panoramas get the same opening as homepage media frames.
        q("[data-motion='media'], .panorama:not([data-motion])").forEach((el) => {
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
            const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line", aria: "none" });
            gsap.from(split.lines, {
              yPercent: 110,
              duration: 1.25,
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
              onComplete: () => split.revert(),
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-motion='words']").forEach((el) => {
            const split = SplitText.create(el, { type: "words", wordsClass: "split-word", aria: "none" });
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
