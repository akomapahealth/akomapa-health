import HubSectionLinks from "./HubSectionLinks";
import HubDetailHero from "@/components/community-hubs/HubDetailHero";
import HubInnovation from "@/components/community-hubs/HubInnovation";
import HubMetrics from "@/components/community-hubs/HubMetrics";
import HubPeopleSection from "@/components/community-hubs/HubPeopleSection";
import HubResearch from "@/components/community-hubs/HubResearch";
import MentorshipSection from "@/components/community-hubs/MentorshipSection";
import StoriesSection from "@/components/community-hubs/StoriesSection";
import { hubEmptyStates } from "@/data/community-hubs";
import type { CommunityHub } from "@/lib/types";

type CommunityHubDetailPageProps = {
  hub: CommunityHub;
};

export default function CommunityHubDetailPage({
  hub,
}: CommunityHubDetailPageProps) {
  return (
    <>
      <HubDetailHero hub={hub} />
      <HubSectionLinks>
        <a href="#hub-metrics">Impact</a>
        {hub.roster?.leadership.length ? (
          <a href="#hub-leadership">Leadership</a>
        ) : null}
        {hub.roster?.volunteers.length ? (
          <a href="#hub-volunteers">Volunteers</a>
        ) : null}
        <a href="#community-stories">Stories</a>
        {hub.facultyMentorship && <a href="#faculty-mentorship">Mentorship</a>}
        <a href="#hub-research">Research</a>
        <a href="#hub-innovation">Innovation</a>
      </HubSectionLinks>
      <HubMetrics hub={hub} />
      <HubPeopleSection
        hubName={hub.name}
        roster={hub.roster}
        accentColor={hub.color}
      />
      <StoriesSection
        title="Community Stories"
        outreachHub={hub.routeSlug}
        stories={hub.communityStories}
        emptyState={hubEmptyStates.communityStories}
        sectionId="community-stories"
      />
      <StoriesSection
        title="Volunteer Stories"
        stories={hub.studentStories}
        emptyState={hubEmptyStates.studentStories}
        sectionId="student-stories"
        tone="teal"
      />
      <MentorshipSection mentorship={hub.facultyMentorship} />
      <div className="hub-updates">
        <HubResearch
          items={hub.research}
          emptyState={hubEmptyStates.research}
        />
        <HubInnovation
          items={hub.innovations}
          emptyState={hubEmptyStates.innovation}
        />
      </div>
    </>
  );
}
