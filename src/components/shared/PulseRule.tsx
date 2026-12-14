import { cn } from "@/lib/utils";

/** The heartbeat rule: drawn once on arrival, then a trace keeps sweeping it like a monitor. */
export default function PulseRule({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-motion="draw"
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={cn("pulse-rule", className)}
    >
      <path
        pathLength="1"
        vectorEffect="non-scaling-stroke"
        d="M0 25H1012Q1024 25 1030 17T1050 25H1064L1072 38L1084 5L1094 45L1106 25H1440"
      />
      <path className="pulse-trace pulse-trace--rule" d="M0 25H1012Q1024 25 1030 17T1050 25H1064L1072 38L1084 5L1094 45L1106 25H1440" />
    </svg>
  );
}

