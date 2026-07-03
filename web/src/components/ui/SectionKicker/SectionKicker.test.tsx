import { render, screen } from "@testing-library/react";
import { SectionKicker } from "./SectionKicker";

describe("SectionKicker", () => {
  it("pads the index and formats the label", () => {
    render(<SectionKicker index={1} label="About" />);
    expect(screen.getByText("// 01 — About")).toBeInTheDocument();
  });

  it("does not pad indexes that already have two digits", () => {
    render(<SectionKicker index={12} label="Stack" />);
    expect(screen.getByText("// 12 — Stack")).toBeInTheDocument();
  });

  it("uses a default bottom margin of 12px", () => {
    render(<SectionKicker index={1} label="About" />);
    expect(screen.getByText("// 01 — About")).toHaveStyle({ marginBottom: "12px" });
  });

  it("applies a custom margin when provided", () => {
    render(<SectionKicker index={1} label="About" marginBottom={24} />);
    expect(screen.getByText("// 01 — About")).toHaveStyle({ marginBottom: "24px" });
  });
});
