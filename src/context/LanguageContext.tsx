"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "bn" | "hi";

export interface LocaleOption {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  ariaLabel: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  {
    code: "en",
    shortLabel: "EN",
    nativeLabel: "English",
    ariaLabel: "Switch language to English",
  },
  {
    code: "bn",
    shortLabel: "বাংলা",
    nativeLabel: "বাংলা",
    ariaLabel: "Switch language to Bengali",
  },
  {
    code: "hi",
    shortLabel: "हिन्दी",
    nativeLabel: "हिन्दी",
    ariaLabel: "Switch language to Hindi",
  },
] as const;

const STORAGE_KEY = "iswr-locale";

function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "bn" || value === "hi";
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
