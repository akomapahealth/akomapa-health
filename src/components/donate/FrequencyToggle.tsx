"use client";

import { DonationFrequency } from "@/data/donation";
import { cn } from "@/lib/utils";

type FrequencyToggleProps = {
  value: DonationFrequency;
  onChange: (value: DonationFrequency) => void;
};

export default function FrequencyToggle({ value, onChange }: FrequencyToggleProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-ink dark:text-mist">Choose giving frequency</p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onChange("monthly")}
          className={cn(
            "rounded-xl border-2 px-4 py-4 text-left transition",
            value === "monthly"
              ? "border-amber bg-amber/10 shadow-sm"
              : "border-mist hover:border-amber/60 dark:border-ink-soft",
          )}
          aria-pressed={value === "monthly"}
        >
          <div className="mb-2 inline-block rounded-full bg-amber px-2 py-1 text-xs font-semibold text-floralwhite">
            Recommended
          </div>
          <p className="text-base font-semibold text-night dark:text-paper">Monthly</p>
          <p className="text-sm text-ink/80 dark:text-mist/80">Highest impact over time</p>
        </button>

        <button
          type="button"
          onClick={() => onChange("one-time")}
          className={cn(
            "rounded-xl border-2 px-4 py-4 text-left transition",
            value === "one-time"
              ? "border-lapis bg-lapis/10 shadow-sm"
              : "border-mist hover:border-lapis/60 dark:border-ink-soft",
          )}
          aria-pressed={value === "one-time"}
        >
          <p className="text-base font-semibold text-night dark:text-paper">One-time</p>
          <p className="text-sm text-ink/80 dark:text-mist/80">Give once, right now</p>
        </button>
      </div>
    </div>
  );
}
