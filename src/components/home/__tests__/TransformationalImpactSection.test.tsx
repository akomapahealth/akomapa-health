import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TransformationalImpactSection from "@/components/home/TransformationalImpactSection";

describe("TransformationalImpactSection", () => {
  it("renders the approved primary-care impact band with heading and CTA", () => {
    render(<TransformationalImpactSection />);

    const section = screen.getByRole("region", {
      name: "Care beyond screening day.",
    });

    expect(section).toHaveAttribute("data-transformational-impact");
    expect(section).toHaveClass("bg-teal-deep");
    expect(section.querySelector("[data-home-band-marker]")).toBeNull();
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Care beyond screening day.",
      }),
    ).toBeInTheDocument();
    expect(section).toHaveTextContent(
      "Akomapa tracks who gets screened, who reaches care, and how teams stay in touch.",
    );
    expect(
      within(section).getByRole("link", { name: /explore our impact/i }),
    ).toHaveAttribute("href", "/impact");
  });

  it("labels all six approved impact metrics", () => {
    render(<TransformationalImpactSection />);

    const labels = [
      "People screened for chronic disease risk",
      "People identified with previously undetected or untreated hypertension and diabetes",
      "Patients successfully connected to ongoing primary care",
      "Patients successfully followed through community outreach and home visits",
      "Community Learning & Care Hubs",
      "Health professional students trained across seven disciplines",
    ];

    for (const label of labels) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }

    const section = screen.getByRole("region", {
      name: "Care beyond screening day.",
    });
    expect(section.querySelectorAll("dt")).toHaveLength(6);
    expect(section.querySelectorAll("dd")).toHaveLength(6);
    expect(within(section).queryByText("06")).toBeNull();
  });
});
