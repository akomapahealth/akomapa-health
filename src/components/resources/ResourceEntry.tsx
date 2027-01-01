import Link from "next/link";
import Image from "@/components/common/Image";
import { PublicationMeta } from "@/components/publication";
import {
  EditorialArrow,
  editorialButtonClassName,
} from "@/components/shared/EditorialPrimitives";
import type { Resource } from "@/lib/types";

/** Committed document previews are whole pages, so they sit on paper instead of being cropped. */
const isDocumentPreview = (src: string) => src.startsWith("/static/");

const openLabel = (resource: Resource) =>
  resource.category === "Research" ? "Read the paper" : "Open resource";

const downloadLabel = (url: string) =>
  url.toLowerCase().endsWith(".pdf") ? "Download PDF" : "Download";

export default function ResourceEntry({ resource }: { resource: Resource }) {
  const titleId = `resource-${resource.id}-title`;

  return (
    <article
      data-resource-entry
      aria-labelledby={titleId}
      className="group/resource grid gap-6 border-t border-hairline py-10 first:border-t-0 first:pt-0 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12 md:py-14"
    >
      {resource.image ? (
        <div className="relative aspect-[3/4] w-32 overflow-hidden rounded-lg border border-hairline bg-white shadow-[0_18px_40px_-24px_rgba(6,29,35,0.45)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[var(--ease-out-expo)] motion-safe:group-hover/resource:-rotate-2 sm:w-full">
          <Image
            src={resource.image}
            alt=""
            fill
            sizes="(min-width: 768px) 192px, (min-width: 640px) 152px, 128px"
            className={
              isDocumentPreview(resource.image)
                ? "object-contain object-top p-2"
                : "object-cover"
            }
          />
        </div>
      ) : null}

      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-fg-muted">
          <span className="rounded-full border border-teal/30 px-3 py-1 font-semibold text-teal-deep dark:border-teal-light/35 dark:text-teal-light">
            {resource.format}
          </span>
          {resource.source ? <span>{resource.source}</span> : null}
        </p>

        <h3
          id={titleId}
          className="mt-4 max-w-[40ch] font-heading text-[1.35rem] font-medium leading-snug tracking-[-0.02em] text-fg md:text-[1.6rem]"
        >
          {resource.title}
        </h3>

        <PublicationMeta
          className="mt-4"
          items={[
            { label: "Authors", value: resource.authors },
            {
              label: "Published",
              value: resource.date,
              dateTime: resource.publishedAt,
            },
          ]}
        />

        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-fg-muted">
          {resource.summary}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {resource.href ? (
            <Link
              href={resource.href}
              aria-label={`${openLabel(resource)}: ${resource.title}`}
              className={editorialButtonClassName("solid", "justify-between sm:justify-center")}
            >
              {openLabel(resource)}
              <EditorialArrow className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : null}
          {resource.downloadUrl ? (
            <a
              href={resource.downloadUrl}
              download
              aria-label={`${downloadLabel(resource.downloadUrl)}: ${resource.title}`}
              className={editorialButtonClassName("outline", "justify-between sm:justify-center")}
            >
              {downloadLabel(resource.downloadUrl)}
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
              </svg>
            </a>
          ) : null}
          {resource.externalUrl ? (
            <a
              href={resource.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 px-1 text-[0.95rem] font-semibold text-teal underline decoration-teal/35 underline-offset-[0.3em] transition-colors hover:text-teal-deep hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-teal-pale"
            >
              {resource.externalLabel ? `View at ${resource.externalLabel}` : "View the original"}
              <span className="sr-only"> (opens in a new tab)</span>
              <EditorialArrow className="-rotate-45" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
