import Link from "next/link";
import Image from "@/components/common/Image";
import { EditorialArrow } from "@/components/shared/EditorialPrimitives";
import { PublicationMeta } from "@/components/publication";
import { Resource } from "@/lib/types";

export default function ResourceCard({ resource }: { resource: Resource }) {
  const isExternal = resource.url.startsWith("http");

  return (
    <article
      data-resource-entry
      className="flex flex-col gap-5 border-t-2 border-teal-deep py-6 dark:border-teal-light sm:flex-row sm:gap-8"
    >
      {resource.image ? (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-40 md:w-48">
          <Image
            src={resource.image}
            alt={resource.title}
            fill
            sizes="(min-width: 640px) 192px, 100vw"
            className={resource.image.startsWith("/static/research/") ? "object-contain p-2" : "object-cover"}
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="mt-2 font-heading text-xl font-medium leading-snug text-night dark:text-paper">
          {resource.title}
        </h3>
        <p className="mt-2 text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
          {resource.type}
        </p>
        <PublicationMeta
          className="mt-3"
          items={[
            {
              label: "Category",
              value: resource.category.replace(/-/g, " "),
            },
          ]}
        />
        <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-mist/75 md:text-base">
          {resource.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {resource.catalogOnly ? (
            <p className="text-sm text-fg-muted">Currently unavailable online</p>
          ) : isExternal ? (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View resource ${resource.title} (opens in a new tab)`}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-teal/35 px-5 py-3 text-sm font-semibold text-teal transition-colors hover:border-teal hover:bg-teal/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:border-teal-light/40 dark:text-teal-light"
            >
              View Resource
              <EditorialArrow />
            </a>
          ) : (
            <Link
              href={resource.url}
              aria-label={`View details for ${resource.title}`}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-teal/35 px-5 py-3 text-sm font-semibold text-teal transition-colors hover:border-teal hover:bg-teal/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:border-teal-light/40 dark:text-teal-light"
            >
              View Details
              <EditorialArrow />
            </Link>
          )}

          {!resource.catalogOnly && resource.downloadUrl ? (
            <a
              href={resource.downloadUrl}
              download
              aria-label={`Download ${resource.title}`}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-night/20 px-5 py-3 text-sm font-semibold text-night transition-colors hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:border-paper/25 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light"
            >
              Download
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
