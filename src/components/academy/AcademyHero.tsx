import { uccPhoto } from "@/data/outreach";
import { BookOpen, CalendarRange, GraduationCap, HeartHandshake } from "lucide-react";
import OpenImmersionInterestCta from "@/components/immersion/OpenImmersionInterestCta";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { CoverHero } from "@/components/shared/PageCovers";
import { academyCurriculum, academyFaculty } from "@/data/academy";

export default function AcademyHero() {
  return (
    <CoverHero
      id="academy-hero-heading"
      title="Akomapa Academy"
      lead={
        <p>
          A semester of faculty dialogue, case study, community practice and
          mentorship that trains students to lead ethically in global health.
        </p>
      }
      actions={
        <>
          <OpenImmersionInterestCta variant="amber">Become a Scholar</OpenImmersionInterestCta>
          <EditorialButton href="#curriculum" variant="outline-light">
            Explore Curriculum
          </EditorialButton>
        </>
      }
      image={{
        src: uccPhoto(8),
        alt: "The Akomapa outreach team gathered in white coats in Abeadze",
        position: "50% 40%",
      }}
      featuresLabel="Academy at a glance"
      features={[
        { icon: CalendarRange, value: academyCurriculum.totalDuration, label: "Intensive program" },
        { icon: BookOpen, value: academyCurriculum.modules.length, label: "Core modules" },
        { icon: GraduationCap, value: academyFaculty.length, label: "Expert faculty" },
        { icon: HeartHandshake, value: "Certified", label: "Ethical leadership certificate" },
      ]}
    />
  );
}
