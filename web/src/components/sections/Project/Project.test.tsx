import { screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { content } from "@/data/content";
import { Project } from "./Project";

describe("Project", () => {
  it("renders the featured project's title, tech tags and features", () => {
    render(<Project />);

    expect(document.querySelector("#project")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: content.en.proj.title })).toBeInTheDocument();
    expect(screen.getByText(content.en.proj.desc)).toBeInTheDocument();

    for (const tag of content.en.proj.tech) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }
    for (const feature of content.en.proj.features) {
      expect(screen.getByText(feature)).toBeInTheDocument();
    }
  });
});
