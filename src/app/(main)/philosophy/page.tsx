import type { Metadata } from "next";
import Link from "next/link";
import PhilosophyHero from "@/components/philosophy/PhilosophyHero";
import PhilosophySection from "@/components/philosophy/PhilosophySection";
import PhilosophyVision from "@/components/philosophy/PhilosophyVision";
import { philosophySections } from "@/data/philosophy";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/philosophy");

export default function PhilosophyPage() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">

      <PhilosophyHero />

      <nav
        aria-label="On this page"
        className="sticky top-[4.75rem] z-30 border-y border-hairline bg-canvas/85 backdrop-blur-xl"
      >
        <ol className="site-container mx-auto flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none]">
          {philosophySections.map((section) => (
            <li key={section.id} className="shrink-0">
              <Link
                href={`#${section.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-fg/15 px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-teal-deep hover:bg-teal-deep hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:hover:border-teal-light dark:hover:bg-teal-light dark:hover:text-night"
              >
                {section.title}
              </Link>
            </li>
          ))}
        </ol>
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
