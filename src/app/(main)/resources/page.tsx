import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import ResourcesExplorer from "@/components/resources/ResourcesExplorer";

export const metadata: Metadata = buildPageMetadata("/resources");

type ResourcesPageProps = {
  searchParams: Promise<{ program?: string | string[] }>;
};

export default async function ResourcesPage({ searchParams }: ResourcesPageProps) {
  const { program } = await searchParams;

  return <ResourcesExplorer initialProgram={Array.isArray(program) ? program[0] : program} />;
}
