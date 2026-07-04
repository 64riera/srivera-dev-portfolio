"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import type { Lang, PortfolioContent } from "@/data/content";
import { fallbackContent } from "@/data/fallbackContent";
import { detectInitialLanguage } from "./detectInitialLanguage";

interface LanguageContextValue {
  lang: Lang;
  t: PortfolioContent;
  langActive: string;
  langOther: string;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

// The browser's language preference never changes during a session, so there
// is nothing to subscribe to — this just lets useSyncExternalStore read it
// safely without a hydration mismatch (server snapshot stays Spanish, the
// client snapshot reads the real navigator.language once hydrated).
function subscribe() {
  return () => {};
}

function getClientSnapshot(): Lang {
  return detectInitialLanguage(navigator.language);
}

function getServerSnapshot(): Lang {
  return "es";
}

interface LanguageProviderProps {
  children: ReactNode;
  /**
   * Content for both languages, keyed by `Lang`. Defaults to the static
   * fallback seed so existing tests and any consumer that doesn't fetch
   * from Notion keep working unchanged. Production passes the content
   * resolved by `getPortfolioContent()` from the root layout.
   */
  content?: Record<Lang, PortfolioContent>;
}

export function LanguageProvider({ children, content = fallbackContent }: LanguageProviderProps) {
  const detectedLang = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [manualLang, setManualLang] = useState<Lang | null>(null);
  const lang = manualLang ?? detectedLang;

  const toggleLang = useCallback(() => {
    setManualLang((current) => ((current ?? detectedLang) === "es" ? "en" : "es"));
  }, [detectedLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: content[lang],
      langActive: lang.toUpperCase(),
      langOther: lang === "es" ? "EN" : "ES",
      toggleLang,
    }),
    [lang, toggleLang, content],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
