"use client";

import { useState } from "react";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import HubEmptyState from "@/components/community-hubs/HubEmptyState";
import StoriesCarouselDialog from "@/components/community-hubs/StoriesCarouselDialog";
import {
  EditorialBand,
  EditorialHeading,
} from "@/components/shared/EditorialPrimitives";
import type { Story } from "@/lib/types";

type EmptyState = {
  title: string;
  description: string;
  cta: { label: string; href: string };
};

type StoriesSectionProps = {
  title: string;
  stories?: Story[];
  emptyState: EmptyState;
  sectionId: string;
  tone?: "cream" | "teal";
};

export default function StoriesSection({
  title,
  stories = [],
  emptyState,
  sectionId,
  tone = "cream",
}: StoriesSectionProps) {
  const hasStories = stories.length > 0;
  const headingId = `${sectionId}-heading`;
  const isTeal = tone === "teal";
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <EditorialBand
      tone={isTeal ? "onyx" : "cream"}
      id={sectionId}
      aria-labelledby={headingId}
      className={isTeal ? "bg-teal-deep" : undefined}
    >
      <FadeIn>
        <EditorialHeading id={headingId}>{title}</EditorialHeading>
      </FadeIn>

      {hasStories ? (
        <FadeInStagger
          className={`mt-12 grid gap-0 border-t md:grid-cols-2 lg:grid-cols-3 ${
            isTeal
              ? "border-paper/20"
              : "border-night/15 dark:border-paper/20"
          }`}
        >
          {stories.map((story, index) => (
            <FadeInStaggerItem key={story.id} direction="up">
              <article
                data-story-id={story.id}
                className={`flex h-full flex-col border-b px-1 py-7 md:border-r md:px-6 md:last:border-r-0 ${
                  isTeal
                    ? "border-paper/20"
                    : "border-night/15 dark:border-paper/20"
                }`}
              >
                <p
                  className={`font-subheading text-sm font-semibold tracking-normal ${
                    isTeal
                      ? "text-gold-light"
                      : "text-teal dark:text-teal-light"
                  }`}
                >
                  {story.role}
                </p>
                <h3
                  className={`mt-3 font-heading text-xl font-medium ${
                    isTeal
                      ? "text-paper"
                      : "text-night dark:text-paper"
                  }`}
                >
                  {story.title}
                </h3>
                <p
                  className={`mt-3 flex-1 text-sm leading-relaxed ${
                    isTeal
                      ? "text-paper/80"
                      : "text-ink/80 dark:text-mist/80"
                  }`}
                >
                  {story.excerpt}
                </p>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                  <p
                    className={`text-sm font-medium ${
                      isTeal
                        ? "text-paper"
                        : "text-ink dark:text-mist"
                    }`}
                  >
                    — {story.author}
                  </p>
                  <button
                    type="button"
                    data-testid={`story-read-more-${story.id}`}
                    data-story-read-more={story.id}
                    onClick={() => setOpenIndex(index)}
                    aria-haspopup="dialog"
                    className={`inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      isTeal
                        ? "border-paper text-paper hover:bg-paper hover:text-teal-deep focus-visible:ring-gold-light"
                        : "border-teal-deep text-teal-deep hover:bg-teal-deep hover:text-paper focus-visible:ring-focus dark:border-teal-light dark:text-teal-light dark:hover:bg-teal-light dark:hover:text-night"
                    }`}
                  >
                    Read more
                  </button>
                </div>
              </article>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
      ) : (
        <FadeIn className="mt-10">
          <HubEmptyState
            title={emptyState.title}
            description={emptyState.description}
            cta={emptyState.cta}
            tone={isTeal ? "dark" : "light"}
          />
        </FadeIn>
      )}

      <StoriesCarouselDialog
        stories={stories}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        label={title}
        tone={tone === "teal" ? "teal" : "amber"}
      />
    </EditorialBand>
  );
}
