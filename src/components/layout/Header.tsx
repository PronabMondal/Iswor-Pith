"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { NavItem } from "@/data/navigation";

export interface HeaderProps {
  siteName?: string;
  navItems?: readonly NavItem[];
  ctaItem?: NavItem;
}

export function Header({ siteName, navItems, ctaItem }: HeaderProps) {
  const { locale } = useLanguage();
  const bundle = getLocalizedBundle(locale);

  const resolvedSiteName = siteName ?? bundle.chrome.headerBrandName;
  const resolvedNavItems = navItems ?? bundle.primaryNav;
  const resolvedCtaItem = ctaItem ?? bundle.donateNav;

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/70 bg-bg-primary/85 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-2 sm:gap-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="truncate whitespace-nowrap font-serif text-[16px] font-medium tracking-wide text-text-primary transition-colors duration-200 ease-out hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-2xl motion-reduce:transition-none"
          >
            {resolvedSiteName}
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px shrink-0 bg-border-subtle sm:inline-block"
          />
          <LanguageSwitcher />
        </div>

        <Navbar items={resolvedNavItems} cta={resolvedCtaItem} />
        <MobileMenu items={resolvedNavItems} cta={resolvedCtaItem} />
      </Container>
    </header>
  );
}
