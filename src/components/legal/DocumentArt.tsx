import { ShieldCheck, ListChecks, SlidersHorizontal } from "lucide-react";

const marks = {
  privacy: ShieldCheck,
  terms: ListChecks,
  "cookie-policy": SlidersHorizontal,
};

export default function DocumentArt({ page }: { page: keyof typeof marks }) {
  const Mark = marks[page];
  return (
    <svg className="document-art" viewBox="0 0 540 310" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".9" opacity=".38">
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${130 + i * 4} C140 ${-105 + i * 11} 350 ${420 - i * 4} 540 ${68 + i * 6}`}
          />
        ))}
      </g>
      <g transform="translate(183 39)">
        <rect
          width="174"
          height="232"
          rx="14"
          fill="var(--color-gold)"
          transform="rotate(-16 87 116)"
        />
        <rect
          width="174"
          height="232"
          rx="14"
          fill="var(--color-teal-soft)"
          transform="rotate(-5 87 116)"
        />
        <g className="document-leaf">
          <path
            d="M14 0H124L174 50V218Q174 232 160 232H14Q0 232 0 218V14Q0 0 14 0"
            fill="var(--color-teal-deep)"
          />
          <path d="M124 0V36Q124 50 138 50H174" fill="var(--color-teal-soft)" />
          <Mark
            x="23"
            y="36"
            width="64"
            height="64"
            strokeWidth={1.15}
            color="var(--color-gold)"
          />
          <path
            d="M27 134H145M27 158H145M27 182H100"
            stroke="var(--color-paper)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
