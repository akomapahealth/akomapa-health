"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/motion/gsap";

let lenis: Lenis | null = null;

/** Smooth wheel scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger reads the same frame. */
export default function SmoothScroll() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const media = window.matchMedia(MOTION_OK);
    // Touch keeps native momentum; Lenis only smooths wheel/trackpad input.
    if (!media.matches) return;

    const instance = new Lenis({
      // Low lerp = long, soft glide per wheel step; multiplier slightly under 1 slows travel.
      lerp: 0.072,
      wheelMultiplier: 0.88,
      touchMultiplier: 1,
      anchors: { offset: -112 },
      // Dialogs, menus and scrollable panels keep their own native scrolling.
      prevent: (node) =>
        node.closest?.("[role='dialog'], dialog, [data-radix-scroll-area-viewport], [data-lenis-prevent]") !== null,
    });
    lenis = instance;
    document.documentElement.classList.add("lenis-on");

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Scroll locks (Radix dialogs set data-scroll-locked; the field viewer locks <html>) pause Lenis.
    const syncLock = () => {
      const locked =
        document.body.hasAttribute("data-scroll-locked") ||
        getComputedStyle(document.documentElement).overflow === "hidden";
      if (locked) instance.stop();
      else instance.start();
    };
    const observer = new MutationObserver(syncLock);
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked", "style"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });

    const stopOnReduce = () => !media.matches && instance.destroy();
    media.addEventListener("change", stopOnReduce);

    return () => {
      media.removeEventListener("change", stopOnReduce);
      observer.disconnect();
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
      document.documentElement.classList.remove("lenis-on");
    };
  }, []);

  // A client navigation starts at the top unless it targets an anchor. Never on first load:
  // the reader (or scroll restoration) may already have moved before hydration.
  useEffect(() => {
    if (pathname !== previousPath.current && !window.location.hash) {
      lenis?.scrollTo(0, { immediate: true, force: true });
    }
    previousPath.current = pathname;
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
