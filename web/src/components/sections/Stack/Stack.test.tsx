import { screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { Stack } from "./Stack";

describe("Stack", () => {
  it("renders every tech group and its items", () => {
    render(<Stack />);

    expect(document.querySelector("#stack")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: content.en.stack.title })).toBeInTheDocument();

    for (const group of content.en.stack.groups) {
      expect(screen.getByText(group.name)).toBeInTheDocument();
      for (const item of group.items) {
        expect(screen.getByText(item)).toBeInTheDocument();
      }
    }
  });
});
