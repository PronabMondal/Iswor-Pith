import youtubeVideosData from "@/data/youtubeVideos.json";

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
  images?: readonly HeroImageConfig[];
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

export interface YouTubeVideoEntry {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  url: string;
}

export interface YouTubeVideosSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  channelUrl: string;
  channelCtaLabel: string;
  latestBadgeLabel: string;
  watchLabel: string;
  emptyStateMessage: string;
  videos: readonly YouTubeVideoEntry[];
}

export interface BlogPreviewConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  readArticleLabel: string;
  minReadSuffix: string;
  emptyMessage: string;
  hideWhenEmpty: boolean;
}

export interface HomeSectionsContent {
  hero: HeroContentConfig;
  intro: IntroContentConfig;
  workAreas: WorkAreasContentConfig;
  about: AboutFeatureConfig;
  activities: ActivitiesFeatureConfig;
  events: EventsSectionConfig;
  mediaDarshan: MediaDarshanConfig;
  blogPreview: BlogPreviewConfig;
  donation: DonationCtaConfig;
  youtubeVideos: YouTubeVideosSectionConfig;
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
  name: "ISWOR Foundation",
  shortName: "ISWR",
  description:
    "ISWOR Foundation — Inner Spirituality and Wisdom Organisation uniting Advaita Realisation, Gaudiya Bhakti, inner transformation, and humanitarian service.",
  url: resolveSiteUrl(),
};

/**
 * Temporary architectural hero image configuration (used on About Us banner).
 * Original source: https://images.unsplash.com/photo-1616606484004-5ef3cc46e39d
 * Subject: Vittala Temple Stone Chariot and pillared mandapa, Hampi, Karnataka, India (Unsplash).
 */
export const HERO_IMAGE: HeroImageConfig = {
  src: "/images/banners/hero-temple-placeholder.jpg",
  alt: "Historic carved stone temple chariot and pillared courtyard in warm sunlight, used as a temporary architectural placeholder",
  width: 2400,
  height: 1600,
  attribution:
    "Unsplash architectural reference (https://images.unsplash.com/photo-1616606484004-5ef3cc46e39d)",
};

export const LANDING_HERO_IMAGE: HeroImageConfig = {
  src: "/images/banners/hero-banner.jpg",
  alt: "Maa Kali sacred deity adorned with red hibiscus garlands and gold ornaments beside carved temple pillars",
  width: 1500,
  height: 600,
};

export const LANDING_HERO_SECOND_IMAGE: HeroImageConfig = {
  src: "/images/banners/hero-ramakrishna-v3.jpg",
  alt: "Sri Ramakrishna Paramahamsa seated in serene meditation beside carved temple pillars",
  width: 1920,
  height: 836,
};

export const LANDING_HERO_IMAGES: readonly HeroImageConfig[] = [
  LANDING_HERO_IMAGE,
  LANDING_HERO_SECOND_IMAGE,
] as const;

