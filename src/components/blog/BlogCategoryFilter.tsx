"use client";

import { cn } from "@/lib/utils";

export type BlogFilterOption = {
  value: string;
  label: string;
};

type BlogCategoryFilterProps = {
  options: BlogFilterOption[];
  activeCategory: string;
  onChange: (value: string) => void;
};

/**
 * Editorial category tabs for filtering the blog grid.
 */
export function BlogCategoryFilter({
  options,
  activeCategory,
  onChange,
}: BlogCategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter articles by category"
      className="flex max-w-5xl flex-wrap gap-2"
    >
      {options.map((option) => {
        const isActive = activeCategory === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "min-h-11 border px-4 py-2 text-sm font-semibold transition-colors duration-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-offset-night",
              isActive
                ? "border-teal-deep bg-teal-deep text-paper dark:border-teal-light dark:bg-teal-light dark:text-night-deep"
                : "border-paper-dim bg-transparent text-ink hover:border-teal-deep hover:text-teal-deep dark:border-[#3E555A] dark:text-mist dark:hover:border-teal-light dark:hover:text-teal-light",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
