"use client";

import { LOCALE_OPTIONS, useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const { chrome } = getLocalizedBundle(locale);

  return (
    <div
      role="group"
      aria-label={chrome.languageLabel}
      className="inline-flex shrink-0 items-center rounded-sm border border-border-subtle/80 bg-bg-secondary/45 p-0.5"
    >
      {LOCALE_OPTIONS.map((option) => {
        const isActive = locale === option.code;

        return (
          <button
            key={option.code}
            type="button"
            aria-pressed={isActive}
            aria-label={option.ariaLabel}
            onClick={() => setLocale(option.code)}
            className={cn(
              "cursor-pointer rounded-[2px] px-1.5 py-1 text-[11px] leading-none tracking-wide transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent sm:px-2 motion-reduce:transition-none",
              isActive
                ? "bg-bg-primary font-medium text-text-primary ring-1 ring-border-subtle/70"
                : "font-normal text-text-secondary hover:text-text-primary"
            )}
          >
            {option.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
