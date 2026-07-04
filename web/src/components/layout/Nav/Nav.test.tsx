import userEvent from "@testing-library/user-event";
import { act, render, screen } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { Nav } from "./Nav";

describe("Nav", () => {
  it("renders the section links and hire CTA from the active language", () => {
    render(<Nav />);

    expect(screen.getByRole("link", { name: content.en.nav.about })).toHaveAttribute(
      "href",
      "#about",
    );
    expect(screen.getByRole("link", { name: content.en.nav.experience })).toHaveAttribute(
      "href",
      "#experience",
    );
    expect(screen.getByRole("link", { name: content.en.nav.project })).toHaveAttribute(
      "href",
      "#project",
    );
    expect(screen.getByRole("link", { name: content.en.nav.stack })).toHaveAttribute(
      "href",
      "#stack",
    );
    expect(screen.getByRole("link", { name: content.en.nav.hire })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("switches the nav text and the language indicator when the toggle is clicked", async () => {
    const user = userEvent.setup();
    render(<Nav />);

    expect(screen.getByText("EN")).toBeInTheDocument();

    await act(async () => {
      await user.click(screen.getByRole("button"));
    });

    expect(screen.getByText("ES")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: content.es.nav.about })).toHaveAttribute(
      "href",
      "#about",
    );
  });
});
