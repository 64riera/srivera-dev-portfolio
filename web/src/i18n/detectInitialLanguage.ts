import type { Lang } from "@/data/content";

export function detectInitialLanguage(navigatorLanguage: string | undefined): Lang {
  return (navigatorLanguage ?? "en").toLowerCase().startsWith("es") ? "es" : "en";
}
