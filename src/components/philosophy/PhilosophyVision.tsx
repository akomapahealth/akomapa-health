import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";

export default function PhilosophyVision() {
  return (
    <EditorialBand
      tone="onyx"
      aria-labelledby="philosophy-vision-heading"
      className="border-t border-teal-light/35"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-8">
          <EditorialHeading
            id="philosophy-vision-heading"
            className="max-w-4xl text-paper"
          >
            Transform how global health is taught, practiced, and led.
          </EditorialHeading>
          <EditorialLead className="mt-6 max-w-3xl text-paper/80 dark:text-paper/80">
            Akomapa is building a movement where students, faculty, health
            professionals, and communities learn together, lead ethically, and
            strengthen systems that last beyond any single project.
          </EditorialLead>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <EditorialButton
            href="/get-involved"
            variant="amber"
            className="focus-visible:ring-gold-light"
          >
            Join Us
          </EditorialButton>
          <EditorialButton
            href="/partnerships"
            variant="outline-light"
            className="focus-visible:ring-gold-light"
          >
            Partner With Us
          </EditorialButton>
        </div>
      </div>
    </EditorialBand>
  );
}
