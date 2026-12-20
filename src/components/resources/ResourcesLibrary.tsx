"use client";

import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  PublicationEmptyState,
  PublicationFilterChip,
} from "@/components/publication";
import ResourceEntry from "@/components/resources/ResourceEntry";
import type { Resource } from "@/lib/types";

const ALL = "All";
/** Search only earns its place once the list is too long to scan. */
export const SEARCH_THRESHOLD = 8;

function matchesQuery(resource: Resource, query: string) {
  const haystack = [resource.title, resource.summary, resource.authors, resource.source]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export default function ResourcesLibrary({ resources }: { resources: readonly Resource[] }) {
  const searchId = useId();
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => [...new Set(resources.map((resource) => resource.category))],
    [resources],
  );
  const showCategories = categories.length > 1;
  const showSearch = resources.length >= SEARCH_THRESHOLD;

  const visible = resources.filter(
    (resource) =>
      (category === ALL || resource.category === category) &&
      (!query.trim() || matchesQuery(resource, query.trim())),
  );
  const isFiltered = category !== ALL || query.trim() !== "";

  return (
    <div data-resource-library>
      {showCategories || showSearch ? (
        <div className="mb-10 flex flex-col gap-5 border-b border-hairline pb-8 lg:flex-row lg:items-center lg:justify-between">
          {showCategories ? (
            <div
              role="group"
              aria-label="Filter resources by category"
              className="flex flex-wrap gap-2"
            >
              {[ALL, ...categories].map((option) => (
                <PublicationFilterChip
                  key={option}
                  label={option}
                  selected={category === option}
                  onClick={() => setCategory(option)}
                />
              ))}
            </div>
          ) : null}
          {showSearch ? (
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor={searchId} className="sr-only">
                Search resources
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, author or topic"
                className="min-h-12 w-full rounded-full border border-hairline-strong bg-surface py-3 pl-11 pr-4 text-base text-fg placeholder:text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              />
            </div>
          ) : null}
        </div>
      ) : null}

      <p aria-live="polite" className="mb-8 text-sm font-medium text-fg-muted">
        {visible.length === resources.length
          ? `${resources.length} ${resources.length === 1 ? "resource" : "resources"}`
          : `Showing ${visible.length} of ${resources.length} resources`}
      </p>

      {visible.length > 0 ? (
        <div>
          {visible.map((resource) => (
            <ResourceEntry key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <PublicationEmptyState
          title={isFiltered ? "No resources match" : "Resources are on the way"}
          description={
            isFiltered
              ? "Try another category or a different search."
              : "We're gathering materials from our teams and will add them here as they're ready."
          }
          action={
            isFiltered ? (
              <button
                type="button"
                onClick={() => {
                  setCategory(ALL);
                  setQuery("");
                }}
                className="inline-flex min-h-11 items-center rounded-full border border-fg/25 px-5 text-sm font-semibold text-fg transition-colors hover:border-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                Clear filters
              </button>
            ) : null
          }
        />
      )}
    </div>
  );
}
