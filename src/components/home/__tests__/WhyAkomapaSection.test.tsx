import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import WhyAkomapaSection from "@/components/home/WhyAkomapaSection";

const heading = "How care continues.";

const introduction =
  "At our Community Learning & Care Hubs, students learn ethical leadership alongside health professionals at every step of care.";

const steps = [
  {
    marker: "01",
    accent: "teal",
    title: "Screen for risk",
    body: "Teams check for hypertension, diabetes, and related risks. A screening result can signal the need for further assessment.",
  },
  {
    marker: "02",
    accent: "gold",
    title: "Connect people to care",
    body: "Teams make referrals and track whether people reach ongoing primary care.",
  },
  {
    marker: "03",
    accent: "teal",
    title: "Follow up",
    body: "Community outreach and home visits help teams stay in touch with patients after screening day.",
  },
] as const;

const closingStatement =
  "Students practise listening, patient advocacy, and culturally respectful care throughout the journey.";

describe("WhyAkomapaSection", () => {
  it("renders the approved care-and-leadership narrative as a semantic sequence", () => {
    render(<WhyAkomapaSection />);

    const section = screen.getByRole("region", { name: heading });

    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: heading,
      }),
    ).toHaveAttribute("id", "why-akomapa-heading");
    expect(section).toHaveAttribute(
      "aria-labelledby",
      "why-akomapa-heading",
    );
    expect(within(section).getByText(introduction)).toBeVisible();
    expect(within(section).getByText(closingStatement)).toBeVisible();

    const list = within(section).getByRole("list");
    const listItems = within(list).getAllByRole("listitem");

    expect(list.tagName).toBe("OL");
    expect(listItems).toHaveLength(steps.length);

    steps.forEach((step, index) => {
      const listItem = listItems[index];

      expect(within(listItem).getByText(step.marker)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(within(listItem).getByText(step.marker)).toHaveAttribute(
        "data-accent",
        step.accent,
      );
      expect(
        within(listItem).getByRole("heading", {
          level: 3,
          name: step.title,
        }),
      ).toBeVisible();
      expect(within(listItem).getByText(step.body)).toBeVisible();
    });

    expect(within(section).queryByRole("link")).not.toBeInTheDocument();
    expect(within(section).queryByRole("button")).not.toBeInTheDocument();
    expect(
      section.querySelector(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).not.toBeInTheDocument();
  });

  it("keeps every decorative connector hidden from assistive technology", () => {
    render(<WhyAkomapaSection />);

    const section = screen.getByRole("region", { name: heading });
    const connectors = within(section).getAllByTestId(
      "why-akomapa-connector",
    );

    expect(connectors).toHaveLength(2);
    connectors.forEach((connector) => {
      expect(connector).toHaveAttribute("aria-hidden", "true");
    });
  });
});
