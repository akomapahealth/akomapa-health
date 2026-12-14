import { HeartPulse, Handshake, Sprout } from "lucide-react";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { IntroFacts } from "@/components/shared/PageIntro";
import { Glyph, StatementHero } from "@/components/shared/PageCovers";
import { silentEpidemicContent } from "@/data/homepage-narrative";

const philosophyStats = silentEpidemicContent.metrics.map((metric) => ({
  value: `${metric.value}${metric.suffix === " million" ? "M" : (metric.suffix ?? "")}`,
  label: metric.label,
}));

export default function PhilosophyHero() {
  return (
    <StatementHero
      id="philosophy-hero-heading"
      statement={
        <>
          Care rooted in <Glyph icon={HeartPulse} /> ethics, built through <Glyph icon={Handshake} /> partnership
          and measured by <Glyph icon={Sprout} /> impact that lasts.
        </>
      }
      lead={<p>Our philosophy: a different future for global health, and the principles behind every hub, program and partnership we build.</p>}
      actions={
        <>
          <EditorialButton href="/get-involved" variant="amber">
            Join Us
          </EditorialButton>
          <EditorialButton href="/partnerships" variant="outline-light">
            Partner With Us
          </EditorialButton>
        </>
      }
      footer={<IntroFacts data-philosophy-metrics items={philosophyStats} />}
      image={{
        src: "/highlights/Akomapa-73.jpg",
        alt: "Akomapa student leaders and community partners gathered together",
        position: "50% 40%",
      }}
    />
  );
}
