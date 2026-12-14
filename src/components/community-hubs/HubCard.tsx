import Link from "next/link";
import Image from "@/components/common/Image";
import { EditorialArrow } from "@/components/shared/EditorialPrimitives";
import { getHubStatusLabel } from "@/components/community-hubs/hub-status";
import { getHubHref } from "@/data/community-hubs";
import type { CommunityHub } from "@/lib/types";
import { cn } from "@/lib/utils";

type HubCardProps = {
  hub: CommunityHub;
};

/** Photo-led hub card. The whole card is one link (stretched from the title link). */
export default function HubCard({ hub }: HubCardProps) {
  const href = getHubHref(hub);
  const statusLabel = getHubStatusLabel(hub.status);
  const active = hub.status === "active";

  return (
    <article
      data-testid="community-hub-card"
      data-hub-id={hub.id}
      data-accent-color={hub.color}
      data-hub-status={hub.status}
      className="group relative flex h-full flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface-alt">
        <Image
          src={hub.image}
          alt={`${hub.name} in ${hub.location}`}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 inline-flex min-h-8 items-center gap-2 rounded-full bg-paper/92 px-3 text-sm font-semibold text-night backdrop-blur">
          <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", active ? "bg-teal" : "bg-gold")} />
          {statusLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-heading text-[1.65rem] font-medium leading-[1.1] tracking-[-0.025em] text-fg">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center after:absolute after:inset-0 after:rounded-[1.5rem] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-focus focus-visible:after:ring-offset-4"
          >
            {hub.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm font-medium text-teal-deep dark:text-teal-light">
          {hub.location}, {hub.country}
        </p>
        <p className="mt-4 flex-1 leading-relaxed text-fg-muted">{hub.description}</p>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-hairline pt-5">
          <dl className="flex gap-8 text-sm">
            <div>
              <dt className="text-fg-muted">Served</dt>
              <dd className="mt-1 font-heading text-xl font-medium text-fg">
                {hub.metrics.communityMembersServed.toLocaleString()}{hub.metricMinimums?.includes("communityMembersServed") && "+"}
              </dd>
            </div>
            <div>
              <dt className="text-fg-muted">Students</dt>
              <dd className="mt-1 font-heading text-xl font-medium text-fg">
                {hub.metrics.studentsTrained.toLocaleString()}{hub.metricMinimums?.includes("studentsTrained") && "+"}
              </dd>
            </div>
          </dl>
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-fg/20 transition-[background-color,border-color,color,transform] duration-300 group-hover:translate-x-1 group-hover:border-teal-deep group-hover:bg-teal-deep group-hover:text-paper"
          >
            <EditorialArrow />
          </span>
        </div>
      </div>
    </article>
  );
}
