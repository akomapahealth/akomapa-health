import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ResourceEntry from "@/components/resources/ResourceEntry";
import ResourcesLibrary, {
  SEARCH_THRESHOLD,
} from "@/components/resources/ResourcesLibrary";
import { resources } from "@/data/resources";
import type { Resource } from "@/lib/types";

function makeResource(overrides: Partial<Resource> & Pick<Resource, "id">): Resource {
  return {
    title: `Resource ${overrides.id}`,
    summary: "A short summary.",
    category: "Research",
    format: "Toolkit",
    date: "January 2026",
    downloadUrl: "/documents/research.pdf",
    ...overrides,
  };
}

describe("ResourcesLibrary", () => {
  it("lists the real resources without filters while the library is small", () => {
    render(<ResourcesLibrary resources={resources} />);

    expect(screen.getAllByRole("article")).toHaveLength(resources.length);
    expect(
      screen.queryByRole("group", { name: /filter resources/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Search resources")).not.toBeInTheDocument();
    expect(screen.getByText(`${resources.length} resources`)).toBeInTheDocument();
  });

  it("shows category filters once there are two categories", async () => {
    const user = userEvent.setup();
    render(
      <ResourcesLibrary
        resources={[
          makeResource({ id: "a", category: "Research", title: "Hypertension study" }),
          makeResource({ id: "b", category: "Training guides", title: "Screening guide" }),
        ]}
      />,
    );

    const filters = screen.getByRole("group", { name: "Filter resources by category" });
    await user.click(within(filters).getByRole("button", { name: "Training guides" }));

    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Screening guide" })).toBeInTheDocument();
    expect(screen.getByText("Showing 1 of 2 resources")).toBeInTheDocument();
    expect(
      within(filters).getByRole("button", { name: /Training guides/ }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("adds search once the library is long, with a way back from no results", async () => {
    const user = userEvent.setup();
    const many = Array.from({ length: SEARCH_THRESHOLD }, (_, index) =>
      makeResource({ id: String(index), title: index === 3 ? "Diabetes self-care guide" : `Item ${index}` }),
    );
    render(<ResourcesLibrary resources={many} />);

    const search = screen.getByLabelText("Search resources");
    await user.type(search, "diabetes");
    expect(screen.getAllByRole("article")).toHaveLength(1);

    await user.clear(search);
    await user.type(search, "zzzz-no-match");
    expect(screen.getByRole("heading", { name: "No resources match" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getAllByRole("article")).toHaveLength(SEARCH_THRESHOLD);
    expect(search).toHaveValue("");
  });

  it("explains that resources are coming when the library is empty", () => {
    render(<ResourcesLibrary resources={[]} />);

    expect(
      screen.getByRole("heading", { name: "Resources are on the way" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Clear filters" })).not.toBeInTheDocument();
  });
});

describe("ResourceEntry", () => {
  it("offers the detail page, the PDF and the publisher original", () => {
    const paper = resources.find((resource) => resource.externalUrl && resource.downloadUrl);
    expect(paper).toBeTruthy();
    render(<ResourceEntry resource={paper!} />);

    const article = screen.getByRole("article", { name: paper!.title });
    expect(
      within(article).getByRole("link", { name: `Read the paper: ${paper!.title}` }),
    ).toHaveAttribute("href", paper!.href);

    const download = within(article).getByRole("link", { name: `Download PDF: ${paper!.title}` });
    expect(download).toHaveAttribute("href", paper!.downloadUrl);
    expect(download).toHaveAttribute("download");

    const original = within(article).getByRole("link", { name: /opens in a new tab/ });
    expect(original).toHaveAttribute("href", paper!.externalUrl);
    expect(original).toHaveAttribute("target", "_blank");
    expect(original).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("uses neutral labels for materials that are not papers or PDFs", () => {
    render(
      <ResourceEntry
        resource={makeResource({
          id: "guide",
          category: "Training guides",
          href: "/research/student-led-interventions",
          downloadUrl: "/documents/toolkit.zip",
        })}
      />,
    );

    expect(screen.getByRole("link", { name: /^Open resource/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Download:/ })).toBeInTheDocument();
  });
});
