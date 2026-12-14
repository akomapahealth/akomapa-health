"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FadeIn } from "@/components/animations";
import PageIntro from "@/components/shared/PageIntro";
import ResourceGrid from "@/components/resources/ResourceGrid";
import ResourceFilter from "@/components/resources/ResourceFilter";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import { resources } from "@/data/resources";

function ResourcesExplorerInner() {
  const searchParams = useSearchParams();
  const initialProgram = searchParams.get("program");

  const [filters, setFilters] = useState({
    category: initialProgram ? "program" : "all",
    type: "all",
    program: initialProgram || "all",
    search: "",
  });

  const filteredResources = resources.filter((resource) => {
    if (filters.category !== "all" && resource.category !== filters.category) {
      return false;
    }

    if (filters.type !== "all" && resource.type !== filters.type) {
      return false;
    }

    if (
      filters.program !== "all" &&
      !resource.programs.includes(filters.program)
    ) {
      return false;
    }

    if (
      filters.search &&
      !resource.title.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <PageIntro
        id="resources-hero-heading"
        title="Healthcare Resources"
        lead={<p>Educational materials, research and tools to support healthcare knowledge and practice.</p>}
      />

      <EditorialBand
        tone="white"
        aria-label="Browse and filter resources"
        className="overflow-clip"
        containerClassName="py-12 md:py-16 lg:py-20"
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
          <FadeIn className="w-full lg:w-80 lg:shrink-0 lg:self-start lg:[@media(min-height:55rem)]:sticky lg:top-28" delay={0.05}>
            <ResourceFilter
              filters={filters}
              setFilters={setFilters}
              totalResources={filteredResources.length}
            />
          </FadeIn>

          <FadeIn className="min-w-0 flex-1" delay={0.1}>
            <ResourceGrid resources={filteredResources} />
          </FadeIn>
        </div>
      </EditorialBand>
    </div>
  );
}

export default function ResourcesExplorer() {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-[50vh] items-center justify-center bg-paper dark:bg-night-deep"
          role="status"
        >
          <div className="text-center">
            <span className="mx-auto block h-8 w-8 animate-spin rounded-full border-2 border-teal/20 border-b-teal motion-reduce:animate-none" />
            <p className="mt-4 text-sm font-medium text-ink dark:text-mist">
              Loading resources…
            </p>
          </div>
        </div>
      }
    >
      <ResourcesExplorerInner />
    </Suspense>
  );
}
