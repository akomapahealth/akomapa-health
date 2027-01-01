import Image from "@/components/common/Image";
import Breadcrumb from "@/components/layout/Breadcrumb";
import { getHubStatusLabel } from "@/components/community-hubs/hub-status";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import PageIntro from "@/components/shared/PageIntro";
import PulseRule from "@/components/shared/PulseRule";
import type { CommunityHub } from "@/lib/types";
import { cn } from "@/lib/utils";

type HubDetailHeroProps = {
  hub: CommunityHub;
};

function StatusPill({ hub, onPhoto = false }: { hub: CommunityHub; onPhoto?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center gap-2 rounded-full px-3 text-sm font-semibold",
        onPhoto ? "bg-paper/15 text-paper backdrop-blur-md" : "bg-teal-deep/[0.07] text-teal-deep dark:text-teal-light",
      )}
    >
      <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", hub.status === "active" ? "bg-teal-light" : "bg-gold")} />
      {getHubStatusLabel(hub.status)}
    </span>
  );
}

export default function HubDetailHero({ hub }: HubDetailHeroProps) {
  if (hub.heroPresentation === "background") {
    return (
      <section
        aria-labelledby="hub-detail-hero-heading"
        data-page-intro
        data-hub-id={hub.id}
        data-hub-status={hub.status}
        data-hub-hero-presentation="background"
        className="bg-canvas"
      >
        <div className="site-container mx-auto px-4">
          <Breadcrumb />
        </div>
        <div className="px-2 pb-6 sm:px-3">
          <div className="relative isolate flex min-h-[38rem] items-end overflow-clip rounded-[2rem] bg-teal-midnight text-paper sm:min-h-[44rem] lg:min-h-[86svh]">
            <Image
              src={hub.image}
              alt=""
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover object-center"
              data-hub-hero-background
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-teal-midnight via-teal-midnight/45 to-teal-midnight/5" />
            <div data-hub-hero-panel className="site-container mx-auto w-full px-4 pt-48 pb-10 sm:px-8 lg:pb-14">
              <StatusPill hub={hub} onPhoto />
              <h1
                id="hub-detail-hero-heading"
                data-motion="lines"
                className="page-intro-title mt-6 max-w-[16ch] font-heading !text-paper"
              >
                {hub.name}
              </h1>
              <PulseRule className="mt-8 [&_path:not(.pulse-trace)]:!stroke-teal-light" />
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 lg:col-start-6">
                  <p className="text-base font-semibold text-paper/90 sm:text-lg">
                    {hub.location}, {hub.country}
                  </p>
                  <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-paper/85">{hub.description}</p>
                  {hub.cta ? (
                    <EditorialButton href={hub.cta.href} external={hub.cta.external} variant="amber" className="mt-8">
                      {hub.cta.label}
                    </EditorialButton>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div data-hub-id={hub.id} data-hub-status={hub.status} data-hub-hero-presentation="split">
      <PageIntro
        id="hub-detail-hero-heading"
        title={hub.name}
        lead={
          <>
            <p className="font-semibold text-fg">
              {hub.location}, {hub.country}
            </p>
            <p>{hub.description}</p>
          </>
        }
        actions={
          hub.cta ? (
            <EditorialButton href={hub.cta.href} external={hub.cta.external} variant="amber">
              {hub.cta.label}
            </EditorialButton>
          ) : undefined
        }
        footer={<StatusPill hub={hub} />}
        image={{ src: hub.image, alt: `${hub.name} community health hub`, position: "50% 45%" }}
      />
    </div>
  );
}
