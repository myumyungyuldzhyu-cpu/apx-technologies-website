"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Language = "bg" | "en";
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void } | null>(null);

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>("bg");
  useEffect(() => {
    const saved = localStorage.getItem("apx-language");
    if (saved === "en" || saved === "bg") updateLanguage(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function setLanguage(value: Language) {
    updateLanguage(value);
    localStorage.setItem("apx-language", value);
  }
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is missing");
  return context;
}
