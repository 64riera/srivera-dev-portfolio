import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CreateLinkForm } from "./CreateLinkForm";

const refreshMock = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

describe("CreateLinkForm", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    refreshMock.mockClear();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("submits the label and refreshes the list on success", async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ code: "x" }) });
    global.fetch = fetchMock as unknown as typeof fetch;
    const user = userEvent.setup();

    render(<CreateLinkForm />);
    await user.type(screen.getByPlaceholderText(/Etiqueta/), "Reclutador de Amazon");
    await user.click(screen.getByRole("button", { name: /Crear link/ }));

    await waitFor(() => expect(refreshMock).toHaveBeenCalled());
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/admin/links",
      expect.objectContaining({ method: "POST" }),
    );
    expect(JSON.parse(fetchMock.mock.calls[0][1].body as string)).toEqual({
      label: "Reclutador de Amazon",
    });
  });

  it("shows an error message when the request fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch;
    const user = userEvent.setup();

    render(<CreateLinkForm />);
    await user.type(screen.getByPlaceholderText(/Etiqueta/), "Reclutador de Amazon");
    await user.click(screen.getByRole("button", { name: /Crear link/ }));

    expect(await screen.findByText("No se pudo crear el link.")).toBeInTheDocument();
    expect(refreshMock).not.toHaveBeenCalled();
  });

  it("does not submit an empty label", async () => {
    const fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;
    const user = userEvent.setup();

    render(<CreateLinkForm />);
    await user.click(screen.getByRole("button", { name: /Crear link/ }));

    expect(fetchMock).not.toHaveBeenCalled();
  });
});
