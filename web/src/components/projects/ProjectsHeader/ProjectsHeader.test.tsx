import userEvent from "@testing-library/user-event";
import { act, render, screen } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { ProjectsHeader } from "./ProjectsHeader";

describe("ProjectsHeader", () => {
  it("renders the back link and brand pointing to the homepage", () => {
    render(<ProjectsHeader />);

    expect(screen.getByRole("link", { name: content.en.proj.backLabel })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: /SR/ })).toHaveAttribute("href", "/");
  });

  it("switches the back label and the language indicator when the toggle is clicked", async () => {
    const user = userEvent.setup();
    render(<ProjectsHeader />);

    expect(screen.getByText("EN")).toBeInTheDocument();

    await act(async () => {
      await user.click(screen.getByRole("button"));
    });

    expect(screen.getByText("ES")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: content.es.proj.backLabel })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
