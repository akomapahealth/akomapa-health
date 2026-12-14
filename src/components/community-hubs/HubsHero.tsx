import { uccPhoto } from "@/data/outreach";
import { Building2, Globe2, HeartPulse } from "lucide-react";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import { CoverHero } from "@/components/shared/PageCovers";
import { communityHubs, communityHubsListing } from "@/data/community-hubs";

const activeHubs = communityHubs.filter((hub) => hub.status === "active").length;
const countries = new Set(communityHubs.map((hub) => hub.country)).size;

export default function HubsHero() {
  return (
    <CoverHero
      id="community-hubs-hero-heading"
      title={communityHubsListing.headline}
      lead={<p>{communityHubsListing.subheadline}</p>}
      actions={
        <>
          <EditorialButton href="#our-hubs" variant="amber">
            Find a hub
          </EditorialButton>
          <EditorialButton href="/partnerships" variant="outline-light">
            Bring a hub to your campus
          </EditorialButton>
        </>
      }
      image={{
        src: uccPhoto(10),
        alt: "Akomapa volunteers gathered around a screening station in Abeadze",
        position: "50% 35%",
      }}
      featuresLabel="Hubs at a glance"
      features={[
        { icon: Building2, value: communityHubs.length, label: "Community health hubs" },
        { icon: HeartPulse, value: activeHubs, label: "Serving communities now" },
        { icon: Globe2, value: countries, label: countries === 1 ? "Country" : "Countries" },
      ]}
    />
  );
}
