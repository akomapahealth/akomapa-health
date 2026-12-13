import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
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
        <EditorialEyebrow
          tone={onDark ? "gold" : "teal"}
          className={onDark ? "text-gold-light" : undefined}
        >
          {eyebrow}
        </EditorialEyebrow>
        <h2 id={`${id}-heading`} className="sr-only">
          {eyebrow}
        </h2>

        <blockquote
          className={`mt-6 max-w-4xl border-l-2 border-gold pl-6 font-heading text-xl leading-relaxed md:text-2xl ${
            onDark
              ? "text-paper"
              : "text-night dark:text-paper"
          }`}
        >
          &quot;{quote}&quot;
        </blockquote>

        <footer className="mt-8 flex items-center gap-4">
          {image ? (
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-mist dark:bg-ink">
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
