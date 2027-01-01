import { FlaskConical, HeartPulse, Lightbulb, Network, Users } from "lucide-react";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import { hubMissions } from "@/data/community-hubs";
import { cn } from "@/lib/utils";

const icons = [HeartPulse, Users, Network, FlaskConical, Lightbulb];

/** Bento: care is the anchor tile; the other four missions grow out of it. */
export default function FiveMissions() {
  return (
    <EditorialBand tone="cream" id="five-missions" aria-labelledby="five-missions-heading">
      <SectionIntro
        id="five-missions-heading"
        title="What Our Hubs Are Built to Do"
        lead="Each Community Learning & Care Hub is a platform for healthcare delivery, leadership development, partnership, research, and innovation."
      />
      <ol data-motion="stagger" className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {hubMissions.map((mission, index) => {
          const Icon = icons[index % icons.length];
          const anchor = index === 0;
          return (
            <li
              key={mission.title}
              data-motion-item
              className={cn(
                "group relative flex min-h-60 flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 md:p-8",
                anchor
                  ? "bg-teal-deep text-paper md:col-span-2 lg:row-span-2 lg:min-h-[30rem]"
                  : "bg-surface-alt text-fg",
                index === hubMissions.length - 1 && "md:col-span-2 lg:col-span-1",
              )}
            >
              {anchor ? (
                <span aria-hidden="true" className="mission-rings pointer-events-none absolute -right-24 -bottom-24 h-80 w-80" />
              ) : null}
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className={cn("h-9 w-9", anchor ? "text-gold-light" : "text-teal-deep dark:text-teal-light")}
              />
              <div className="relative mt-10">
                <h3
                  className={cn(
                    "font-heading font-medium tracking-[-0.03em]",
                    anchor ? "max-w-[12ch] text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.02]" : "text-2xl leading-tight",
                  )}
                >
                  {mission.title}
                </h3>
                <p className={cn("mt-3 max-w-[40ch] leading-relaxed", anchor ? "text-lg text-paper/80" : "text-fg-muted")}>
                  {mission.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </EditorialBand>
  );
}
