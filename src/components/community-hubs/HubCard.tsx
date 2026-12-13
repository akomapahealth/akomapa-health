"use client";

import type { CSSProperties } from "react";
import Image from "@/components/common/Image";
import { EditorialArrowLink } from "@/components/shared/EditorialPrimitives";
import { getHubStatusLabel } from "@/components/community-hubs/hub-status";
import { getHubHref } from "@/data/community-hubs";
import type { CommunityHub } from "@/lib/types";

type HubCardProps = {
  hub: CommunityHub;
};

export default function HubCard({ hub }: HubCardProps) {
  const href = getHubHref(hub);
  const statusLabel = getHubStatusLabel(hub.status);

  return (
    <article
      data-testid="community-hub-card"
      data-hub-id={hub.id}
      data-accent-color={hub.color}
      data-hub-status={hub.status}
      className="group flex h-full flex-col border border-night/15 bg-transparent dark:border-paper/20"
      style={
        {
          borderTopWidth: "3px",
          borderTopColor: hub.color,
        } as CSSProperties
      }
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-teal-deep/10">
        <Image
          src={hub.image}
          alt={`${hub.name} in ${hub.location}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-within:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col px-5 py-6 sm:px-6">
        <h3 className="mt-3 font-heading text-2xl font-medium leading-tight text-night dark:text-paper">
          {hub.name}
        </h3>
        <p className="mt-2 font-subheading text-sm font-semibold tracking-normal text-teal-deep dark:text-teal-light">
          {statusLabel}
        </p>

        <p className="mt-3 text-sm font-medium text-teal dark:text-teal-light">
          {hub.location}, {hub.country}
        </p>

        <p className="mt-4 flex-1 text-base leading-relaxed text-ink/80 dark:text-mist/80">
          {hub.description}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-night/10 pt-5 text-sm dark:border-paper/15">
          <div>
            <dt className="text-fg-muted">Served</dt>
            <dd className="mt-1 font-semibold text-night dark:text-paper">
              {hub.metrics.communityMembersServed.toLocaleString()}
            </dd>
          </div>
          <div>
            <dt className="text-fg-muted">Students</dt>
            <dd className="mt-1 font-semibold text-night dark:text-paper">
              {hub.metrics.studentsTrained.toLocaleString()}
            </dd>
          </div>
        </dl>

        <EditorialArrowLink
          href={href}
          className="mt-6 text-teal-deep hover:text-teal dark:text-teal-light dark:hover:text-gold-light"
        >
          <span className="sr-only">{hub.name}: </span>
          Learn More
        </EditorialArrowLink>
      </div>
    </article>
  );
}
