import { expect, it } from "vitest";
import { render } from "@testing-library/react";
import PulseRule from "@/components/shared/PulseRule";

it("renders the whole line without waiting for a scroll-triggered draw", () => {
  const { container } = render(<PulseRule />);
  expect(container.querySelector("[data-motion]")).toBeNull();
  expect(container.querySelectorAll("path")).toHaveLength(2);
});
