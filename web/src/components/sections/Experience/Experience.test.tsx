import { screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { Experience } from "./Experience";

describe("Experience", () => {
  it("renders every role from the active language's content", () => {
    render(<Experience />);

    expect(document.querySelector("#experience")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: content.en.exp.title })).toBeInTheDocument();

    for (const role of content.en.exp.roles) {
      expect(screen.getByRole("heading", { name: role.role })).toBeInTheDocument();
      expect(screen.getByText(`@ ${role.company}`)).toBeInTheDocument();
      for (const bullet of role.bullets) {
        expect(screen.getByText(bullet)).toBeInTheDocument();
      }
    }
  });
});
