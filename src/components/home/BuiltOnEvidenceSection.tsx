import Image from "@/components/common/Image";
import {
  HomeArrowLink,
  HomeBand,
  HomeHeading,
  HomeLead,
} from "@/components/home/_home-ui";

export default function BuiltOnEvidenceSection() {
  const headingId = "built-on-evidence-heading";

  return (
    <HomeBand
      className="evidence-spread"
      tone="white"
      marker="04"
      containerClassName="pt-0 md:pt-0 lg:pt-0"
      aria-labelledby={headingId}
    >
      <div className="panorama field-frame" data-motion="tilt">
        <Image
          src="/highlights/Akomapa-66.jpg"
          alt="Akomapa team members gathered outdoors"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
        <HomeHeading id={headingId} data-motion="lines">
          Research before implementation.
        </HomeHeading>
        <div data-motion="rise" className="max-w-2xl space-y-5">
          <HomeLead>
            Could community hubs improve chronic disease care in Ghana? Our
            founder’s award-winning MD thesis asked students, faculty, community
            members, and health leaders through interviews, focus groups, and
            surveys.
          </HomeLead>
          <HomeLead>
            Their answers shaped the hubs. We continue to evaluate how the model
            works with the communities that use it.
          </HomeLead>
          <HomeArrowLink href="/research" className="mt-7">
            Explore our research
          </HomeArrowLink>
        </div>
      </div>
    </HomeBand>
  );
}
