import { describe, expect, it } from "vitest";
import { targetShare } from "@/components/impact/TargetProgress";

describe("targetShare", () => {
  it("reads display values with separators and suffixes", () => {
    expect(targetShare("300+", "3,000+")).toBeCloseTo(0.1);
  });
  it("caps at the target and ignores non-numeric values", () => {
    expect(targetShare("40", "30")).toBe(1);
    expect(targetShare("—", "30")).toBeNull();
  });
});
