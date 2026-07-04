import userEvent from "@testing-library/user-event";
import { act, screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/links";
import { buildMailtoUrl } from "@/lib/mailto";
import { Contact } from "./Contact";

// buildMailtoUrl's own encoding is covered by lib/mailto.test.ts — mocking it
// here keeps this file focused on Contact's wiring/behavior.
jest.mock("../../../lib/mailto", () => ({
  buildMailtoUrl: jest.fn(() => "mailto:mocked"),
}));

describe("Contact", () => {
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    // This jsdom version won't let tests swap out window.location, so
    // assigning location.href logs a harmless "not implemented: navigation"
    // error — expected here, and just noise for this test.
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
    (buildMailtoUrl as jest.Mock).mockClear();
  });

  it("renders the social links", () => {
    render(<Contact />);

    expect(screen.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", LINKEDIN_URL);
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", GITHUB_URL);
  });

  it("passes the form field values to buildMailtoUrl and shows the sent state", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText(content.en.contact.nameLabel), "Jane Doe");
    await user.type(screen.getByLabelText(content.en.contact.emailLabel), "jane@example.com");
    await user.type(screen.getByLabelText(content.en.contact.msgLabel), "Hello!");

    await act(async () => {
      await user.click(screen.getByRole("button", { name: new RegExp(content.en.contact.send) }));
    });

    expect(buildMailtoUrl).toHaveBeenCalledWith(
      CONTACT_EMAIL,
      "Jane Doe",
      "jane@example.com",
      "Hello!",
    );
    expect(screen.getByText(content.en.contact.sentTitle)).toBeInTheDocument();
    expect(screen.getByText(content.en.contact.sentMsg)).toBeInTheDocument();
  });

  it("does not submit when required fields are empty", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole("button", { name: new RegExp(content.en.contact.send) }));

    expect(buildMailtoUrl).not.toHaveBeenCalled();
    expect(screen.queryByText(content.en.contact.sentTitle)).not.toBeInTheDocument();
  });
});
