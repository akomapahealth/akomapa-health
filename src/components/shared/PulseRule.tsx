import { cn } from "@/lib/utils";

/** The heartbeat rule: always complete, with a trace that keeps sweeping it like a monitor. */
export default function PulseRule({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={cn("pulse-rule", className)}
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M0 25H1012Q1024 25 1030 17T1050 25H1064L1072 38L1084 5L1094 45L1106 25H1440"
      />
      <path className="pulse-trace pulse-trace--rule" d="M0 25H1012Q1024 25 1030 17T1050 25H1064L1072 38L1084 5L1094 45L1106 25H1440" />
    </svg>
  );
}

