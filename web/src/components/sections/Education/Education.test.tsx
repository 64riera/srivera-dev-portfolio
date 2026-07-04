import { screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { Education } from "./Education";

describe("Education", () => {
  it("renders every education item", () => {
    render(<Education />);

    expect(document.querySelector("#education")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: content.en.edu.title })).toBeInTheDocument();

    for (const item of content.en.edu.items) {
      expect(screen.getByRole("heading", { name: item.degree })).toBeInTheDocument();
      expect(screen.getByText(item.school)).toBeInTheDocument();
    }
  });
});
