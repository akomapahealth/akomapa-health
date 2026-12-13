import GapSequence from "@/components/home/GapSequence";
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

const gapImages = [
  { src: "/highlights/Akomapa-19.jpg", position: "center 55%" },
  { src: "/highlights/Akomapa-28.jpg", position: "40% center" },
  { src: "/highlights/Akomapa-47.jpg", position: "center 30%" },
  { src: "/highlights/Akomapa-61.jpg", position: "center" },
] as const;

export default function ChallengeSection() {
  const headingId = "challenge-heading";

  return (
    <HomeBand
      className="care-gap"
      tone="cream"
      aria-labelledby={headingId}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <HomeHeading id={headingId} className="lg:col-span-7" data-motion="lines">
          What happens after screening?
        </HomeHeading>
        <div className="lg:col-span-5">
          <HomeLead>
            Hypertension and diabetes can go undetected for years. Even after
            diagnosis, people can lose contact with care before treatment begins
            or when follow-up falls through.
          </HomeLead>
          <details className="reading-note mt-6 border-y border-hairline">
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
      </div>

      <GapSequence metrics={careGapMetrics} images={gapImages} />

      <p
        data-motion="words"
        className="care-gap-close mt-20 max-w-5xl font-heading text-fg md:mt-28"
      >
        That&apos;s the gap Akomapa was created to close.
      </p>
    </HomeBand>
  );
}
