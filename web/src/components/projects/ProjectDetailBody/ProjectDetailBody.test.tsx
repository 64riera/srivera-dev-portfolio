import { screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { ProjectDetailBody } from "./ProjectDetailBody";

describe("ProjectDetailBody", () => {
  it("renders the matching project's full content, including its award", () => {
    const item = content.en.proj.items.find((project) => project.slug === "idr-greenhouse")!;
    render(<ProjectDetailBody slug="idr-greenhouse" />);

    expect(screen.getByRole("heading", { level: 1, name: item.title })).toBeInTheDocument();
    expect(screen.getByText(item.desc)).toBeInTheDocument();
    expect(screen.getByText(item.award!)).toBeInTheDocument();

    for (const tag of item.tech) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }
    for (const feature of item.features) {
      expect(screen.getByText(feature)).toBeInTheDocument();
    }
  });

  it("omits the award badge for projects without one", () => {
    const item = content.en.proj.items.find((project) => project.slug === "panini-2026-tracker")!;
    render(<ProjectDetailBody slug="panini-2026-tracker" />);

    expect(screen.getByRole("heading", { level: 1, name: item.title })).toBeInTheDocument();
    expect(screen.queryByText(/TecNM/)).not.toBeInTheDocument();
  });

  it("renders a prominent link to the live site when the project has one", () => {
    const item = content.en.proj.items.find((project) => project.slug === "panini-2026-tracker")!;
    render(<ProjectDetailBody slug="panini-2026-tracker" />);

    const link = screen.getByRole("link", { name: item.link!.label });
    expect(link).toHaveAttribute("href", item.link!.href);
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("omits the site link for projects without one", () => {
    render(<ProjectDetailBody slug="idr-greenhouse" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders the extended detail paragraphs when present", () => {
    const item = content.en.proj.items.find((project) => project.slug === "finance-tracker-ios")!;
    render(<ProjectDetailBody slug="finance-tracker-ios" />);

    for (const paragraph of item.detail!) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("renders a gallery thumbnail for every screenshot", () => {
    const item = content.en.proj.items.find((project) => project.slug === "idr-greenhouse")!;
    render(<ProjectDetailBody slug="idr-greenhouse" />);

    for (const image of item.gallery!) {
      expect(screen.getAllByAltText(image.alt).length).toBeGreaterThan(0);
    }
  });

  it("renders nothing for an unknown slug", () => {
    const { container } = render(<ProjectDetailBody slug="does-not-exist" />);
    expect(container).toBeEmptyDOMElement();
  });
});
