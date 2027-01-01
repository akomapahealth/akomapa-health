import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/BlogListing";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/blog");

type BlogPageProps = {
  searchParams: Promise<{ author?: string | string[] }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { author } = await searchParams;

  return <BlogListing authorFilter={Array.isArray(author) ? author[0] : author} />;
}
