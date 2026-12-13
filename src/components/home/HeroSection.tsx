import HeroSlide from "@/components/home/HeroSlide";
import HeroInteractive from "@/components/home/HeroInteractive";
import { cn } from "@/lib/utils";

const BRAND_BACKGROUND = {
  src: "/highlights/Akomapa-28.jpg",
  alt: "Akomapa healthcare professionals working in a community clinic",
};

interface HeroSectionProps {
  height?: "full" | "large" | "medium";
}

const heightClasses: Record<NonNullable<HeroSectionProps["height"]>, string> = {
  full: "lg:h-[calc(100svh-4.5rem)] lg:min-h-[640px] lg:max-h-[960px]",
  large: "lg:h-[80svh] lg:min-h-[560px]",
  medium: "lg:h-[60svh] lg:min-h-[480px]",
};

export default function HeroSection({ height = "full" }: HeroSectionProps) {
  return (
    <section
      className={cn("relative overflow-hidden", heightClasses[height])}
      aria-label="Akomapa homepage hero"
      data-testid="hero-slider"
    >
      <div className="h-full w-full bg-teal-deep">
        <HeroSlide
          content={{
            variant: "brand",
            id: "brand-intro",
            backgroundImage: BRAND_BACKGROUND.src,
            backgroundAlt: BRAND_BACKGROUND.alt,
          }}
          isPrimary
        />
      </div>
      <HeroInteractive />
    </section>
  );
}
