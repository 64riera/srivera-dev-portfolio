import { screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { About } from "./About";

describe("About", () => {
  it("renders the section content from the active language", () => {
    render(<About />);

    expect(document.querySelector("#about")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: content.en.about.title })).toBeInTheDocument();
    expect(screen.getByText(content.en.about.p1)).toBeInTheDocument();
    expect(screen.getByText(content.en.about.p2)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(content.en.about.esLvl))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(content.en.about.enLvl))).toBeInTheDocument();
  });
});
