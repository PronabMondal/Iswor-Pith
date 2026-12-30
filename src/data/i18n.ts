import type { Locale } from "@/context/LanguageContext";
import { ABOUT_PAGE_CONTENT } from "@/data/aboutContent";
import { ACTIVITIES_PAGE_CONTENT } from "@/data/activitiesContent";
import { CONTACT_PAGE_CONTENT } from "@/data/contactContent";
import { EVENTS_PAGE_CONTENT } from "@/data/eventsContent";
import { MEDIA_DARSHAN_CONTENT } from "@/data/mediaDarshanContent";
import type { LocalizedBundle } from "@/data/i18nTypes";
import { BN_TRANSLATIONS } from "@/data/locales/bn";
import { HI_TRANSLATIONS } from "@/data/locales/hi";
import { DONATE_NAV_ITEM, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { HOME_SECTIONS, SITE_METADATA } from "@/data/siteContent";

const EN_TRANSLATIONS: LocalizedBundle = {
  chrome: {
    siteName: SITE_METADATA.name,
    headerBrandName: "ISWOR",
    primaryNavAria: "Primary navigation",
    mobileNavAria: "Mobile navigation",
    footerNavAria: "Footer navigation",
    menuLabel: "Menu",
    closeLabel: "Close",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    languageLabel: "Select language",
  },
  primaryNav: PRIMARY_NAV_ITEMS,
  donateNav: DONATE_NAV_ITEM,
  home: HOME_SECTIONS,
  about: ABOUT_PAGE_CONTENT,
  activities: ACTIVITIES_PAGE_CONTENT,
  events: EVENTS_PAGE_CONTENT,
  mediaDarshan: MEDIA_DARSHAN_CONTENT,
  contact: CONTACT_PAGE_CONTENT,
  blog: {
    navLabel: "Reflections",
    eyebrow: "WISDOM PUBLISHING",
    title: "Reflections & Writings",
    subtitle:
      "Quiet essays, Satsang notes, and spiritual reflections on inner awakening, devotion, and mindful living.",
    allCategoriesLabel: "All",
    readArticleLabel: "Read article",
    backToBlogLabel: "All reflections",
    byAuthorPrefix: "By",
    minReadSuffix: "min read",
    emptyHeading: "No Reflections Published Yet",
    emptyMessage:
      "Written reflections and articles will appear here once published.",
  },
  subpages: {
    activitiesTitle: "Activities",
    eventsTitle: "Events",
    mediaDarshanTitle: "Media & Darshan",
    donateTitle: "Donate",
    contactTitle: "Contact",
    notFoundTitle: "Page Not Found",
    notFoundMessage: "The page you are looking for could not be found.",
    notFoundCta: "Back to Home",
    loadingText: "Loading...",
  },
};

export const TRANSLATIONS_BY_LOCALE: Record<Locale, LocalizedBundle> = {
  en: EN_TRANSLATIONS,
  bn: BN_TRANSLATIONS,
  hi: HI_TRANSLATIONS,
};

export function getLocalizedBundle(locale: Locale): LocalizedBundle {
  return TRANSLATIONS_BY_LOCALE[locale];
}
