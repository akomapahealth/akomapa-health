import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PhilosophyHero from "@/components/philosophy/PhilosophyHero";
import PhilosophySection from "@/components/philosophy/PhilosophySection";
import PhilosophyVision from "@/components/philosophy/PhilosophyVision";
import { philosophySections } from "@/data/philosophy";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/philosophy");

export default function PhilosophyPage() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <div className="site-container mx-auto">
        <Breadcrumb />
      </div>

      <PhilosophyHero />

      <nav
        aria-label="On this page"
        className="border-b border-teal/25 bg-[#F7F4E8] dark:border-teal-light/25 dark:bg-night-deep"
      >
        <div className="site-container mx-auto max-w-7xl px-4 py-5 md:py-6">
          <p className="mb-3 font-subheading text-sm font-semibold tracking-normal text-teal-deep dark:text-teal-light">
            Navigate the principles
          </p>
          <ol className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
            {philosophySections.map((section, index) => (
              <li key={section.id} className="shrink-0">
                <Link
                  href={`#${section.id}`}
                  className="group inline-flex min-h-12 items-center gap-3 border border-paper-dim bg-white px-3 py-2 text-sm font-semibold text-ink transition-none hover:border-teal-deep hover:bg-teal-deep hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-deep focus-visible:ring-offset-2 dark:border-[#3E555A] dark:bg-night dark:text-paper dark:hover:border-teal-light dark:hover:bg-teal-deep dark:focus-visible:ring-gold-light"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 min-w-7 items-center justify-center bg-gold-light px-1 font-subheading text-[0.65rem] font-bold tracking-[0.12em] text-night"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <div>
        {philosophySections.map((section, index) => (
          <PhilosophySection
            key={section.id}
            section={section}
            index={index}
          />
        ))}
      </div>

      <PhilosophyVision />
    </div>
  );
}
