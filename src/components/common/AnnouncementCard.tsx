"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "@/components/common/Image";
import { TAG_COLORS } from "@/data/announcement-colors";
import type { Announcement } from "@/lib/types";
import { getAnnouncementPosterSrc } from "@/lib/video-utils";
import { trackEvent } from "@/lib/analytics";

type AnnouncementCardProps = {
  item: Announcement;
  /** Source surface for analytics — defaults to "feed". */
  source?: "feed" | "featured" | "detail";
};

export function AnnouncementCard({ item, source = "feed" }: AnnouncementCardProps) {
  const isExternal = item.isExternal && item.ctaLink;
  const posterSrc = getAnnouncementPosterSrc(item);

  const cardContent = (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl",
        "bg-white dark:bg-ink",
        "border border-black/[0.04] dark:border-white/[0.06]",
        "shadow-[0_1px_3px_rgba(6,29,35,0.04)]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(6,29,35,0.08)]",
        "dark:hover:shadow-[0_12px_32px_rgba(6,29,35,0.3)]",
        "h-full"
      )}
    >
      {/* Image */}
      {posterSrc && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={posterSrc}
            alt={item.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {/* Gradient overlay for tag readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />

          {/* Video play indicator */}
          {item.videoUrl && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white/90 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Play className="w-5 h-5 text-teal ml-0.5" fill="currentColor" />
              </span>
            </div>
          )}

          {/* Tag badge on image */}
          {item.tag && (
            <span
              className={cn(
                "absolute top-3 left-3 inline-block rounded-full px-3 py-1",
                "text-xs font-semibold tracking-normal",
                "backdrop-blur-md shadow-sm",
                TAG_COLORS[item.tagColor ?? "lapis"]
              )}
            >
              {item.tag}
            </span>
          )}
        </div>
      )}

      {/* Tag badge without image */}
      {!posterSrc && item.tag && (
        <div className="px-5 pt-5 sm:px-6 sm:pt-6">
          <span
            className={cn(
              "inline-block rounded-full px-3 py-1",
              "text-xs font-semibold tracking-normal",
              TAG_COLORS[item.tagColor ?? "lapis"]
            )}
          >
            {item.tag}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h4 className="font-heading text-lg font-medium leading-snug text-night dark:text-paper line-clamp-2 mb-2">
          {item.title}
        </h4>

        <p className="text-sm leading-relaxed text-ink/70 dark:text-mist/60 line-clamp-3 mb-4 flex-1">
          {item.description}
        </p>

        {/* CTA */}
        {item.ctaText && item.ctaLink && (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-semibold",
              "text-teal dark:text-teal-light",
              "transition-colors duration-200",
              "group-hover:text-teal-deep dark:group-hover:text-gold",
              isExternal && "underline underline-offset-4",
            )}
          >
            {item.ctaText}
            {!isExternal && (
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            )}
          </span>
        )}
      </div>
    </article>
  );

  if (!item.ctaLink) return cardContent;

  const handleClick = () =>
    trackEvent({ name: "news_click", news_id: item.id, source });

  if (isExternal) {
    return (
      <a
        href={item.ctaLink}
        target="_blank"
        title="Opens in a new tab"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="contents"
      >
        {cardContent}
      </a>
    );
  }

  return (
    <Link href={item.ctaLink} onClick={handleClick} className="contents">
      {cardContent}
    </Link>
  );
}
