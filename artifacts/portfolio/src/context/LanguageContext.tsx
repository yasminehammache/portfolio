import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "fr" | "ar";

export const LANGUAGES: { code: Lang; label: string; native: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", native: "English", dir: "ltr" },
  { code: "fr", label: "FR", native: "Français", dir: "ltr" },
  { code: "ar", label: "AR", native: "العربية", dir: "rtl" },
];

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem("portfolio_lang");
    if (stored === "en" || stored === "fr" || stored === "ar") return stored;
    return "en";
  });

  const dir = LANGUAGES.find((l) => l.code === lang)?.dir ?? "ltr";

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("portfolio_lang", newLang);
  };

  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
