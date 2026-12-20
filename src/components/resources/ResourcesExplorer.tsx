"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations";
import PageIntro from "@/components/shared/PageIntro";
import ResourceGrid from "@/components/resources/ResourceGrid";
import ResourceFilter from "@/components/resources/ResourceFilter";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import { resources } from "@/data/resources";

type ResourcesExplorerProps = {
  /** From the `?program=` query, read on the server so the page hydrates in one pass. */
  initialProgram?: string | null;
};

export default function ResourcesExplorer({ initialProgram = null }: ResourcesExplorerProps) {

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
