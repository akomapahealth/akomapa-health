import { Linkedin, Mail } from "lucide-react";
import Image from "@/components/common/Image";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { academyFaculty } from "@/data/academy";
import type { FacultyMember } from "@/lib/types";

function FacultyCard({ faculty }: { faculty: FacultyMember }) {
  const hasLinks = faculty.socialLinks?.linkedin || faculty.socialLinks?.email;
  const specialties = faculty.specialties ?? [];

  return (
    <article className="flex h-full flex-col border-t border-night/15 pt-6 dark:border-paper/20">
      {faculty.image ? (
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-night/10 bg-mist dark:border-paper/15 dark:bg-ink">
          <Image
            src={faculty.image}
            alt={`${faculty.name}${faculty.title ? `, ${faculty.title}` : ""}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col gap-2 pt-5">
        {faculty.institution ? (
          <p className="font-subheading text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
            {faculty.institution}
          </p>
        ) : null}
        <h3 className="font-heading text-xl font-medium leading-snug text-night dark:text-paper">
          {faculty.name}
        </h3>
        {faculty.title ? (
          <p className="text-sm leading-relaxed text-ink/80 dark:text-mist/80">
            {faculty.title}
          </p>
        ) : null}

        {specialties.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {specialties.map((specialty) => (
              <li
                key={specialty}
                className="text-xs leading-relaxed text-ink/70 dark:text-mist/70"
              >
                {specialty}
              </li>
            ))}
          </ul>
        ) : null}

        {hasLinks ? (
          <div className="mt-auto flex items-center gap-3 pt-4">
            {faculty.socialLinks?.linkedin ? (
              <a
                href={faculty.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-night/15 text-night transition-colors hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:border-paper/25 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light"
                aria-label={`${faculty.name} on LinkedIn`}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {faculty.socialLinks?.email ? (
              <a
                href={`mailto:${faculty.socialLinks.email}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-night/15 text-night transition-colors hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:border-paper/25 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light"
                aria-label={`Email ${faculty.name}`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function FacultyGrid() {
  return (
    <EditorialBand
      tone="cream"
      marker="03"
      id="faculty"
      aria-labelledby="faculty-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialEyebrow className="text-teal-deep dark:text-teal-light">
            Faculty
          </EditorialEyebrow>
          <EditorialHeading id="faculty-heading" className="mt-4">
            Learn From Leaders in the Field
          </EditorialHeading>
          <EditorialLead className="mt-5">
            Our faculty bring decades of experience across community medicine,
            health systems, innovation, and public health leadership.
          </EditorialLead>
        </div>
      </FadeIn>

      <FadeInStagger className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
        {academyFaculty.map((faculty) => (
          <FadeInStaggerItem key={faculty.id}>
            <FacultyCard faculty={faculty} />
          </FadeInStaggerItem>
        ))}
      </FadeInStagger>
    </EditorialBand>
  );
}
