import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import { HomeArrowLink, HomeHeading } from "@/components/home/_home-ui";
import { connectedHubCount } from "@/data/impact";

const impactMetrics = [
  {
    value: 3000,
    suffix: "+",
    label: "People screened for chronic disease risk",
  },
  {
    value: 600,
    suffix: "+",
    label:
      "People identified with previously undetected or untreated hypertension and diabetes",
  },
  {
    value: 75,
    suffix: "%+",
    label: "Patients successfully connected to ongoing primary care",
  },
  {
    value: 80,
    suffix: "%+",
    label:
      "Patients successfully followed through community outreach and home visits",
  },
  {
    value: connectedHubCount,
    suffix: "",
    label: "Community Learning & Care Hubs",
  },
  {
    value: 300,
    suffix: "+",
    label: "Health professional students trained across seven disciplines",
  },
] as const;

const notes = [
  [
    "What does screening show?",
    "Screening identifies risk. A clinician can assess whether a person needs treatment or further tests.",
  ],
  [
    "How does follow-up differ from referral?",
    "A referral directs someone to a provider. Connection means reaching care. Follow-up tracks contact afterwards. Read the percentages separately because they measure different steps in care.",
  ],
  [
    "Where do students learn?",
    "Community Learning & Care Hubs bring students from seven disciplines together to learn under supervision.",
  ],
] as const;

export default function TransformationalImpactSection() {
  return (
    <section
      aria-labelledby="transformational-impact-heading"
      data-transformational-impact
      className="overflow-clip bg-teal-deep text-paper"
    >
      <div className="chapter-layout site-container mx-auto px-4 py-20 md:py-24 lg:py-28">
        <div data-impact-copy>
          <HomeHeading
            id="transformational-impact-heading"
            className="text-paper text-[length:var(--text-title)]"
            data-motion="lines"
          >
            Care beyond screening day.
          </HomeHeading>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/85 md:text-lg">
            Akomapa tracks who gets screened, who reaches care, and how teams
            stay in touch.
          </p>
          <HomeArrowLink href="/impact" tone="light" className="mt-8">
            Explore our impact
          </HomeArrowLink>
        </div>
        <div
          data-impact-context
          className="divide-y divide-paper/30 border-y border-paper/30"
        >
          {notes.map(([question, explanation], group) => (
            <div key={question} className="pt-7 pb-2">
              <dl data-impact-metrics className="grid gap-6 sm:grid-cols-2">
                {impactMetrics.slice(group * 2, group * 2 + 2).map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col-reverse justify-end gap-2"
                  >
                    <dt className="max-w-xs text-sm font-medium leading-snug text-paper/85">
                      {metric.label}
                    </dt>
                    <dd>
                      <AnimatedMetric
                        value={metric.value}
                        suffix={metric.suffix}
                        durationMs={750}
                        className="font-heading text-5xl font-normal tabular-nums tracking-tight text-paper md:text-6xl"
                      />
                      {metric.suffix === "%+" && (
                        <div className="rate-track">
                          <div className="comparison-bar" style={{ width: metric.value + "%" }} />
                        </div>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <details className="reading-note mt-3">
                <summary className="text-sm text-gold-light">
                  {question}
                </summary>
                <div><p className="max-w-xl pb-5 leading-relaxed">{explanation}</p></div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
