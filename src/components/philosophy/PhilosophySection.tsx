import type { PhilosophySection as PhilosophySectionType } from "@/lib/types";
import Image from "@/components/common/Image";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
} from "@/components/shared/EditorialPrimitives";
import { cn } from "@/lib/utils";

type PhilosophySectionProps = {
  section: PhilosophySectionType;
  index: number;
  className?: string;
};

export default function PhilosophySection({
  section,
  index,
  className,
}: PhilosophySectionProps) {
  const isImageFirstOnDesktop = index % 2 === 1;
  const isTeal = index % 2 === 1;
  const paragraphs = section.content.split("\n\n");
  const headingId = `${section.id}-heading`;

  return (
    <EditorialBand
      id={section.id}
      tone={isTeal ? "teal" : "cream"}
      marker={String(section.order).padStart(2, "0")}
      aria-labelledby={headingId}
      className={cn(
        "scroll-mt-28 border-b",
        isTeal
          ? "border-paper/20 bg-teal-deep"
          : "border-night/10 dark:border-paper/15",
        className,
      )}
    >
      <div
        data-philosophy-principle={section.order}
        className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16"
      >
        <figure
          className={cn(
            "w-full",
            isImageFirstOnDesktop ? "md:order-1" : "md:order-2",
          )}
        >
          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-md border",
              isTeal
                ? "border-paper/25 bg-teal-deep"
                : "border-night/15 bg-mist dark:border-paper/20 dark:bg-ink",
            )}
          >
            {section.image ? (
              <Image
                src={section.image}
                alt={section.imageAlt ?? ""}
                fill
                sizes="(min-width: 1280px) 42rem, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                style={{ objectPosition: section.imagePosition ?? "center" }}
              />
            ) : (
              <div className="h-full w-full" aria-hidden="true" />
            )}
          </div>
        </figure>

        <article
          className={cn(
            "max-w-[40rem]",
            isImageFirstOnDesktop ? "md:order-2" : "md:order-1",
          )}
        >
          <EditorialEyebrow
            tone={isTeal ? "gold" : "teal"}
            className={
              isTeal
                ? "text-gold-light"
                : "text-teal-deep dark:text-teal-light"
            }
          >
            Principle {section.order}
          </EditorialEyebrow>
          <EditorialHeading
            id={headingId}
            className={cn("mt-4", isTeal && "text-paper")}
          >
            {section.title}
          </EditorialHeading>
          <div
            className={cn(
              "mt-6 space-y-5 text-base leading-8 sm:text-lg",
              isTeal
                ? "text-paper/85"
                : "text-ink/85 dark:text-mist/85",
            )}
          >
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {section.quote ? (
            <blockquote
              className={cn(
                "mt-8 border-l-2 pl-5",
                isTeal
                  ? "border-gold-light"
                  : "border-teal dark:border-teal-light",
              )}
            >
              <p
                className={cn(
                  "font-heading text-xl font-medium leading-snug sm:text-2xl",
                  isTeal
                    ? "text-paper"
                    : "text-night dark:text-paper",
                )}
              >
                {section.quote.text}
              </p>
              <footer
                className={cn(
                  "mt-4 text-sm font-semibold",
                  isTeal
                    ? "text-gold-light"
                    : "text-teal-deep dark:text-teal-light",
                )}
              >
                {section.quote.author}
                <span
                  className={cn(
                    "block pt-1 font-normal",
                    isTeal
                      ? "text-paper/75"
                      : "text-ink/75 dark:text-mist/75",
                  )}
                >
                  {section.quote.role}
                </span>
              </footer>
            </blockquote>
          ) : null}
        </article>
      </div>
    </EditorialBand>
  );
}
