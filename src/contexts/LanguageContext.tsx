import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

const STORAGE_KEY = "nursing-lang";
interface LanguageContextType {
  lang: "ar" | "en";
  dir: "rtl" | "ltr";
  setLang: (lang: "ar" | "en") => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "ar",
  dir: "rtl",
  setLang: () => {},
});

interface LanguageProviderProps {
  children: ReactNode;
  defaultLang?: "ar" | "en";
}

export const LanguageProvider = ({ children, defaultLang = "ar" }: LanguageProviderProps) => {
  const [lang, setLang] = useState<"ar" | "en">(
    () => (localStorage.getItem(STORAGE_KEY) as "ar" | "en") || defaultLang,
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
    }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

