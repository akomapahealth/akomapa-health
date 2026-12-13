import Image from "@/components/common/Image";
import { HomeBand, HomeHeading, HomeLead } from "@/components/home/_home-ui";

export type CareGapMetric = {
  value: string;
  label: string;
  kind?: "statement";
};

export const careGapMetrics = [
  {
    value: "74%",
    label:
      "of deaths worldwide are caused by noncommunicable diseases with 75% of them in low and middle-income countries.",
  },
  {
    value: "34M+",
    label:
      "adults in the WHO African Region are without essential NCD care, many because they remain undiagnosed.",
  },
  {
    value: "1 in 3",
    label:
      "patients with hypertension or diabetes in a large Ghanaian study were lost to follow-up after entering care.",
  },
  {
    value: "Tomorrow's health systems need better-prepared professionals.",
    label:
      "Future healthcare leaders need more opportunities to learn community-based, interprofessional, and ethical models of care before entering practice.",
    kind: "statement",
  },
] satisfies readonly CareGapMetric[];

export default function ChallengeSection() {
  const headingId = "challenge-heading";

  return (
    <HomeBand
      className="care-gap"
      tone="cream"
      marker="01"
      aria-labelledby={headingId}
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <HomeHeading id={headingId} className="max-w-2xl" data-motion="lines">
            What happens after screening?
          </HomeHeading>
          <div className="field-frame gap-photo" data-motion="media">
            <Image
              src="/highlights/Akomapa-19.jpg"
              alt="A blood pressure cuff on a visitor’s arm at a screening"
              fill
              sizes="(min-width:1024px) 42vw, 90vw"
              className="object-cover"
            />
          </div>
          <HomeLead className="mt-6 max-w-xl">
            Hypertension and diabetes can go undetected for years. Even after
            diagnosis, people can lose contact with care before treatment begins
            or when follow-up falls through.
          </HomeLead>
          <details className="reading-note mt-6 max-w-xl border-y border-hairline">
            <summary>Why continuity of care matters</summary>
            <div className="space-y-5 pb-6">
              <HomeLead>
                Noncommunicable diseases—including hypertension, diabetes,
                cardiovascular disease, and chronic kidney disease—are
                responsible for 74% of deaths worldwide. Their burden is rising
                fastest in low- and middle-income countries, where communities
                face growing rates of chronic illness but often lack reliable
                access to prevention, early diagnosis, and continuous primary
                care.
              </HomeLead>
              <HomeLead>
                Hypertension and diabetes have become silent epidemics. Millions
                of people remain undiagnosed until preventable complications
                such as stroke, heart failure, kidney disease, or blindness
                occur. Even after diagnosis, too many patients never begin
                treatment or are lost during follow-up, allowing preventable
                diseases to become life-threatening.
              </HomeLead>
              <HomeLead>
                But the challenge extends beyond access to care. Health systems
                need stronger community-based models that guide people from
                screening to diagnosis, treatment, and lifelong care. They also
                need a new generation of health professionals equipped to lead
                that transformation through ethical, interprofessional, and
                community-centred practice.
              </HomeLead>
            </div>
          </details>
        </div>

        <dl data-motion="rise" className="divide-y divide-paper-line border-y border-paper-line dark:divide-ink dark:border-ink lg:col-span-5">
          {careGapMetrics.map((metric) => (
            <div key={metric.value} className="min-w-0 py-6 first:pt-0 last:pb-0">
              <dt
                className={
                  metric.kind === "statement"
                    ? "max-w-xl font-heading text-2xl font-medium leading-tight text-teal dark:text-teal-light md:text-3xl"
                    : "font-heading text-5xl font-medium tracking-tight text-teal dark:text-teal-light md:text-6xl"
                }
              >
                {metric.value}
              </dt>
              <dd className="mt-2 min-w-0 text-sm font-semibold leading-relaxed text-ink/80 dark:text-mist md:text-base">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p
        data-motion="words"
        className="care-gap-close mt-20 max-w-5xl font-heading text-fg md:mt-28"
      >
        That&apos;s the gap Akomapa was created to <em>close.</em>
      </p>
    </HomeBand>
  );
}
