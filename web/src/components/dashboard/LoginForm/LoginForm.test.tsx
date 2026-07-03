import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

const replaceMock = jest.fn();
const refreshMock = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock, refresh: refreshMock }),
}));

describe("LoginForm", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    replaceMock.mockClear();
    refreshMock.mockClear();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("redirects to /dashboard on a successful login", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch;
    const user = userEvent.setup();

    render(<LoginForm />);
    await user.type(screen.getByPlaceholderText("Contraseña"), "correct-horse");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith("/dashboard"));
    expect(refreshMock).toHaveBeenCalled();
  });

  it("shows an error message on an incorrect password", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch;
    const user = userEvent.setup();

    render(<LoginForm />);
    await user.type(screen.getByPlaceholderText("Contraseña"), "wrong");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByText("Contraseña incorrecta.")).toBeInTheDocument();
    expect(replaceMock).not.toHaveBeenCalled();
  });
});
