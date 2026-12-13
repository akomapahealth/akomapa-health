import { FadeIn } from "@/components/animations";
import Image from "@/components/common/Image";
import {
  HomeArrowLink,
  HomeBand,
  HomeEyebrow,
  HomeHeading,
  HomeLead,
} from "@/components/home/_home-ui";

const values = [
  { name: "Empathy" },
  { name: "Equity" },
  { name: "Excellence" },
] as const;

export default function AkomapaMeaningSection() {
  const headingId = "akomapa-meaning-heading";

  return (
    <HomeBand
      tone="cream"
      marker="06"
      aria-labelledby={headingId}
      data-values-section
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-7">
          <div data-values-copy>
            <HomeEyebrow tone="gold">Our Values</HomeEyebrow>
            <HomeHeading
              id={headingId}
              className="mt-4 max-w-3xl lg:text-[3.2rem]"
            >
              Akomapa means &quot;A Good Heart.&quot;
            </HomeHeading>
            <div className="mt-6 max-w-2xl space-y-5">
              <HomeLead>
                In Akan, Akomapa represents more than compassion. It reflects our
                belief that meaningful healthcare begins with both clinical
                excellence and moral leadership.
              </HomeLead>
              <HomeLead>
                We believe every person deserves compassionate care, every
                community deserves equitable access to high-quality healthcare,
                and every health professional has a responsibility to lead with
                humility, integrity, and service.
              </HomeLead>
            </div>

            <ul
              aria-label="Akomapa values"
              data-values-list
              className="mt-9 grid border-y border-teal/25 sm:grid-cols-3 dark:border-teal-light/25"
            >
              {values.map((value, index) => (
                <li
                  key={value.name}
                  className={`flex min-h-24 flex-col justify-end border-teal/25 py-5 sm:px-5 dark:border-teal-light/25 ${
                    index > 0 ? "border-t sm:border-l sm:border-t-0" : ""
                  }`}
                >
                  <span className="font-heading text-2xl font-medium text-teal dark:text-teal-light">
                    {value.name}
                  </span>
                </li>
              ))}
            </ul>

            <HomeArrowLink href="/about" className="mt-8">
              Our story
            </HomeArrowLink>
          </div>
        </FadeIn>

        <FadeIn direction="left" className="lg:col-span-5">
          <div
            data-values-image
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[var(--radius-card)] bg-surface-alt"
          >
            <Image
              src="/highlights/Akomapa-48.jpg"
              alt="Akomapa health professionals offering compassionate community care"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-deep/85 to-transparent px-5 pb-5 pt-16 text-paper">
              <p className="font-heading text-lg font-medium text-gold-light">
                Nya Akomapa
              </p>
              <p className="font-serif text-base italic text-paper/85">
                &ldquo;Have a good heart&rdquo;
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </HomeBand>
  );
}
