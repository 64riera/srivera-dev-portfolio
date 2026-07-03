import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement } from "react";
import { LanguageProvider } from "@/i18n/LanguageContext";

/**
 * jsdom's default navigator.language is "en-US", so components rendered with
 * this helper start in English unless the test overrides navigator.language
 * beforehand or interacts with the language toggle.
 */
function renderWithProviders(ui: ReactElement, options?: RenderOptions) {
  return render(ui, { wrapper: LanguageProvider, ...options });
}

export * from "@testing-library/react";
export { renderWithProviders as render };
