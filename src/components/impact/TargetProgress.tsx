import { parseMetricDisplayValue } from "@/lib/impact/parseMetricValue";

/** Share of the way from today's figure to the 2028 target, 0–1; null when either is not a number. */
export function targetShare(current: string, target: string): number | null {
  const now = parseMetricDisplayValue(current).value;
  const goal = parseMetricDisplayValue(target).value;
  if (!now || !goal) return null;
  return Math.min(1, now / goal);
}

/** A thin bar under a metric: how far today's figure is toward its target. Decorative; the text carries the numbers. */
export default function TargetProgress({ current, target }: { current: string; target: string }) {
  const share = targetShare(current, target);
  if (share === null) return null;
  return (
    <span aria-hidden="true" className="mt-5 block h-1 overflow-hidden rounded-full bg-paper/15">
      <span
        data-motion="line"
        className="block h-full rounded-full bg-gold-light"
        style={{ width: `${Math.max(share * 100, 2)}%` }}
      />
    </span>
  );
}
