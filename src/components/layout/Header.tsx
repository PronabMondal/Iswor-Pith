import Link from "next/link";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import {
  DONATE_NAV_ITEM,
  PRIMARY_NAV_ITEMS,
  type NavItem,
} from "@/data/navigation";
import { SITE_METADATA } from "@/data/siteContent";

export interface HeaderProps {
  siteName?: string;
  navItems?: readonly NavItem[];
  ctaItem?: NavItem;
}

export function Header({
  siteName = SITE_METADATA.name,
  navItems = PRIMARY_NAV_ITEMS,
  ctaItem = DONATE_NAV_ITEM,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/70 bg-bg-primary/80 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="whitespace-nowrap font-serif text-xl sm:text-2xl font-medium tracking-wide text-text-primary transition-colors duration-200 ease-out hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
        >
          {siteName}
        </Link>
        <Navbar items={navItems} cta={ctaItem} />
        <MobileMenu items={navItems} cta={ctaItem} />
      </Container>
    </header>
  );
}
