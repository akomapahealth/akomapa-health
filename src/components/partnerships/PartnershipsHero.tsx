import { Handshake } from "lucide-react";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { Glyph, StatementHero } from "@/components/shared/PageCovers";
import { partnershipsHeroContent } from "@/data/partnerships";

const [firstWord, ...rest] = partnershipsHeroContent.subtitle.split(" ");

export default function PartnershipsHero() {
  return (
    <StatementHero
      id="partnerships-hero-heading"
      tone="light"
      statement={
        <>
          {firstWord} <Glyph icon={Handshake} /> {rest.join(" ")}
        </>
      }
      lead={<p>{partnershipsHeroContent.description}</p>}
      actions={partnershipsHeroContent.ctas.map((cta) => (
        <EditorialButton key={cta.label} href={cta.href} variant={cta.variant === "amber" ? "amber" : "outline"}>
          {cta.label}
        </EditorialButton>
      ))}
      image={{ ...partnershipsHeroContent.image, position: "50% 45%" }}
    />
  );
}
