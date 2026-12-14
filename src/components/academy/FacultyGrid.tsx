import { Linkedin, Mail } from "lucide-react";
import Image from "@/components/common/Image";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import { academyFaculty } from "@/data/academy";
import type { FacultyMember } from "@/lib/types";

function FacultyCard({ faculty }: { faculty: FacultyMember }) {
  const specialties = faculty.specialties ?? [];
  const linkClass =
    "inline-flex h-11 w-11 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-teal-deep/[0.06] hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:hover:text-teal-light";

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-surface-alt">
        <Image
          src={faculty.image!}
          alt={`${faculty.name}${faculty.title ? `, ${faculty.title}` : ""}`}
          fill
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.035]"
        />
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <h3 className="person-card-name font-heading text-fg">{faculty.name}</h3>
          {faculty.title ? (
            <p className="mt-1.5 text-[0.95rem] leading-snug text-teal-deep dark:text-teal-light">{faculty.title}</p>
          ) : null}
          {faculty.institution ? <p className="mt-1 text-sm text-fg-muted">{faculty.institution}</p> : null}
          {specialties.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {specialties.map((specialty) => (
                <li key={specialty} className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-fg-muted">
                  {specialty}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="-mr-2 -mt-1.5 flex shrink-0">
          {faculty.socialLinks?.linkedin ? (
            <a
              href={faculty.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
              aria-label={`${faculty.name} on LinkedIn`}
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          {faculty.socialLinks?.email ? (
            <a href={`mailto:${faculty.socialLinks.email}`} className={linkClass} aria-label={`Email ${faculty.name}`}>
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

const withPortrait = academyFaculty.filter((faculty) => faculty.image);
const withoutPortrait = academyFaculty.filter((faculty) => !faculty.image);

export default function FacultyGrid() {
  return (
    <EditorialBand tone="cream" id="faculty" aria-labelledby="faculty-heading">
      <SectionIntro
        id="faculty-heading"
        title="Learn From Leaders in the Field"
        lead="Decades of experience across community medicine, health systems, innovation and public health leadership."
      />

      <FadeInStagger className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {withPortrait.map((faculty) => (
          <FadeInStaggerItem key={faculty.id}>
            <FacultyCard faculty={faculty} />
          </FadeInStaggerItem>
        ))}
      </FadeInStagger>

      {withoutPortrait.length > 0 ? (
        <ul className="mt-16 grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {withoutPortrait.map((faculty) => (
            <li key={faculty.id} className="border-b border-hairline py-5 sm:pr-8">
              <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-fg">{faculty.name}</h3>
              {faculty.title ? <p className="mt-1 text-sm text-teal-deep dark:text-teal-light">{faculty.title}</p> : null}
              {faculty.institution ? <p className="mt-0.5 text-sm text-fg-muted">{faculty.institution}</p> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </EditorialBand>
  );
}
