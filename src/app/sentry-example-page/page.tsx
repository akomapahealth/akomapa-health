import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildNoindexMetadata } from "@/lib/seo";
import ClientPage from "./ClientPage";

export const metadata: Metadata = buildNoindexMetadata("/sentry-example-page");

export default function SentryExamplePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <ClientPage />;
}
