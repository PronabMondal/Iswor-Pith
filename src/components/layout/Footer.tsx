import Link from "next/link";
import { Container } from "@/components/ui/Container";
import {
  DONATE_NAV_ITEM,
  PRIMARY_NAV_ITEMS,
  type NavItem,
} from "@/data/navigation";
import { SITE_METADATA } from "@/data/siteContent";

export interface FooterProps {
  siteName?: string;
  navItems?: readonly NavItem[];
}

export function Footer({
  siteName = SITE_METADATA.name,
  navItems = [...PRIMARY_NAV_ITEMS, DONATE_NAV_ITEM],
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/45">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href="/"
            className="font-serif text-lg font-medium tracking-wide text-text-primary transition-colors duration-200 hover:text-accent-hover motion-reduce:transition-none"
          >
            {siteName}
          </Link>
          <p className="text-xs text-text-secondary">
            &copy; {year} {siteName}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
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
