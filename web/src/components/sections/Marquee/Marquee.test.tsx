import { render, screen } from "@testing-library/react";
import { Marquee } from "./Marquee";

describe("Marquee", () => {
  it("renders the tech list twice for a seamless loop, with the duplicate hidden from a11y", () => {
    render(<Marquee />);

    const items = screen.getAllByText(/Swift ✦ TypeScript/);
    expect(items).toHaveLength(2);
    expect(items[0]).not.toHaveAttribute("aria-hidden");
    expect(items[1]).toHaveAttribute("aria-hidden", "true");
  });
});
