import { BRAND } from "@/config/brand";

export default function MissionVisionSection() {
  return (
    <section id="mission-vision" aria-labelledby="mission-vision-heading" className="bg-canvas text-fg">
      <div className="site-container mx-auto px-4 py-20 md:py-32">
        <h2 id="mission-vision-heading" className="sr-only">
          Mission &amp; Vision
        </h2>
        <dl>
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <dt className="font-heading text-lg font-medium text-teal-deep dark:text-teal-light lg:col-span-3 lg:pt-3">
              Our Mission
            </dt>
            <dd
              data-motion="words"
              className="font-heading text-[clamp(1.9rem,3.7vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-fg lg:col-span-9"
            >
              {BRAND.mission}
            </dd>
          </div>
          <div className="mt-16 grid gap-6 border-t border-hairline pt-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
            <dt className="font-heading text-lg font-medium text-gold-deep dark:text-gold-light lg:col-span-3">
              Our Vision
            </dt>
            <dd className="max-w-[40ch] text-xl leading-relaxed text-fg-muted md:text-2xl lg:col-span-9">
              {BRAND.vision}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
