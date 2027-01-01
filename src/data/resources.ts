import type { Resource } from "@/lib/types";

import { getResearchPaperSummary, researchPapers } from "./research-papers";

/**
 * Every published research paper is listed automatically. Add guides, toolkits
 * and other materials below once their files are committed under `public/`;
 * category filters and search appear on their own as the library grows.
 */
const researchResources: Resource[] = researchPapers.map((paper) => ({
  id: paper.slug,
  title: paper.title,
  summary: getResearchPaperSummary(paper),
  category: "Research",
  format: paper.journal ? "Peer-reviewed article" : "Research paper",
  authors: paper.authors,
  source: paper.journal ?? paper.publisherName,
  date: paper.date,
  publishedAt: paper.publishedAt,
  image: paper.image,
  href: `/research/${paper.slug}`,
  externalUrl: paper.publisherUrl,
  externalLabel: paper.publisherName ?? paper.journal,
  downloadUrl: paper.pdfUrl,
}));

export const resources: Resource[] = [...researchResources];
