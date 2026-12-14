import ContactForm from "@/components/contact/ContactForm";
import LocationMap from "@/components/contact/LocationMap";
import { FadeIn } from "@/components/animations";
import PageIntro from "@/components/shared/PageIntro";
import { editorialContactLinkClassName } from "@/components/shared/editorialFormStyles";
import { CONTACT } from "@/config/contact";
import { cn } from "@/lib/utils";

const linkClass =
  "transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:hover:text-gold-light";

export default function Content() {
  return (
    <div data-rebrand-page className="bg-canvas text-fg">
      <PageIntro
        id="contact-hero-heading"
        title="Get in touch with us."
        lead={<p>Questions about our programs, partnerships or volunteering? Write to us and the team will reply.</p>}
        footer={
          <a
            href={CONTACT.email.href}
            className={cn(
              editorialContactLinkClassName,
              linkClass,
              "inline-block break-all font-heading text-[clamp(1.6rem,3.2vw,2.75rem)] font-medium leading-tight tracking-[-0.03em] text-teal-deep underline decoration-teal-deep/25 underline-offset-[0.18em] dark:text-teal-light",
            )}
          >
            {CONTACT.email.display}
          </a>
        }
      />

      <section id="contact-form" aria-labelledby="contact-form-heading" className="scroll-mt-20 bg-surface-alt">
        <div className="site-container mx-auto grid gap-14 px-4 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-7">
            <h2 id="contact-form-heading" className="sr-only">
              Send us a message
            </h2>
            <ContactForm showDetails={false} />
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-5">
            <h2 id="contact-info-heading" className="font-heading text-2xl font-medium tracking-[-0.02em]">
              Our Information
            </h2>
            <div className="mt-6 border-t border-hairline">
              {CONTACT.offices.map((office) => (
                <div key={office.id} className="grid gap-2 border-b border-hairline py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <h3 className="font-heading text-lg font-medium">{office.label}</h3>
                  <div>
                    <address className="not-italic leading-relaxed text-fg-muted">
                      {office.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={office.phone.href}
                      className={cn(editorialContactLinkClassName, linkClass, "mt-1 flex h-11 w-fit items-center whitespace-nowrap font-semibold text-teal dark:text-teal-light")}
                    >
                      {office.phone.display}
                    </a>
                  </div>
                </div>
              ))}
              <div className="grid gap-2 border-b border-hairline py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <h3 className="font-heading text-lg font-medium">Office Hours</h3>
                <p className="leading-relaxed text-fg-muted">
                  Monday - Friday: 8:00 AM - 5:00 PM
                  <br />
                  Saturday: 7:00 AM - 1:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
            <div className="mt-8 h-80 overflow-hidden rounded-[1.5rem] border border-hairline md:h-96">
              <LocationMap />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
