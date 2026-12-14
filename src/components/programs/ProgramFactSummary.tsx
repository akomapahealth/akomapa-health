import { cn } from "@/lib/utils";

export type ProgramFact = {
  label: string;
  value: string;
};

type ProgramFactSummaryProps = {
  facts: ProgramFact[];
  /** Use on deep-teal / teal bands. */
  tone?: "light" | "dark";
  className?: string;
};

export default function ProgramFactSummary({
  facts,
  tone = "dark",
  className,
}: ProgramFactSummaryProps) {
  const border =
    tone === "dark"
      ? "border-paper/25"
      : "border-night/15 dark:border-paper/20";
  const labelColor =
    tone === "dark"
      ? "text-paper/65"
      : "text-ink/70 dark:text-mist/70";
  const valueColor =
    tone === "dark"
      ? "text-paper"
      : "text-night dark:text-paper";

  return (
    <dl
      data-program-fact-summary
      className={cn(
        "grid border-y sm:grid-cols-2",
        border,
        className,
      )}
    >
      {facts.map((fact, index) => (
        <div
          key={fact.label}
          className={cn(
            "flex min-h-28 flex-col justify-between px-1 py-6 sm:px-6",
            border,
            index % 2 === 1 ? "sm:border-l" : "",
            index >= 2 ? "border-t" : "",
            facts.length > 2 && index < 2 ? "border-b-0 sm:border-b-0" : "",
          )}
        >
          <dt
            className={cn(
              "font-subheading text-sm font-semibold tracking-normal",
              labelColor,
            )}
          >
            {fact.label}
          </dt>
          <dd className={cn("mt-3 text-base leading-relaxed", valueColor)}>
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
