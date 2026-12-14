import { uccPhoto } from "@/data/outreach";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import PageIntro from "@/components/shared/PageIntro";
import { aboutHero } from "@/data/about";

export default function AboutHero() {
  return (
    <PageIntro
      id="about-hero-heading"
      title={aboutHero.headline}
      lead={<p>{aboutHero.openingParagraph}</p>}
      actions={
        <>
          <EditorialButton href="/about/team" variant="solid">
            Meet the team
          </EditorialButton>
          <EditorialButton href="/philosophy" variant="outline">
            Our philosophy
          </EditorialButton>
        </>
      }
      image={{
        src: uccPhoto(3),
        alt: "The Akomapa UCC outreach team in Abeadze",
        position: "50% 44%",
      }}
    />
  );
}
