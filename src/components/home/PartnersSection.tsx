import NextImage from "next/image";
import {
  HomeArrowLink,
  HomeBand,
  HomeHeading,
} from "@/components/home/_home-ui";
import { academicAndResearchPartnerLogos } from "@/data/partnerships";

export default function PartnersSection() {
  const headingId = "partners-heading";
  return (
    <HomeBand tone="aqua" aria-labelledby={headingId}>
      <div className="mx-auto max-w-2xl text-center">
        <HomeHeading id={headingId} data-motion="lines">
          Designed with evidence. <em>Driven by collaboration.</em>
        </HomeHeading>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/80 dark:text-mist/80 md:text-lg">
          We work with leading universities, ministries of health, and
          student-powered clinics worldwide to generate the evidence that powers
          Akomapa&rsquo;s model.
        </p>
      </div>

      <p className="mt-12 text-center font-body text-sm text-fg-muted">
        In collaboration with
      </p>

      <div data-testid="partner-logos" className="mt-8">
        <ul
          data-motion="rise"
          className="grid grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-4"
          aria-label="Partner and collaborator logos"
        >
          {academicAndResearchPartnerLogos.map((partner) => (
            <li key={partner.name} className="relative h-24 dark:rounded-xl dark:bg-white">
              <NextImage
                src={partner.logo}
                alt={`${partner.name} logo`}
                fill
                sizes="(min-width: 768px) 224px, 45vw"
                className="object-contain p-4"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 text-center">
        <HomeArrowLink href="/research" className="justify-center">
          Explore our science
        </HomeArrowLink>
      </div>
    </HomeBand>
  );
}
