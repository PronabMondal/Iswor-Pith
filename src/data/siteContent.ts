export interface SiteMetadata {
  name: string;
  shortName: string;
  description: string;
  url: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface HeroImageConfig extends MediaAsset {
  width: number;
  height: number;
  attribution?: string;
}

export interface HeroContentConfig {
  id: string;
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: HeroImageConfig;
}

export interface IntroContentConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface WorkAreaItem {
  id: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  image?: MediaAsset;
  placeholderNote: string;
}

export interface WorkAreasContentConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: readonly WorkAreaItem[];
}

export interface AboutFeatureConfig {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  image?: MediaAsset;
  placeholderNote: string;
}

export interface ActivityPreviewItem {
  id: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  featured?: boolean;
  image?: MediaAsset;
  placeholderNote: string;
}

export interface ActivitiesFeatureConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  items: readonly ActivityPreviewItem[];
}

export interface EventEntry {
  id: string;
  title: string;
  date: string;
  location?: string;
  summary?: string;
  href?: string;
}

export interface EventsSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  hideWhenEmpty: boolean;
  emptyStateMessage: string;
  items: readonly EventEntry[];
}

export interface MediaPreviewItem {
  id: string;
  title: string;
  image?: MediaAsset;
  placeholderNote: string;
}

export interface MediaDarshanConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  items: readonly MediaPreviewItem[];
}

export interface DonationCtaConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HomeSectionsContent {
  hero: HeroContentConfig;
  intro: IntroContentConfig;
  workAreas: WorkAreasContentConfig;
  about: AboutFeatureConfig;
  activities: ActivitiesFeatureConfig;
  events: EventsSectionConfig;
  mediaDarshan: MediaDarshanConfig;
  donation: DonationCtaConfig;
}

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_METADATA: SiteMetadata = {
  name: "ISWR Foundation",
  shortName: "ISWR",
  description: "ISWR Foundation",
  url: resolveSiteUrl(),
};

/**
 * Temporary architectural hero image configuration.
 * Original source: https://images.unsplash.com/photo-1616606484004-5ef3cc46e39d
 * Subject: Vittala Temple Stone Chariot and pillared mandapa, Hampi, Karnataka, India (Unsplash).
 * To replace: swap the file in public/images/banners/ and update `HERO_IMAGE` below.
 */
export const HERO_IMAGE: HeroImageConfig = {
  src: "/images/banners/hero-temple-placeholder.jpg",
  alt: "Historic carved stone temple chariot and pillared courtyard in warm sunlight, used as a temporary architectural placeholder",
  width: 2400,
  height: 1600,
  attribution:
    "Unsplash architectural reference (https://images.unsplash.com/photo-1616606484004-5ef3cc46e39d)",
};

