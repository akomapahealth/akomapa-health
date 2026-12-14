import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { IntroFacts } from "@/components/shared/PageIntro";
import { HalftoneHero } from "@/components/shared/PageCovers";
import { ncdHeroContent } from "@/data/ncd-impact";

export default function NCDHero() {
  return (
    <HalftoneHero
      id="ncd-hero-heading"
      palette="paper"
      title={ncdHeroContent.subtitle}
      lead={<p>{ncdHeroContent.description}</p>}
      actions={ncdHeroContent.ctas.map((cta) => (
        <EditorialButton key={cta.label} href={cta.href} variant={cta.variant === "amber" ? "amber" : "outline"}>
          {cta.label}
        </EditorialButton>
      ))}
      footer={
        <IntroFacts
          data-ncd-hero-key-stat
          items={[
            {
              value: <AnimatedMetric value={ncdHeroContent.keyStat.value} suffix={ncdHeroContent.keyStat.suffix} />,
              label: `${ncdHeroContent.keyStat.label} (external evidence)`,
            },
          ]}
        />
      }
    />
  );
}
