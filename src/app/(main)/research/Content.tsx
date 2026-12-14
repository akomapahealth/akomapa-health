import ResearchContactCta from "@/components/research/ResearchContactCta";
import ResearchHero from "@/components/research/ResearchHero";
import ResearchPaperList from "@/components/research/ResearchPaperList";

export default function Content() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <ResearchHero />
      <ResearchPaperList />
      <ResearchContactCta />
    </div>
  );
}