export const HOME_SECTIONS: HomeSectionsContent = {
  // Approved hero section content
  hero: {
    id: "hero",
    label: "A FOUNDATION ROOTED IN SERVICE",
    title: "A place of faith, service and devotion.",
    description:
      "Discover the foundation, its spiritual heritage and its commitment to service.",
    ctaLabel: "Discover ISWR",
    ctaHref: "/about-us",
    image: HERO_IMAGE,
  },

  // PLACEHOLDER CONTENT: Replace with approved ISWR Foundation introduction copy.
  intro: {
    id: "introduction",
    eyebrow: "ISWR Foundation",
    title: "A quiet sanctuary dedicated to spiritual life and service.",
    description:
      "Placeholder introduction copy — replace this paragraph with confirmed ISWR Foundation introductory text describing the foundation's purpose and guiding spirit.",
    ctaLabel: "About the foundation",
    ctaHref: "/about-us",
  },

  // PLACEHOLDER CONTENT: Replace titles, descriptions, and images once ISWR Foundation focus areas are confirmed.
  workAreas: {
    id: "areas-of-work",
    eyebrow: "Areas of Focus",
    title: "Pillars of our work",
    subtitle:
      "Placeholder overview — update these three focus areas with confirmed ISWR Foundation initiatives.",
    items: [
      {
        id: "area-1",
        title: "Focus Area I",
        description:
          "Placeholder description for the first confirmed area of work at ISWR Foundation.",
        href: "/activities",
        linkLabel: "Learn more",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
      {
        id: "area-2",
        title: "Focus Area II",
        description:
          "Placeholder description for the second confirmed area of work at ISWR Foundation.",
        href: "/activities",
        linkLabel: "Learn more",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
      {
        id: "area-3",
        title: "Focus Area III",
        description:
          "Placeholder description for the third confirmed area of work at ISWR Foundation.",
        href: "/activities",
        linkLabel: "Learn more",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
    ],
  },

  // PLACEHOLDER CONTENT: Replace with approved ISWR Foundation story and photography.
  about: {
    id: "about",
    eyebrow: "Our Heritage",
    title: "Grounded in tradition, open to all.",
    paragraphs: [
      "Placeholder editorial copy — replace with verified background on the origins, values, and spiritual lineage of ISWR Foundation.",
      "Placeholder supporting note — add confirmed details on the foundation's community presence and guiding ethos when available.",
    ],
    ctaLabel: "Read our story",
    ctaHref: "/about-us",
    placeholderNote: "Image placeholder — About feature photograph",
  },

  // PLACEHOLDER CONTENT: Replace with confirmed ISWR Foundation activities and images.
  activities: {
    id: "activities",
    eyebrow: "Activities",
    title: "Ongoing initiatives and observances",
    subtitle:
      "Placeholder subtitle — replace with confirmed ISWR Foundation activity summaries.",
    ctaLabel: "View all activities",
    ctaHref: "/activities",
    items: [
      {
        id: "activity-1",
        title: "Activity Placeholder I",
        description:
          "Placeholder summary to be replaced with confirmed details of this foundation activity.",
        href: "/activities",
        linkLabel: "Explore activity",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
      {
        id: "activity-2",
        title: "Activity Placeholder II",
        description:
          "Placeholder summary to be replaced with confirmed details of this foundation activity.",
        href: "/activities",
        linkLabel: "Explore activity",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
    ],
  },

  // REAL DATA ONLY: Leave `items` empty until confirmed events/announcements are provided.
  // Set `hideWhenEmpty: true` to omit this section from the homepage until entries exist.
  events: {
    id: "events",
    eyebrow: "Events & Updates",
    title: "Upcoming gatherings and announcements",
    subtitle:
      "Verified schedules, observances, and announcements will appear here as they are published.",
    ctaLabel: "Visit Events page",
    ctaHref: "/events",
    hideWhenEmpty: false,
    emptyStateMessage:
      "No upcoming events or announcements are currently scheduled. Confirmed dates and gathering details will be published here once announced.",
    items: [],
  },

  // PLACEHOLDER CONTENT: Replace with local photographs in public/images/darshan/ when supplied.
  mediaDarshan: {
    id: "media-darshan",
    eyebrow: "Media & Darshan",
    title: "Spaces, gatherings, and sacred moments",
    subtitle:
      "A visual preview of the sanctuary and community gatherings. Replace placeholders with approved photographs.",
    ctaLabel: "View Media & Darshan",
    ctaHref: "/media-darshan",
    items: [
      {
        id: "darshan-1",
        title: "Sanctuary View I",
        placeholderNote: "Placeholder — public/images/darshan/",
      },
      {
        id: "darshan-2",
        title: "Sanctuary View II",
        placeholderNote: "Placeholder — public/images/darshan/",
      },
      {
        id: "darshan-3",
        title: "Sanctuary View III",
        placeholderNote: "Placeholder — public/images/darshan/",
      },
      {
        id: "darshan-4",
        title: "Sanctuary View IV",
        placeholderNote: "Placeholder — public/images/darshan/",
      },
    ],
  },

  // PLACEHOLDER CONTENT: Update with approved ISWR Foundation donation message when ready.
  donation: {
    id: "donation",
    eyebrow: "Support the Foundation",
    title: "Contribute to the work of ISWR Foundation",
    description:
      "Placeholder message — replace with approved guidance on supporting ISWR Foundation's ongoing charitable and spiritual work.",
    ctaLabel: "Donate",
    ctaHref: "/donate",
  },
};
