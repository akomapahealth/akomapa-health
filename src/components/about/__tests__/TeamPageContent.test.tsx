import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TeamPageContent from "@/components/about/TeamPageContent";
import { buildConstellation } from "@/components/about/TeamHeroNetwork";

describe("TeamPageContent", () => {
  it("lays the directory out as rings: leadership inside, departments as outer arcs", () => {
    const person = (id: string, group: string) => ({ id, name: id, title: "", image: "/x.jpg", group });
    const { nodes, arcs, groups } = buildConstellation([
      person("a", "leadership"),
      person("b", "leadership"),
      person("c", "Research"),
      person("d", "Research"),
      person("e", "Legal"),
    ]);
    expect(groups).toEqual(["Research", "Legal"]);
    expect(arcs.map((arc) => arc.group)).toEqual(["Research", "Legal"]);
    expect(nodes.filter((n) => n.ring === 1)).toHaveLength(2);
    expect(nodes.filter((n) => n.ring === 2)).toHaveLength(3);
    for (const node of nodes) {
      const r = Math.hypot(node.x - 50, node.y - 50);
      expect(r).toBeCloseTo(node.ring === 1 ? 21 : 42, 0);
    }
    expect(buildConstellation([]).nodes).toEqual([]);
  });
  it("renders the canonical directory groups in editorial order", () => {
    const { container } = render(<TeamPageContent />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelectorAll("[data-team-node-network]")).toHaveLength(
      1,
    );
    expect(
      container.querySelector("[data-team-node-network]"),
    ).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("heading", { name: "Leadership" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "International" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Departments" })).toBeInTheDocument();
    expect(screen.getByText("Advisory Board")).toBeInTheDocument();
    expect(
      Array.from(container.querySelectorAll("[data-team-section]")).map(
        (section) => section.getAttribute("data-team-section"),
      ),
    ).toEqual(["executive", "international", "departments", "advisor"]);
    expect(
      container.querySelectorAll('[data-team-role-category="executive"]'),
    ).toHaveLength(3);
    expect(
      container.querySelectorAll('[data-team-role-category="international"]'),
    ).toHaveLength(2);
    expect(
      container.querySelectorAll('[data-team-role-category="member"]'),
    ).toHaveLength(18);
    expect(
      container.querySelectorAll('[data-team-role-category="advisor"]'),
    ).toHaveLength(8);
    expect(
      screen.getByRole("link", { name: "Meet with Us" }),
    ).toHaveAttribute("href", "/contact");
    expect(
      screen.getByRole("link", { name: "Join the Movement" }),
    ).toHaveAttribute("href", "/get-involved");
  });

  it("renders department profiles from canonical data", () => {
    render(<TeamPageContent />);

    const wilfred = screen
      .getByRole("heading", { name: "Wilfred Obeng" })
      .closest("article");
    expect(wilfred).toHaveAttribute("data-team-role-category", "member");
    expect(
      within(wilfred!).getByText("Medical Student, University of Cape Coast"),
    ).toBeInTheDocument();
    expect(
      within(wilfred!).getByAltText("Headshot of Wilfred Obeng, Clinical Standards Lead"),
    ).toHaveClass("object-cover", "object-center");
    expect(
      within(wilfred!).getByRole("button", { name: "Read Wilfred Obeng's bio" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "David Ofosu" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hafiz Shaban" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Getwell Ebiram Essuman" })).toBeInTheDocument();
    expect(screen.getAllByText("Country Manager (Ghana)", { exact: true })).toHaveLength(2);
  });

  it("renders decorative network portraits with empty alternatives", () => {
    const { container } = render(<TeamPageContent />);
    const network = container.querySelector("[data-team-node-network]");
    const portraitFrames =
      network?.querySelectorAll("[data-team-node-portrait]") ?? [];
    const portraits = network?.querySelectorAll("img") ?? [];

    expect(portraitFrames.length).toBeGreaterThanOrEqual(20);
    expect(portraits).toHaveLength(portraitFrames.length);
    for (const portrait of portraits) {
      expect(portrait).toHaveAttribute("alt", "");
      expect(portrait).not.toHaveAttribute("data-nimg", "fill");
    }
  });
});
