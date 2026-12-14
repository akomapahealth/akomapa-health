"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { academyTestimonials } from "@/data/academy";

export default function AcademyTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || shouldReduceMotion) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === academyTestimonials.length - 1 ? 0 : prev + 1,
      );
    }, 30000);

    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? academyTestimonials.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === academyTestimonials.length - 1 ? 0 : prev + 1,
    );
  };

  const testimonial = academyTestimonials[currentIndex];

  return (
    <EditorialBand
      tone="cream"
      id="academy-testimonials"
      aria-labelledby="academy-testimonials-heading"
      className="bg-surface-alt"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="academy-testimonials-heading">
            Voices From Our Scholars
          </EditorialHeading>
          <EditorialLead className="mt-5">
            Leadership journeys shaped by the Academy, in their own words.
          </EditorialLead>
        </div>
      </FadeIn>

      <div
        className="relative mt-14"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsPaused(false);
          }
        }}
      >
        <div
          className="border-t border-hairline pt-10 md:pt-14"
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentIndex}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: shouldReduceMotion ? 1 : 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            >
              <blockquote className="max-w-[30ch] font-heading text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-fg">
                <span className="sr-only">Quote from {testimonial.name}: </span>
                &quot;{testimonial.quote}&quot;
              </blockquote>

              <footer className="mt-10 flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-mist dark:bg-ink">
                  <Image
                    src={testimonial.image}
                    alt=""
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <cite className="not-italic font-heading text-lg font-medium text-night dark:text-paper">
                    {testimonial.name}
                  </cite>
                  <p className="text-sm text-teal dark:text-teal-light">
                    {testimonial.title}
                  </p>
                </div>
              </footer>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {academyTestimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === currentIndex}
                onClick={() => setCurrentIndex(index)}
                className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 ${
                  index === currentIndex
                    ? "text-teal dark:text-teal-light"
                    : "text-teal/40 dark:text-teal-light/40"
                }`}
                aria-label={`Show testimonial ${index + 1} from ${item.name}`}
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 w-2.5 rounded-full ${
                    index === currentIndex
                      ? "bg-current"
                      : "bg-current opacity-50"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePrevious}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 text-fg transition-[background-color,color,border-color,transform] hover:border-teal-deep hover:bg-teal-deep hover:text-paper active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:hover:bg-teal-light dark:hover:text-night"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 text-fg transition-[background-color,color,border-color,transform] hover:border-teal-deep hover:bg-teal-deep hover:text-paper active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:hover:bg-teal-light dark:hover:text-night"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </EditorialBand>
  );
}
