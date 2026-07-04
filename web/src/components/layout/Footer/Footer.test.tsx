import { render, screen } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders the current year, the built-with copy and a back-to-top link", () => {
    render(<Footer />);

    const year = new Date().getFullYear();
    expect(screen.getByText(new RegExp(String(year)))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(content.en.footer.built))).toBeInTheDocument();

    const topLink = screen.getByRole("link");
    expect(topLink).toHaveAttribute("href", "/#top");
    expect(topLink).toHaveTextContent(content.en.footer.top);
  });
});
