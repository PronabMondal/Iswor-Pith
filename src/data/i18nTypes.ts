import type { AboutPageContent } from "@/data/aboutContent";
import type { ActivitiesPageContent } from "@/data/activitiesContent";
import type { ContactPageContent } from "@/data/contactContent";
import type { EventsPageContent } from "@/data/eventsContent";
import type { MediaDarshanPageContent } from "@/data/mediaDarshanContent";
import type { NavItem } from "@/data/navigation";
import type { HomeSectionsContent } from "@/data/siteContent";

export interface ChromeLabels {
  siteName: string;
  headerBrandName: string;
  primaryNavAria: string;
  mobileNavAria: string;
  footerNavAria: string;
  menuLabel: string;
  closeLabel: string;
  openMenuAria: string;
  closeMenuAria: string;
  languageLabel: string;
}

export interface SubpageLabels {
  activitiesTitle: string;
  eventsTitle: string;
  mediaDarshanTitle: string;
  donateTitle: string;
  contactTitle: string;
  notFoundTitle: string;
  notFoundMessage: string;
  notFoundCta: string;
  loadingText: string;
}

export interface BlogUiLabels {
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  allCategoriesLabel: string;
  readArticleLabel: string;
  backToBlogLabel: string;
  byAuthorPrefix: string;
  minReadSuffix: string;
  emptyHeading: string;
  emptyMessage: string;
}

export interface LocalizedBundle {
  chrome: ChromeLabels;
  primaryNav: readonly NavItem[];
  donateNav: NavItem;
  home: HomeSectionsContent;
  about: AboutPageContent;
  activities: ActivitiesPageContent;
  events: EventsPageContent;
  mediaDarshan: MediaDarshanPageContent;
  contact: ContactPageContent;
  blog: BlogUiLabels;
  subpages: SubpageLabels;
}
