import { ugPhoto, uccPhoto } from "@/data/outreach";
import Image from "@/components/common/Image";
import {
  HomeArrowLink,
  HomeBand,
  HomeHeading,
} from "@/components/home/_home-ui";

const stories = [
  {
    kicker: "One Patient",
    action: "Explore NCD care",
    title: "Early diagnosis, continuity, and hope.",
    image: uccPhoto(7),
    alt: "An Akomapa care team screening a community member for noncommunicable disease",
    href: "/ncd-impact",
  },
  {
    kicker: "One Student",
    action: "Visit the Academy",
    title: "Learning to lead through service.",
    image: uccPhoto(14),
    alt: "An Akomapa volunteer writing at an outreach table in Abeadze",
    href: "/academy",
  },
  {
    kicker: "One Community",
    action: "Meet the hubs",
    title: "Partnership creating lasting change.",
    image: ugPhoto(39),
    alt: "Community members and volunteers at La Bawaleshie outreach",
    href: "/community-hubs",
  },
];

export default function StoriesOfImpactSection() {
  const headingId = "stories-heading";

  return (
    <HomeBand tone="cream" marker="08" aria-labelledby={headingId}>
      <div>
        <div className="max-w-3xl">
          <HomeHeading id={headingId} data-motion="lines">
            Care, leadership, and partnership — one story at a time.
          </HomeHeading>
        </div>
      </div>

      <ol className="story-spread mt-12 md:mt-20">
        {stories.map((story) => (
          <li key={story.kicker} className="story-item">
            <article className="group">
              <div className="story-photo field-frame" data-motion="media">
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="story-text">
                <h3 className="font-heading">{story.kicker}</h3>
                <p>{story.title}</p>
                <HomeArrowLink href={story.href} className="mt-5">
                  {story.action}
                </HomeArrowLink>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </HomeBand>
  );
}
