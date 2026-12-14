import Link from "next/link";
import Image from "@/components/common/Image";

export type JourneyStop = {
  title: string;
  body: string;
  href?: string;
  cta?: string;
  image?: string;
  media?: React.ReactNode;
};

/** Winding SVG path in a 100-wide viewBox: crosses the centre at every stop, bulging alternately between. */
function windingPath(count: number) {
  const step = 1000 / count;
  const parts = [`M50 0 L50 ${step / 2}`];
  for (let i = 0; i < count - 1; i++) {
    const y0 = step / 2 + i * step;
    const y1 = y0 + step;
    const x = 50 + (i % 2 === 0 ? 42 : -42);
    parts.push(`C${x} ${y0 + step * 0.35} ${x} ${y1 - step * 0.35} 50 ${y1}`);
  }
  parts.push("L50 1000");
  return parts.join(" ");
}

/**
 * Stops joined by a winding, scroll-drawn path (ScrollDirector: [data-journey]). Desktop: stops
 * alternate sides of the centre column; with photos, the photo takes the opposite side.
 * Mobile: a straight rail on the left. Server markup is the finished state.
 */
export default function Journey({ stops, className }: { stops: readonly JourneyStop[]; className?: string }) {
  const d = windingPath(stops.length);
  const withImages = stops.some((stop) => stop.media || stop.image);

  return (
    <div data-journey className={`journey ${withImages ? "" : "journey--text"} ${className ?? ""}`}>
      <svg className="journey-path" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="journey-track" d={d} />
        <path className="journey-draw" d={d} pathLength="1" />
      </svg>
      <span className="journey-rail" aria-hidden="true" />
      <ol className="journey-stops">
        {stops.map((stop) => {
          const inner = (
            <>
              {stop.media ? <span className="journey-photo">{stop.media}</span> : stop.image ? (
                <span className="journey-photo">
                  <Image src={stop.image} alt="" fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
                </span>
              ) : null}
              <span className="journey-text">
                <h3 className="journey-title font-heading">{stop.title}</h3>
                <p className="journey-body">{stop.body}</p>
                {stop.href && stop.cta ? (
                  <span className="journey-cta">
                    {stop.cta} <span aria-hidden="true">→</span>
                  </span>
                ) : null}
              </span>
            </>
          );
          return (
            <li key={stop.title} className="journey-stop">
              <span className="journey-dot" aria-hidden="true" />
              {stop.href ? (
                <Link href={stop.href} className="journey-link group">
                  {inner}
                </Link>
              ) : (
                <div className="journey-link">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
