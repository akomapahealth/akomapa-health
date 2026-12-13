"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SkipToMainContent from "@/components/layout/SkipToMainContent";
import { RouteNotFoundState } from "@/components/shared/RouteBoundaryPrimitives";

// Lottie ships ~30kB of runtime. Defer it so a hard-404 doesn't pay the cost
// upfront from any other route's chunk graph.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function NotFound() {
  const [animationData, setAnimationData] = useState<unknown>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setAnimationData(null);
      return;
    }

    let cancelled = false;

    fetch("/Error 404.json")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          setAnimationData(data);
        }
      })
      .catch((err) => console.error("Failed to load animation:", err));

    return () => {
      cancelled = true;
    };
  }, [shouldReduceMotion]);

  // Only the loaded animation earns space; reduced motion and loading show no
  // empty placeholder frame.
  const media =
    shouldReduceMotion !== true && animationData !== null ? (
      <div className="mx-auto max-w-sm" aria-hidden="true">
        <Lottie
          animationData={animationData as object}
          loop
          className="h-auto w-full"
          aria-hidden="true"
        />
      </div>
    ) : null;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-fg">
      <SkipToMainContent />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center px-4 py-16 outline-none sm:px-6 sm:py-24"
      >
        <RouteNotFoundState media={media} />
      </main>
      <Footer />
    </div>
  );
}
