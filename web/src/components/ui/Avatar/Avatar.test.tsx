import { render, screen } from "@testing-library/react";
import { AvatarDesktop, AvatarMobile } from "./Avatar";

describe("Avatar", () => {
  it("AvatarMobile renders the photo", () => {
    render(<AvatarMobile />);
    expect(screen.getByAltText("Sergio Rivera")).toBeInTheDocument();
  });

  it("AvatarDesktop renders the photo and the floating chip text", () => {
    render(<AvatarDesktop floatChip="Hi there!" />);
    expect(screen.getByAltText("Sergio Rivera")).toBeInTheDocument();
    expect(screen.getByText("Hi there!")).toBeInTheDocument();
  });
});
