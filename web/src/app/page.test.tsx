import { render } from "@/test-utils/render";
import Home from "./page";

describe("Home page", () => {
  it("assembles every section with its landmark id", () => {
    const { container } = render(<Home />);

    const expectedIds = [
      "top",
      "about",
      "experience",
      "project",
      "stack",
      "education",
      "contact",
    ];

    for (const id of expectedIds) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
  });
});
