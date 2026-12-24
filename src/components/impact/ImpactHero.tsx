import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import { IntroFacts } from "@/components/shared/PageIntro";
import { HalftoneHero } from "@/components/shared/PageCovers";
import { connectedHubCount } from "@/data/impact";
import { parseMetricDisplayValue } from "@/lib/impact/parseMetricValue";

const heroStats = [
  { id: "screened", value: "3,000+", label: "Community members screened" },
  { id: "leaders", value: "300+", label: "Student leaders trained" },
  { id: "hubs", value: String(connectedHubCount), label: "Community health hubs" },
];

export default function ImpactHero() {
  return (
    <HalftoneHero
      id="impact-hero-heading"
      title="Our Impact"
      lead={<p>Measured in communities strengthened, leaders developed and systems changed.</p>}
      footer={
        <IntroFacts
          data-impact-hero-metrics
          items={heroStats.map((stat) => {
            const { value, prefix, suffix } = parseMetricDisplayValue(stat.value);
            return { label: stat.label, value: <AnimatedMetric value={value} prefix={prefix} suffix={suffix} /> };
          })}
        />
      }
    />
  );
}
