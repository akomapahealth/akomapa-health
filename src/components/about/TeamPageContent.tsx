import TeamHeroNetwork, { type ConstellationPerson } from "@/components/about/TeamHeroNetwork";
import TeamMemberDialog from "@/components/about/TeamMemberDialog";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";
import PageIntro from "@/components/shared/PageIntro";
import SectionIntro from "@/components/shared/SectionIntro";
import ClosingCall from "@/components/shared/ClosingCall";
import {
  advisoryBoardMembers,
  executiveLeadership,
  internationalLeadership,
  teamDepartments,
} from "@/data/team";

const isPlaceholder = (src: string) => /placeholder/i.test(src);

/** Everyone on the page with a real portrait, grouped the way the directory is. */
const constellationPeople: ConstellationPerson[] = [
  ...[...executiveLeadership, ...internationalLeadership].map((m) => ({ ...m, group: "leadership" })),
  ...teamDepartments.flatMap((d) => d.members.map((m) => ({ ...m, group: d.name }))),
]
  .filter((p) => !isPlaceholder(p.image))
  .map(({ id, name, title, image, group }) => ({ id, name, title, image, group }));

const memberCount =
  executiveLeadership.length +
  internationalLeadership.length +
  teamDepartments.reduce((n, d) => n + d.members.length, 0);

export default function TeamPageContent() {
  return (
    <div data-rebrand-page className="bg-canvas text-fg">
      <PageIntro
        id="team-hero-heading"
        layout="split"
        title="The people behind the care."
        lead={
          <p>
            Students, clinicians and builders from Cape Coast to Yale, working
            with communities in Ghana. {memberCount} people across leadership
            and {teamDepartments.length} departments.
          </p>
        }
        actions={
          <>
            <EditorialButton href="/contact" variant="solid">
              Meet with Us
            </EditorialButton>
            <EditorialButton href="/get-involved" variant="amber">
              Join the Movement
            </EditorialButton>
          </>
        }
        media={<TeamHeroNetwork people={constellationPeople} />}
      />

      <nav
        aria-label="Team directory"
        className="sticky top-[4.75rem] z-20 border-y border-hairline bg-canvas/85 backdrop-blur-md"
      >
        <div className="site-container mx-auto flex gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
          {[
            ["executive-team-heading", "Leadership"],
            ["team-members-heading", "Departments"],
            ["advisory-board-heading", "Advisory board"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold text-fg-muted transition-colors hover:bg-teal-deep/[0.06] hover:text-teal-deep focus-visible:outline-2 focus-visible:outline-focus dark:hover:text-teal-light"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section
        data-team-section="executive"
        aria-labelledby="executive-team-heading"
        className="scroll-mt-32 bg-canvas"
      >
        <div className="site-container mx-auto px-4 py-20 md:py-28">
          <SectionIntro
            id="executive-team-heading"
            title="Leadership"
            lead="The founders who built the Akomapa model, and the country managers who keep it rooted in Ghana."
          />
          <FadeInStagger className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {executiveLeadership.map((member) => (
              <FadeInStaggerItem key={member.id} className="h-full">
                <TeamMemberDialog member={member} />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>

          <div
            data-team-section="international"
            aria-labelledby="international-team-heading"
            role="region"
            className="mt-20 grid gap-8 border-t border-hairline pt-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-3">
              <h3 id="international-team-heading" className="font-heading text-2xl font-medium tracking-[-0.02em]">
                International
              </h3>
              <p className="mt-2 text-fg-muted">Country managers, Ghana</p>
            </div>
            <FadeInStagger className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-9 lg:grid-cols-4">
              {internationalLeadership.map((member) => (
                <FadeInStaggerItem key={member.id} className="h-full">
                  <TeamMemberDialog member={member} appearance="member" />
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </div>
        </div>
      </section>

      <section
        data-team-section="departments"
        aria-labelledby="team-members-heading"
        className="scroll-mt-32 bg-surface-alt"
      >
        <div className="site-container mx-auto px-4 py-20 md:py-28">
          <SectionIntro
            id="team-members-heading"
            title="Departments"
            lead={`${teamDepartments.length} teams turning shared purpose into daily practice: education, research, technology, partnerships and the operations behind them.`}
          />
          <div className="mt-14 border-b border-hairline">
            {teamDepartments.map((department) => (
              <section
                key={department.id}
                data-team-department={department.id}
                aria-labelledby={`department-${department.id}`}
                className="dept-row"
              >
                <div className="dept-row-label">
                  <h3
                    id={`department-${department.id}`}
                    className="font-heading text-2xl font-medium tracking-[-0.02em] md:text-[1.75rem]"
                  >
                    {department.name}
                  </h3>
                  <p className="mt-1 text-sm text-fg-muted">
                    {department.members.length}{" "}
                    {department.members.length === 1 ? "person" : "people"}
                  </p>
                </div>
                <FadeInStagger className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 xl:grid-cols-4">
                  {department.members.map((member) => (
                    <FadeInStaggerItem key={member.id} className="h-full min-w-0">
                      <TeamMemberDialog member={member} appearance="member" />
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section
        data-team-section="advisor"
        aria-labelledby="advisory-board-heading"
        className="scroll-mt-32 bg-night-deep text-paper"
      >
        <div className="site-container mx-auto px-4 py-20 md:py-28">
          <SectionIntro
            id="advisory-board-heading"
            title="Advisory Board"
            lead="Faculty and leaders from partner institutions who keep the work clinically sound and academically rigorous."
          />
          <FadeInStagger className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
            {advisoryBoardMembers.map((member) => (
              <FadeInStaggerItem key={member.id} className="h-full">
                <TeamMemberDialog member={member} appearance="advisor" />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      <ClosingCall
        id="team-cta-heading"
        statement="Bring your skills to the work."
        body="Faculty, mentors, collaborators and students who believe in ethical, student-powered care."
        actions={[
          { label: "Apply to Serve", href: "/get-involved" },
          { label: "Partner with Akomapa", href: "/partnerships" },
        ]}
      />
    </div>
  );
}
