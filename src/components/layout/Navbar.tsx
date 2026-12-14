"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

export interface NavbarProps {
  items: readonly NavItem[];
  cta?: NavItem;
  className?: string;
}

export function Navbar({ items, cta, className }: NavbarProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { chrome } = getLocalizedBundle(locale);

  return (
    <nav
      aria-label={chrome.primaryNavAria}
      className={cn("hidden shrink-0 items-center gap-5 xl:gap-8 lg:flex", className)}
    >
      <ul className="flex items-center gap-4 xl:gap-7">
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
                className={cn(
                  "relative whitespace-nowrap py-1 text-[13px] font-medium tracking-wide transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-200 after:ease-out motion-reduce:after:transition-none",
                  isActive
                    ? "text-text-primary after:scale-x-100"
                    : "text-text-secondary hover:text-text-primary after:scale-x-0 hover:after:scale-x-100"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      {cta ? (
        <Button href={cta.href} variant="primary" className="px-5 py-2.5 text-[13px]">
          {cta.label}
        </Button>
      ) : null}
    </nav>
  );
}
