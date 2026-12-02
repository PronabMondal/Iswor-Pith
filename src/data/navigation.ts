export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Activities", href: "/activities" },
  { label: "Events", href: "/events" },
  { label: "Media & Darshan", href: "/media-darshan" },
  { label: "Contact", href: "/contact" },
] as const;

export const DONATE_NAV_ITEM: NavItem = {
  label: "Donate",
  href: "/donate",
};
