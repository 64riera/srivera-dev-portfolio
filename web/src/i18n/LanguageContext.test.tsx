import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider, useLanguage } from "./LanguageContext";

function LanguageConsumer() {
  const { lang, t, langActive, langOther, toggleLang } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="lang-active">{langActive}</span>
      <span data-testid="lang-other">{langOther}</span>
      <span data-testid="hero-role">{t.hero.role}</span>
      <button type="button" onClick={toggleLang}>
        toggle
      </button>
    </div>
  );
}

describe("useLanguage", () => {
  it("throws when used outside a LanguageProvider", () => {
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useLanguage())).toThrow(
      "useLanguage must be used within a LanguageProvider",
    );

    consoleError.mockRestore();
  });

  it("exposes the detected language and matching content by default", () => {
    render(
      <LanguageProvider>
        <LanguageConsumer />
      </LanguageProvider>,
    );

    // jsdom's default navigator.language is "en-US".
    expect(screen.getByTestId("lang")).toHaveTextContent("en");
    expect(screen.getByTestId("lang-active")).toHaveTextContent("EN");
    expect(screen.getByTestId("lang-other")).toHaveTextContent("ES");
  });

  it("toggleLang flips the language and the content that depends on it", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageConsumer />
      </LanguageProvider>,
    );

    const initialRole = screen.getByTestId("hero-role").textContent;

    await act(async () => {
      await user.click(screen.getByRole("button", { name: "toggle" }));
    });

    expect(screen.getByTestId("lang")).toHaveTextContent("es");
    expect(screen.getByTestId("hero-role").textContent).not.toBe(initialRole);

    await act(async () => {
      await user.click(screen.getByRole("button", { name: "toggle" }));
    });

    expect(screen.getByTestId("lang")).toHaveTextContent("en");
    expect(screen.getByTestId("hero-role").textContent).toBe(initialRole);
  });
});
