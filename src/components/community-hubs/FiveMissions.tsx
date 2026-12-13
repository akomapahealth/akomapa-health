import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { hubMissions } from "@/data/community-hubs";
import Journey from "@/components/shared/Journey";

export default function FiveMissions() {
  return (
    <EditorialBand
      tone="cream"
      marker="01"
      id="five-missions"
      aria-labelledby="five-missions-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="five-missions-heading">
            What Our Hubs Are Built to Do
          </EditorialHeading>
          <EditorialLead className="mt-5">
            Each Community Learning & Care Hub is a platform for healthcare
            delivery, leadership development, partnership, research, and
            innovation.
          </EditorialLead>
        </div>
      </FadeIn>

      <Journey stops={hubMissions.map((mission) => ({ title: mission.title, body: mission.description }))} />
    </EditorialBand>
  );
}
