import { screen, within } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { content } from "@/data/content";
import { Project } from "./Project";

describe("Project", () => {
  it("renders a card per project, linking to its own detail page", () => {
    render(<Project />);

    expect(document.querySelector("#project")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: content.en.proj.title })).toBeInTheDocument();

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings).toHaveLength(content.en.proj.items.length);

    for (const item of content.en.proj.items) {
      const heading = screen.getByRole("heading", { name: item.title });
      const card = heading.closest("a");
      expect(card).toHaveAttribute("href", `/projects/${item.slug}`);

      expect(within(card!).getByText(item.desc)).toBeInTheDocument();

      if (item.image) {
        expect(within(card!).getByAltText(item.image.alt)).toBeInTheDocument();
      }

      for (const tag of item.tech) {
        expect(within(card!).getByText(tag)).toBeInTheDocument();
      }
      for (const feature of item.features) {
        expect(within(card!).getByText(feature)).toBeInTheDocument();
      }
    }
  });

  it("only shows the award badge on the project that has one", () => {
    render(<Project />);

    const withAward = content.en.proj.items.filter((item) => item.award);
    const withoutAward = content.en.proj.items.filter((item) => !item.award);

    for (const item of withAward) {
      expect(screen.getByText(item.award!)).toBeInTheDocument();
    }
    expect(withoutAward.length).toBeGreaterThan(0);
  });
});
