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
    image: "/highlights/Akomapa-28.jpg",
    alt: "An Akomapa care team screening a community member for noncommunicable disease",
    href: "/ncd-impact",
  },
  {
    kicker: "One Student",
    action: "Visit the Academy",
    title: "Learning to lead through service.",
    image: "/highlights/Akomapa-10.jpg",
    alt: "Akomapa volunteers working together at a community clinic",
    href: "/academy",
  },
  {
    kicker: "One Community",
    action: "Meet the hubs",
    title: "Partnership creating lasting change.",
    image: "/highlights/ucc.jpg",
    alt: "Akomapa community partners gathered at a Community Learning and Care Hub",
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
            Care, leadership, and partnership — <em>one story at a time.</em>
          </HomeHeading>
        </div>
      </div>

      <div data-motion="rise" className="mt-12 grid gap-10 md:grid-cols-[1.45fr_1fr] md:gap-x-14">
        {stories.map((story, index) => (
          <div key={story.kicker} className={index === 0 ? "md:row-span-2" : ""}>
            <article className="group flex h-full flex-col">
              <div
                data-motion="media"
                className={`field-frame relative aspect-[3/2] overflow-clip bg-surface-alt ${index === 0 ? "md:aspect-auto md:flex-1" : "md:aspect-[2/1]"}`}
              >
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 768px) 55vw, 100vw"
                      : "(min-width: 768px) 36vw, 100vw"
                  }
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-sm font-semibold tracking-normal text-teal shadow-sm">
                  {story.kicker}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-medium leading-snug text-night dark:text-paper">
                {story.title}
              </h3>
              <HomeArrowLink href={story.href} className="mt-4">
                {story.action}
              </HomeArrowLink>
            </article>
          </div>
        ))}
      </div>
    </HomeBand>
  );
}
