"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { content, type Lang, type PortfolioContent } from "@/data/content";
import { detectInitialLanguage } from "./detectInitialLanguage";

interface LanguageContextValue {
  lang: Lang;
  t: PortfolioContent;
  langActive: string;
  langOther: string;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Matches the original prototype: server render and first client render
  // stay in Spanish, then correct to the browser language on mount so the
  // hydrated markup always matches the server-rendered markup.
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    setLang(detectInitialLanguage(navigator.language));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((current) => (current === "es" ? "en" : "es"));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: content[lang],
      langActive: lang.toUpperCase(),
      langOther: lang === "es" ? "EN" : "ES",
      toggleLang,
    }),
    [lang, toggleLang],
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
