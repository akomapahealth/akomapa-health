import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ResourcesExplorer from "@/components/resources/ResourcesExplorer";

describe("ResourcesExplorer program filter", () => {
  it("starts unfiltered when the server passes no program", () => {
    render(<ResourcesExplorer />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Healthcare Resources",
    );
    expect(screen.getByLabelText("Related Program")).toHaveTextContent(
      /all/i,
    );
  });

  it("preselects the program passed from the server", () => {
    render(<ResourcesExplorer initialProgram="research" />);

    expect(screen.getByLabelText("Related Program")).not.toHaveTextContent(
      /^all/i,
    );
  });
});
