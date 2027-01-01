import OpenImmersionInterestCta from "@/components/immersion/OpenImmersionInterestCta";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import PageIntro from "@/components/shared/PageIntro";
import { getInvolvedHero, getInvolvedPathways } from "@/data/get-involved";

export default function GetInvolvedHero() {
  return (
    <PageIntro
      id="get-involved-hero-heading"
      title={getInvolvedHero.title}
      lead={
        <p>
          {getInvolvedHero.subtitle} {getInvolvedPathways.length} ways in, for
          students, clinicians, researchers, partners and supporters.
        </p>
      }
      actions={
        <>
          <OpenImmersionInterestCta variant="amber">Become a Student Leader</OpenImmersionInterestCta>
          <EditorialButton href="#pathways" variant="outline">
            Explore Pathways
          </EditorialButton>
        </>
      }
      image={{ ...getInvolvedHero.image, position: "50% 40%" }}
    />
  );
}
