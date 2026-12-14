"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

export interface MobileMenuProps {
  items: readonly NavItem[];
  cta?: NavItem;
}

export function MobileMenu({ items, cta }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { chrome } = getLocalizedBundle(locale);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? chrome.closeMenuAria : chrome.openMenuAria}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-10 items-center justify-center rounded-sm border border-border-subtle bg-bg-primary/90 px-3.5 text-sm font-medium text-text-primary transition-colors duration-200 ease-out hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        <span>{isOpen ? chrome.closeLabel : chrome.menuLabel}</span>
      </button>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label={chrome.mobileNavAria}
          className="absolute inset-x-0 top-full z-50 border-b border-border-subtle bg-bg-primary px-5 py-6"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block border-l-2 py-2.5 pl-3 text-base font-medium transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none",
                      isActive
                        ? "border-accent text-text-primary"
                        : "border-transparent text-text-secondary hover:border-border-subtle hover:text-text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {cta ? (
            <div
              className="mt-5 border-t border-border-subtle pt-5"
              onClick={() => setIsOpen(false)}
            >
              <Button href={cta.href} variant="primary" className="w-full">
                {cta.label}
              </Button>
            </div>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
