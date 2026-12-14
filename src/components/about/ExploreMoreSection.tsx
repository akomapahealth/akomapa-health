import Link from "next/link";
import { EditorialArrow } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import { exploreMoreCards } from "@/data/about";

export default function ExploreMoreSection() {
  return (
    <section id="explore-more" aria-labelledby="explore-more-heading" className="bg-night-deep text-paper">
      <div className="site-container mx-auto px-4 py-20 md:py-28">
        <SectionIntro
          id="explore-more-heading"
          title="Learn About Our Foundation"
          lead="Our philosophy, people, impact and partners."
        />
        <ul className="mt-14 border-t border-paper/20">
          {exploreMoreCards.map((card) => (
            <li key={card.id} className="border-b border-paper/20">
              <Link
                href={card.href}
                className="group grid min-h-11 gap-3 py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus md:grid-cols-12 md:items-center md:gap-8 md:py-9"
              >
                <h3 className="font-heading text-[clamp(1.9rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.035em] text-paper transition-colors duration-300 group-hover:text-gold-light md:col-span-6">
                  {card.title}
                </h3>
                <p className="max-w-[44ch] text-paper/72 md:col-span-5">{card.description}</p>
                <span className="hidden justify-self-end md:col-span-1 md:inline-flex">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-paper/30 transition-[background-color,border-color,color,transform] duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-night group-hover:translate-x-1">
                    <EditorialArrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
