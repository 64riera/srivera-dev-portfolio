import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RefreshContentButton } from "./RefreshContentButton";

describe("RefreshContentButton", () => {
  it("triggers a content revalidation and shows a confirmation", async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn().mockResolvedValue({ ok: true });

    render(<RefreshContentButton />);
    await user.click(screen.getByRole("button", { name: "Actualizar contenido" }));

    expect(fetch).toHaveBeenCalledWith("/api/admin/notion/revalidate", { method: "POST" });
    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("¡Actualizado!"));
  });

  it("shows an error state when the request does not succeed", async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn().mockResolvedValue({ ok: false });

    render(<RefreshContentButton />);
    await user.click(screen.getByRole("button", { name: "Actualizar contenido" }));

    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("Error al actualizar"));
  });
});
