import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import HeroSlide, { type HeroSlideContent } from "@/components/home/HeroSlide";
import { BRAND } from "@/config/brand";

const brandSlide: HeroSlideContent = {
  variant: "brand",
  id: "brand-intro",
  backgroundImage: "/test/bg.jpg",
  backgroundAlt: "Brand background",
};

describe("HeroSlide", () => {
  it("renders the headline and the two primary CTAs", () => {
    render(<HeroSlide content={brandSlide} isPrimary />);
    expect(screen.getByAltText(brandSlide.backgroundAlt)).toHaveAttribute(
      "loading",
      "eager",
    );
    expect(
      screen.getByRole("heading", { level: 1, name: BRAND.heroHeadline }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: new RegExp(BRAND.heroPrimaryCTA.label, "i"),
      }),
    ).toHaveAttribute("href", "/academy");
    expect(
      screen.getByRole("link", {
        name: new RegExp(BRAND.heroSecondaryCTA.label, "i"),
      }),
    ).toHaveAttribute("href", "/partnerships");
  });

  it("exposes each care step once and keeps the gold pulse copy hidden", () => {
    const { container } = render(<HeroSlide content={brandSlide} isPrimary />);
    const steps = screen.getByRole("list", { name: "The Akomapa model of care" });
    expect(within(steps).getAllByRole("link")).toHaveLength(4);

    const pulse = container.querySelector(".opening-path-pulse");
    expect(pulse).toHaveAttribute("aria-hidden", "true");
    expect(pulse?.querySelector("a")).toBeNull();
    // The line itself must not wait for a scroll-triggered draw.
    expect(container.querySelector(".opening-path [data-motion]")).toBeNull();
  });
});
