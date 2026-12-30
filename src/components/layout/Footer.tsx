"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { NavItem } from "@/data/navigation";

export interface FooterProps {
  siteName?: string;
  navItems?: readonly NavItem[];
}

export function Footer({ siteName, navItems }: FooterProps) {
  const { locale } = useLanguage();
  const bundle = getLocalizedBundle(locale);
  const year = new Date().getFullYear();

  const resolvedSiteName = siteName ?? bundle.chrome.siteName;
  const resolvedNavItems = navItems ?? [
    ...bundle.primaryNav,
    { label: bundle.blog.navLabel, href: "/blog" },
    bundle.donateNav,
  ];

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/45">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href="/"
            className="font-serif text-lg font-medium tracking-wide text-text-primary transition-colors duration-200 hover:text-accent-hover motion-reduce:transition-none"
          >
            {resolvedSiteName}
          </Link>
          <p className="text-xs text-text-secondary">
            &copy; <span suppressHydrationWarning>{year}</span> {resolvedSiteName}
          </p>
        </div>

        <nav aria-label={bundle.chrome.footerNavAria}>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {resolvedNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
