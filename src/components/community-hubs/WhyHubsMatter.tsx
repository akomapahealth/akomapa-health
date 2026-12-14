import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { whyHubsMatter } from "@/data/community-hubs";

export default function WhyHubsMatter() {
  return (
    <EditorialBand
      tone="teal"
      marker="04"
      id="why-hubs-matter"
      aria-labelledby="why-hubs-matter-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading
            id="why-hubs-matter-heading"
            className="text-paper"
          >
            More Than a Place to Receive Care
          </EditorialHeading>
          <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
            Our hubs strengthen communities, develop ethical leaders, generate
            evidence, and pilot innovations that can scale.
          </EditorialLead>
        </div>
      </FadeIn>

      <ol data-motion="stagger" className="ruled-index mt-12 md:mt-16">
        {whyHubsMatter.map((item) => (
          <li key={item.id} data-motion-item className="ruled-row">
            <h3 className="ruled-title font-heading">{item.title}</h3>
            <p className="ruled-body">{item.description}</p>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