export const HOME_SECTIONS: HomeSectionsContent = {
  hero: {
    id: "hero",
    label: "INNER SPIRITUALITY & WISDOM ORGANISATION",
    title: "A New Spiritual Civilization Begins Within.",
    description:
      "A vision rooted in inner spirituality, universal wisdom, devotion, and the transformation of human consciousness.",
    ctaLabel: "Explore Our Vision",
    ctaHref: "/about-us",
    image: LANDING_HERO_IMAGE,
    images: LANDING_HERO_IMAGES,
  },

  intro: {
    id: "introduction",
    eyebrow: "THE SOUL OF ISWOR",
    title: "In an Age of Inner Noise, Rediscover Inner Order.",
    description:
      "Every great movement rises as an answer to a human ache. ISWOR addresses the widening gap between outer progress and inner awakening — guiding individuals to return to the soul, reclaim hidden wisdom, and rebuild life in harmony with Dharma, Karma, and Cosmic Design.",
    ctaLabel: "Discover ISWR",
    ctaHref: "/about-us",
  },

  workAreas: {
    id: "areas-of-work",
    eyebrow: "FOUNDATIONAL PILLARS",
    title: "Where Silence, Love, and Wisdom Meet",
    subtitle:
      "Silence + Love + Wisdom = Liberation — bringing together Advaita Realisation, Gaudiya Bhakti, and practical Dharma in everyday life.",
    items: [
      {
        id: "area-1",
        title: "Advaita Realisation",
        description:
          "Ekam Eva Advitiyam Brahma — awakening to the One indivisible Consciousness beyond fear, division, and sectarian boundaries.",
        href: "/about-us#our-philosophy",
        linkLabel: "Explore philosophy",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
      {
        id: "area-2",
        title: "Gaudiya Bhakti",
        description:
          "Prema Paramam — love as the supreme path, transforming ritual into a living relationship of devotion, humility, and presence.",
        href: "/about-us#our-philosophy",
        linkLabel: "Explore devotion",
        image: {
          src: "/images/activities/gaudiya-bhakti.jpg",
          alt: "Devotional kirtan performers playing tabla and harmonium in front of a temple banner",
          width: 2000,
          height: 1333,
        },
        placeholderNote: "Image placeholder — public/images/activities/",
      },
      {
        id: "area-3",
        title: "Practical Spirituality & Seva",
        description:
          "Ancient wisdom actively lived across work, family, and society through inner discipline, conscious living, and compassionate service.",
        href: "/activities",
        linkLabel: "Explore activities",
        image: {
          src: "/images/activities/practical-spirituality-seva.jpg",
          alt: "Devotees performing traditional go-puja and seva to a garlanded cow outside a marigold-decorated temple entrance",
          width: 1280,
          height: 960,
        },
        placeholderNote: "Image placeholder — public/images/activities/",
      },
    ],
  },

  about: {
    id: "about",
    eyebrow: "OUR CONFLUENCE",
    title: "Where Advaita's quiet infinity meets Bhakti's intimate divinity.",
    paragraphs: [
      "Inspired by the universal message of Sri Ramakrishna Paramahansa — 'As many faiths, so many paths, yet Truth is One' — ISWOR seeks to make timeless spirituality relevant to modern life.",
      "Inner Spirituality is the new Dharma. Wisdom is the new Tapasya. Rather than confining Dharma to ritual alone, ISWOR cultivates clarity of mind, tenderness of heart, and responsibility in action.",
    ],
    ctaLabel: "About ISWOR Foundation",
    ctaHref: "/about-us",
    image: {
      src: "/images/activities/iswor-confluence.jpg",
      alt: "Devotees celebrating together with devotional dance and song on stage beneath the ISWOR banner",
      width: 2000,
      height: 1333,
    },
    placeholderNote: "Image placeholder — About feature photograph",
  },

  activities: {
    id: "activities",
    eyebrow: "THE ISWOR MASTERPLAN",
    title: "Proposed initiatives for a living movement",
    subtitle:
      "Long-term vision initiatives envisioned to carry silence, wisdom, and humanitarian service into enduring form.",
    ctaLabel: "View all initiatives",
    ctaHref: "/activities",
    items: [
      {
        id: "activity-1",
        title: "ISWOR Ashram & Wisdom University (Proposed)",
        description:
          "Envisioned for 2026–2028 as a living university of silence, wisdom, and devotion, complemented by an online spiritual learning platform.",
        href: "/activities",
        linkLabel: "Explore initiative",
        placeholderNote: "Image placeholder — public/images/activities/",
      },
      {
        id: "activity-2",
        title: "ISWOR Seva Mandal & Global Satsang (Proposed)",
        description:
          "Envisioned as the foundation's humanitarian wing for community upliftment, paired with a future Global Satsang Network rooted in Silence + Love + Wisdom.",
        href: "/activities",
        linkLabel: "Explore initiative",
        image: {
          src: "/images/activities/seva-mandal.jpg",
          alt: "Volunteers serving warm prasad to community members outside the decorated ISWOR entrance",
          width: 2000,
          height: 1333,
        },
        placeholderNote: "Image placeholder — public/images/activities/",
      },
    ],
  },

  // REAL DATA ONLY: Leave `items` empty until confirmed events/announcements are provided.
  // Set `hideWhenEmpty: true` to omit this section from the homepage until entries exist.
  events: {
    id: "events",
    eyebrow: "SATSANG & UPDATES",
    title: "Upcoming gatherings and announcements",
    subtitle:
      "Confirmed dates, observances, and foundation announcements will appear here as they are published.",
    ctaLabel: "Visit Events page",
    ctaHref: "/events",
    hideWhenEmpty: false,
    emptyStateMessage:
      "No upcoming gatherings or announcements are currently scheduled. Confirmed dates and satsang details will be published here once announced.",
    items: [],
  },

  mediaDarshan: {
    id: "media-darshan",
    eyebrow: "MEDIA & WISDOM",
    title: "Darshan, reflections, and sacred moments",
    subtitle:
      "A space for sacred darshan, photography, and upcoming ISWOR Wisdom Publishing works exploring inner spirituality and Sri Ramakrishna's universal message.",
    ctaLabel: "View Media & Darshan",
    ctaHref: "/media-darshan",
    items: [
      {
        id: "darshan-1",
        title: "Darshan & Sanctuary",
        image: {
          src: "/images/darshan/darshan-sanctuary.jpg",
          alt: "Maa Kali adorned with ornate golden crown, red rose garlands, and golden ornaments before a glowing sacred yantra",
          width: 1333,
          height: 2000,
        },
        placeholderNote: "Placeholder — public/images/darshan/",
      },
      {
        id: "darshan-2",
        title: "Devotion & Kirtan",
        image: {
          src: "/images/activities/gaudiya-bhakti.jpg",
          alt: "Devotional kirtan performers playing tabla and harmonium in front of a temple banner",
          width: 2000,
          height: 1333,
        },
        placeholderNote: "Placeholder — public/images/darshan/",
      },
      {
        id: "darshan-3",
        title: "Contemplation & Silence",
        placeholderNote: "Placeholder — public/images/darshan/",
      },
      {
        id: "darshan-4",
        title: "Wisdom Publishing",
        placeholderNote: "Placeholder — public/images/darshan/",
      },
    ],
  },

  blogPreview: {
    id: "reflections",
    eyebrow: "WISDOM PUBLISHING · REFLECTIONS",
    title: "Recent writings and reflections",
    subtitle:
      "Quiet essays, Satsang notes, and contemplations on inner spirituality, devotion, and daily life.",
    ctaLabel: "View all reflections",
    readArticleLabel: "Read article",
    minReadSuffix: "min read",
    emptyMessage:
      "New reflections and essays will appear here as they are published.",
    hideWhenEmpty: false,
  },

  donation: {
    id: "donation",
    eyebrow: "A VISION BEYOND ONE GENERATION",
    title: "Walk with ISWOR and support the mission",
    description:
      "ISWOR is envisioned as the architecture of inner order in an age of inner noise — uniting silence, love, wisdom, and compassionate service for generations to come.",
    ctaLabel: "Donate",
    ctaHref: "/donate",
  },

  youtubeVideos: {
    id: "youtube-videos",
    eyebrow: "DISCOURSES & REFLECTIONS",
    title: "Latest From ISWOR on YouTube",
    subtitle:
      "Recent teachings, spiritual reflections, and messages shared on our official YouTube channel — updated automatically every 24 hours.",
    channelUrl: youtubeVideosData.channelUrl,
    channelCtaLabel: "Visit YouTube Channel",
    latestBadgeLabel: "01 · LATEST UPLOAD",
    watchLabel: "Watch on YouTube",
    emptyStateMessage:
      "No videos have been synced yet. Recent uploads from the official ISWOR YouTube channel will appear here automatically.",
    videos: youtubeVideosData.videos,
  },
};
