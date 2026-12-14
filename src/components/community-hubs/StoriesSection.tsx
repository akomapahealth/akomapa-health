"use client";

import OutreachGallery from "./OutreachGallery";
import { useState } from "react";
import { Plus } from "lucide-react";
import { FadeIn } from "@/components/animations";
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
  outreachHub?: string;
  emptyState: EmptyState;
  sectionId: string;
  tone?: "cream" | "teal";
};

export default function StoriesSection({
  title,
  stories = [],
  outreachHub,
  emptyState,
  sectionId,
  tone = "cream",
}: StoriesSectionProps) {
  const [preview, setPreview] = useState<number | null>(0);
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
      <div className={hasStories ? "hub-story-layout" : undefined}>
        <div>
          <EditorialHeading id={headingId}>{title}</EditorialHeading>
          {outreachHub && (
            <OutreachGallery key={outreachHub} hub={outreachHub} />
          )}
        </div>
        {hasStories ? (
          <ol className="hub-story-list">
            {stories.map((story, index) => {
              const expanded = preview === index;
              const bodyId = sectionId + "-" + story.id;
              return (
                <li key={story.id} data-story-id={story.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={bodyId}
                      onClick={() => setPreview(expanded ? null : index)}
                    >
                      <span className="font-heading">{story.title}</span>
                      <Plus size={21} aria-hidden />
                    </button>
                  </h3>
                  <p className="text-sm">— {story.author}</p>
                  <div id={bodyId} hidden={!expanded}>
                    {expanded && (
                      <>
                        <p className="mt-4 leading-relaxed">{story.excerpt}</p>
                        <button
                          type="button"
                          className="story-read"
                          data-testid={`story-read-more-${story.id}`}
                          data-story-read-more={story.id}
                          onClick={() => setOpenIndex(index)}
                          aria-haspopup="dialog"
                          aria-label={`Read more about ${story.title}`}
                        >
                          Read more
                        </button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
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
      </div>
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
