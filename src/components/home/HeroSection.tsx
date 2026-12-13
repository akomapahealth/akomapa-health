import HeroSlide from "@/components/home/HeroSlide";
import HeroInteractive from "@/components/home/HeroInteractive";
import { cn } from "@/lib/utils";

const BRAND_BACKGROUND = {
  src: "/highlights/Akomapa-10.jpg",
  alt: "Akomapa volunteers and clinicians smiling together at a community screening",
};

interface HeroSectionProps {
  height?: "full" | "large" | "medium";
}

const heightClasses: Record<NonNullable<HeroSectionProps["height"]>, string> = {
  full: "[--opening-height:100svh]",
  large: "[--opening-height:80svh]",
  medium: "[--opening-height:60svh]",
};

export default function HeroSection({ height = "full" }: HeroSectionProps) {
  return (
    <section
      className={cn(
        "home-opening relative overflow-clip",
        heightClasses[height],
      )}
      aria-label="Akomapa homepage hero"
      data-testid="hero-slider"
    >
      <div className="h-full w-full bg-night-deep">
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
