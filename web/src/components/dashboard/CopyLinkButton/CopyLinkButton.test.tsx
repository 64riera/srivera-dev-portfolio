import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CopyLinkButton } from "./CopyLinkButton";

describe("CopyLinkButton", () => {
  it("copies the recruiter link and shows a confirmation", async () => {
    const user = userEvent.setup();
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<CopyLinkButton code="reclutador-de-google" />);
    await user.click(screen.getByRole("button", { name: "Copiar link" }));

    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/r/reclutador-de-google`);
    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("¡Copiado!"));
  });
});
