import type { Metadata } from "next";
import CommunityHubDetailPage from "@/components/community-hubs/CommunityHubDetailPage";
import { getHubByRouteSlug } from "@/data/community-hubs";
import { buildPageMetadata } from "@/lib/seo";

const hub = getHubByRouteSlug("ug");

export const metadata: Metadata = buildPageMetadata("/community-hubs/ug");

export default function UGHubPage() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <CommunityHubDetailPage hub={hub} />
    </div>
  );
}
