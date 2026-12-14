import PageIntro, { IntroFacts } from "@/components/shared/PageIntro";
import NewsCategoryListing from "@/components/news/NewsCategoryListing";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { getNewsOnlyItems } from "@/data/unified-news";

const allItems = getNewsOnlyItems();

export default function Content() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <PageIntro
        id="news-hero-heading"
        title="News from the frontlines"
        lead={<p>Updates from our teams, students and community partners.</p>}
        actions={
          <EditorialButton href="/get-involved" variant="amber">
            Get Involved
          </EditorialButton>
        }
        footer={
          <IntroFacts
            items={[{ value: allItems.length, label: `${allItems.length === 1 ? "story" : "stories"}: field notes, wins and program news` }]}
          />
        }
        image={{ src: "/highlights/Akomapa-2.jpg", alt: "Akomapa community health activities", position: "50% 40%" }}
      />

      <NewsCategoryListing />

      <EditorialBand
        tone="onyx"
        aria-labelledby="news-cta-heading"
        className="border-t border-paper/10"
      >
        <FadeIn className="max-w-3xl">
          <EditorialHeading id="news-cta-heading" className="text-paper">
            Want to Be Part of the Story?
          </EditorialHeading>
          <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
            Join our movement of student leaders transforming healthcare
            delivery in underserved communities.
          </EditorialLead>
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <EditorialButton href="/get-involved" variant="amber">
              Join Our Movement
            </EditorialButton>
            <EditorialButton href="/contact" variant="outline-light">
              Contact Us
            </EditorialButton>
          </div>
        </FadeIn>
      </EditorialBand>
    </div>
  );
}
