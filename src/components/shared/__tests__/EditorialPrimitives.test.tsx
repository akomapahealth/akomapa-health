import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  EditorialArrowLink,
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  editorialButtonClassName,
} from "@/components/shared/EditorialPrimitives";
import {
  HomeBand,
  HomeButton,
  HomeHeading,
} from "@/components/home/_home-ui";

describe("EditorialPrimitives", () => {
  it("renders a semantic flat band without decorative section numbers", () => {
    render(
      <EditorialBand
        tone="teal"
        marker="02"
        aria-labelledby="editorial-heading"
      >
        <EditorialHeading id="editorial-heading">
          Shared editorial language
        </EditorialHeading>
      </EditorialBand>,
    );

    const band = screen.getByRole("region", {
      name: "Shared editorial language",
    });
    expect(band).toHaveAttribute("data-editorial-tone", "teal");
    expect(band).toHaveClass("bg-teal-deep");
    expect(band.className).not.toContain("gradient");
    expect(band.querySelector("[data-editorial-band-marker]")).toBeNull();
    expect(band).not.toHaveTextContent("02");
  });

  it("gives standalone links and buttons durable focus and target sizing", () => {
    render(
      <>
        <EditorialArrowLink href="/about">Read our story</EditorialArrowLink>
        <EditorialButton href="/contact">Contact us</EditorialButton>
        <EditorialButton href="https://example.com" external>
          External resource
        </EditorialButton>
      </>,
    );

    for (const link of screen.getAllByRole("link")) {
      expect(link.className).toMatch(/\bmin-h-1[12]\b/);
      expect(link.className).toContain("focus-visible:ring-2");
    }

    expect(
      screen.getByRole("link", { name: "External resource" }),
    ).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("lets real buttons share the editorial call-to-action styling", () => {
    render(
      <>
        <EditorialButton href="/contact" variant="outline">
          Link action
        </EditorialButton>
        <button
          type="button"
          className={editorialButtonClassName("outline", "w-full")}
        >
          Button action
        </button>
      </>,
    );

    const link = screen.getByRole("link", { name: "Link action" });
    const button = screen.getByRole("button", { name: "Button action" });
    expect(button).toHaveClass("min-h-12", "w-full", "focus-visible:ring-2");
    expect(button.className).toBe(`${link.className} w-full`);
  });

  it("keeps the homepage compatibility exports wired to the neutral core", () => {
    expect(HomeBand).toBe(EditorialBand);
    expect(HomeButton).toBe(EditorialButton);
    expect(HomeHeading).toBe(EditorialHeading);
  });
});
