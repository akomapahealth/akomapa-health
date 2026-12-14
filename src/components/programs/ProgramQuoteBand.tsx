import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  type EditorialBandTone,
} from "@/components/shared/EditorialPrimitives";

type ProgramQuoteBandProps = {
  eyebrow?: string;
  quote: string;
  attribution: string;
  role?: string;
  image?: string;
  imageAlt?: string;
  tone?: EditorialBandTone;
  marker?: string;
  id?: string;
  className?: string;
};

export default function ProgramQuoteBand({
  eyebrow = "From the Founders",
  quote,
  attribution,
  role,
  image,
  imageAlt,
  tone = "cream",
  marker,
  id = "program-quote",
  className,
}: ProgramQuoteBandProps) {
  const onDark = tone === "teal" || tone === "onyx";

  return (
    <EditorialBand
      tone={tone}
      marker={marker}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={className}
    >
      <FadeIn>
        <h2 id={`${id}-heading`} className="sr-only">
          {eyebrow}
        </h2>

        <span
          aria-hidden="true"
          className={`block font-heading text-[7rem] leading-[0.7] md:text-[9rem] ${onDark ? "text-gold-light/80" : "text-gold"}`}
        >
          &ldquo;
        </span>
        <blockquote
          data-motion="words"
          className={`mt-2 max-w-5xl font-heading text-[clamp(1.75rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.03em] ${
            onDark
              ? "text-paper"
              : "text-night dark:text-paper"
          }`}
        >
          &quot;{quote}&quot;
        </blockquote>

        <footer className="mt-10 flex items-center gap-4">
          {image ? (
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-mist dark:bg-ink">
              <Image
                src={image}
                alt={imageAlt ?? ""}
                width={56}
                height={56}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
          <div>
            <cite
              className={`not-italic font-heading text-lg font-medium ${
                onDark
                  ? "text-paper"
                  : "text-night dark:text-paper"
              }`}
            >
              {attribution}
            </cite>
            {role ? (
              <p
                className={`text-sm ${
                  onDark
                    ? "text-paper/75"
                    : "text-ink/75 dark:text-mist/75"
                }`}
              >
                {role}
              </p>
            ) : null}
          </div>
        </footer>
      </FadeIn>
    </EditorialBand>
  );
}
