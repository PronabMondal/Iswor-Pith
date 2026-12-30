import type { MediaAsset } from "@/data/siteContent";

export type MediaOverviewCardId =
  | "daily-puja-schedule"
  | "live-darshan"
  | "todays-darshan"
  | "photo-gallery";

export type GalleryCategoryId =
  | "all"
  | "puja-rituals"
  | "spiritual-gatherings"
  | "ashram-moments"
  | "special-occasions";

export interface MediaOverviewCard {
  id: MediaOverviewCardId;
  title: string;
  description: string;
  ctaLabel: string;
  href: `#${MediaOverviewCardId}`;
  backgroundColor: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
}

export interface MediaDarshanOverviewConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: readonly MediaOverviewCard[];
}

export interface PujaScheduleEntry {
  id: string;
  name: string;
  /** Only supply verified, confirmed worship timings. */
  confirmedTime: string;
  notes?: string;
}

export interface DailyPujaSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  description: string;
  activitiesHeading: string;
  activities: readonly string[];
  ctaLabel: string;
  closeScheduleLabel: string;
  image: MediaAsset;
  imageClassName?: string;
  scheduleNoticeTitle: string;
  scheduleNoticeEmpty: string;
  confirmedTimings: readonly PujaScheduleEntry[];
}

export interface LiveStreamSource {
  title: string;
  /** Must be a verified HTTPS embed URL (e.g., official YouTube/Vimeo live embed). */
  embedUrl: string;
  /** Set true ONLY while a live broadcast is actively streaming. */
  isLive: boolean;
  startedAtLabel?: string;
}

export interface UpcomingStreamSession {
  id: string;
  title: string;
  /** Only supply confirmed session date/time strings. */
  confirmedDateTime: string;
}

export interface RecordedMediaItem {
  id: string;
  title: string;
  durationLabel?: string;
  thumbnail?: MediaAsset;
  href: string;
}

export interface LiveDarshanSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  description: string;
  includesHeading: string;
  includes: readonly string[];
  ctaLabel: string;
  liveBadgeLabel: string;
  offlineBadgeLabel: string;
  offlineTitle: string;
  offlineDescription: string;
  offlineActionLabel: string;
  offlineActionHref: string;
  fullscreenLabel: string;
  exitFullscreenLabel: string;
  upcomingHeading: string;
  upcomingEmptyMessage: string;
  recordedHeading: string;
  recordedEmptyMessage: string;
  /** REAL DATA ONLY: Set to a verified LiveStreamSource only when a stream exists. */
  liveStream: LiveStreamSource | null;
  /** REAL DATA ONLY: Add only confirmed upcoming broadcast sessions. */
  upcomingSessions: readonly UpcomingStreamSession[];
  /** REAL DATA ONLY: Add only verified recorded video links. */
  recordedVideos: readonly RecordedMediaItem[];
}

export interface DarshanEntry {
  id: string;
  /** ISO or formatted verified upload date string */
  dateLabel: string;
  title: string;
  image: MediaAsset;
  imageClassName?: string;
  message: string;
  attribution?: string;
}

export interface TodaysDarshanSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  description: string;
  includesHeading: string;
  includes: readonly string[];
  ctaLabel: string;
  previousLabel: string;
  nextLabel: string;
  archiveToggleLabel: string;
  hideArchiveLabel: string;
  shareLabel: string;
  copiedLabel: string;
  emptyTitle: string;
  emptyMessage: string;
  emptyHint: string;
  /** Optional static authentic deity/darshan photograph shown while no dated entry exists. */
  featuredImage?: MediaAsset;
  featuredImageClassName?: string;
  /** REAL DATA ONLY: Add verified dated darshan photographs and messages here. */
  entries: readonly DarshanEntry[];
}

export interface GalleryCategoryTab {
  id: GalleryCategoryId;
  label: string;
}

export interface MediaGalleryItem {
  id: string;
  title: string;
  categoryId: Exclude<GalleryCategoryId, "all">;
  categoryLabel: string;
  caption: string;
  image: MediaAsset;
  imageClassName?: string;
  /** Set true only when direct download is explicitly permitted. */
  allowDownload?: boolean;
}

export interface PhotoGallerySectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  description: string;
  categoriesHeading: string;
  categories: readonly GalleryCategoryTab[];
  ctaLabel: string;
  emptyCategoryMessage: string;
  viewAllLabel: string;
  shareLabel: string;
  copiedLabel: string;
  downloadLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  items: readonly MediaGalleryItem[];
}

export interface WisdomEntry {
  id: string;
  label: string;
  quote: string;
  reflection?: string;
  /** Provide attribution only when verified. */
  attribution?: string;
}

export interface DailyWisdomSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  description: string;
  includesHeading: string;
  includes: readonly string[];
  featuredThought: WisdomEntry;
  scripturalTeaching: WisdomEntry;
  archiveHeading: string;
  archiveEmptyMessage: string;
  shareLabel: string;
  copiedLabel: string;
  /** REAL DATA ONLY: Add verified previous wisdom messages as published. */
  archive: readonly WisdomEntry[];
}

export interface VirtualAshramSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  description: string;
  includesHeading: string;
  includes: readonly string[];
  ctaLabel: string;
  featuredImage: MediaAsset;
  featuredImageClassName?: string;
  mediaStatusLabel: string;
  mediaStatusNote: string;
  has360Media: boolean;
  tourModalTitle: string;
}

export interface MediaDarshanCtaConfig {
  id: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface MediaDarshanPageContent {
  overview: MediaDarshanOverviewConfig;
  dailyPuja: DailyPujaSectionConfig;
  liveDarshan: LiveDarshanSectionConfig;
  todaysDarshan: TodaysDarshanSectionConfig;
  photoGallery: PhotoGallerySectionConfig;
  dailyWisdom: DailyWisdomSectionConfig;
  virtualAshram: VirtualAshramSectionConfig;
  cta: MediaDarshanCtaConfig;
}

export const MEDIA_DARSHAN_CONTENT: MediaDarshanPageContent = {
  overview: {
    id: "media-darshan-overview",
    eyebrow: "ISWR FOUNDATION",
    title: "Media & Darshan",
    subtitle:
      "Stay connected with our daily worship, spiritual moments and divine experiences.",
    cards: [
      {
        id: "daily-puja-schedule",
        title: "Daily Puja Schedule",
        description:
          "Explore our daily worship timings, rituals and prayer schedule.",
        ctaLabel: "Learn More",
        href: "#daily-puja-schedule",
        backgroundColor: "#E8EBFF",
        textColor: "#212640",
        mutedTextColor: "#42496B",
        borderColor: "#D2D7F5",
      },
      {
        id: "live-darshan",
        title: "Live Darshan",
        description:
          "Experience live prayers, puja and spiritual moments from the ashram.",
        ctaLabel: "Watch Live",
        href: "#live-darshan",
        backgroundColor: "#E5F1EF",
        textColor: "#1D3633",
        mutedTextColor: "#3D5B57",
        borderColor: "#CDE3DF",
      },
      {
        id: "todays-darshan",
        title: "Today's Darshan",
        description:
          "Receive daily divine darshan through photographs and spiritual messages.",
        ctaLabel: "View Darshan",
        href: "#todays-darshan",
        backgroundColor: "#F3E8ED",
        textColor: "#3B232E",
        mutedTextColor: "#634653",
        borderColor: "#E4CFD8",
      },
      {
        id: "photo-gallery",
        title: "Photo Gallery",
        description:
          "Explore photographs of spiritual gatherings, rituals and ashram life.",
        ctaLabel: "Explore Gallery",
        href: "#photo-gallery",
        backgroundColor: "#F8EBDD",
        textColor: "#3D2B1D",
        mutedTextColor: "#664E3B",
        borderColor: "#EBD6BF",
      },
    ],
  },

  dailyPuja: {
    id: "daily-puja-schedule",
    eyebrow: "Daily Worship & Prayer",
    title: "Daily Puja Schedule",
    subheading: "Daily Worship & Prayer",
    description:
      "Discover the daily rituals and sacred ceremonies performed at our ashram.",
    activitiesHeading: "Daily Observances",
    activities: [
      "Morning Puja",
      "Bhog Offering",
      "Evening Aarti",
      "Special Prayers",
    ],
    ctaLabel: "View Schedule",
    closeScheduleLabel: "Hide Schedule Details",
    image: {
      src: "/images/darshan/daily-puja-darshan.jpg",
      alt: "Sacred lotus foot of Maa Kali adorned with gold anklet and red alta resting upon Lord Shiva with hibiscus flowers and rudraksha mala",
      width: 1600,
      height: 1066,
    },
    imageClassName: "object-center",
    scheduleNoticeTitle: "Confirmed Worship Timings",
    scheduleNoticeEmpty:
      "Confirmed daily worship timings have not yet been published online. Please reach out through our Contact page for current ashram prayer hours before visiting.",
    confirmedTimings: [],
  },

  liveDarshan: {
    id: "live-darshan",
    eyebrow: "Experience Divine Presence",
    title: "Live Darshan",
    subheading: "Experience Divine Presence",
    description:
      "Connect with the ashram through live streaming of daily worship and spiritual ceremonies.",
    includesHeading: "Streaming Offerings",
    includes: ["Live Puja", "Live Aarti", "Spiritual Programs"],
    ctaLabel: "Watch Live",
    liveBadgeLabel: "LIVE",
    offlineBadgeLabel: "Stream Currently Offline",
    offlineTitle: "No Live Broadcast in Progress",
    offlineDescription:
      "A verified live streaming feed is not currently active. When live puja, aarti, or spiritual programs begin, the broadcast player will appear here.",
    offlineActionLabel: "Explore Photo Gallery",
    offlineActionHref: "#photo-gallery",
    fullscreenLabel: "Fullscreen",
    exitFullscreenLabel: "Exit Fullscreen",
    upcomingHeading: "Upcoming Confirmed Sessions",
    upcomingEmptyMessage:
      "No upcoming live streaming sessions are confirmed at this time.",
    recordedHeading: "Recorded Darshan & Programs",
    recordedEmptyMessage:
      "Recorded sessions will be listed here once verified videos are published.",
    liveStream: null,
    upcomingSessions: [],
    recordedVideos: [],
  },

  todaysDarshan: {
    id: "todays-darshan",
    eyebrow: "A Moment of Divine Blessings",
    title: "Today's Darshan",
    subheading: "A Moment of Divine Blessings",
    description:
      "Begin each day with a divine glimpse of the deity or spiritual guru, accompanied by a message of peace and wisdom.",
    includesHeading: "Featured Elements",
    includes: [
      "Daily Darshan Photograph",
      "Spiritual Message",
      "Previous Darshan Archive",
    ],
    ctaLabel: "View Today's Darshan",
    previousLabel: "Previous",
    nextLabel: "Next",
    archiveToggleLabel: "Browse Archive",
    hideArchiveLabel: "Hide Archive",
    shareLabel: "Share Darshan",
    copiedLabel: "Link Copied",
    emptyTitle: "Daily Darshan Awaits Upload",
    emptyMessage:
      "No dated darshan photograph or daily spiritual message has been published yet. Verified daily darshan uploads and archive entries will appear here as they are released.",
    emptyHint: "Placeholder — public/images/darshan/",
    featuredImage: {
      src: "/images/darshan/todays-darshan-maa-kali.jpg",
      alt: "Sacred portrait of Maa Kali adorned with gold crown, ornaments, yellow silk saree, and red hibiscus garland",
      width: 1333,
      height: 2000,
    },
    featuredImageClassName: "object-[50%_22%]",
    entries: [],
  },

  photoGallery: {
    id: "photo-gallery",
    eyebrow: "Memories of Faith & Devotion",
    title: "Photo Gallery",
    subheading: "Memories of Faith & Devotion",
    description:
      "Explore our collection of photographs capturing the spiritual journey, sacred celebrations and meaningful moments of the ashram.",
    categoriesHeading: "Gallery Categories",
    categories: [
      { id: "all", label: "All Photos" },
      { id: "puja-rituals", label: "Puja & Rituals" },
      { id: "spiritual-gatherings", label: "Spiritual Gatherings" },
      { id: "ashram-moments", label: "Ashram Moments" },
      { id: "special-occasions", label: "Special Occasions" },
    ],
    ctaLabel: "Explore Gallery",
    emptyCategoryMessage:
      "Verified photographs for this category have not been published yet. New authentic moments will be added as gatherings take place.",
    viewAllLabel: "View All Photos",
    shareLabel: "Share",
    copiedLabel: "Link Copied",
    downloadLabel: "Download",
    closeLabel: "Close",
    prevLabel: "Prev",
    nextLabel: "Next",
    items: [
      {
        id: "spiritual-discourse",
        title: "Spiritual Discourse & Satsang",
        categoryId: "spiritual-gatherings",
        categoryLabel: "Spiritual Gatherings",
        caption:
          "Swami Iswaranand Prabhuji Maharaj in yellow attire with a peacock-feather turban and flower garland delivering a spiritual discourse.",
        image: {
          src: "/images/darshan/spiritual-discourse.jpg",
          alt: "Swami Iswaranand Prabhuji Maharaj in yellow attire with a peacock-feather turban and flower garland speaking at a microphone during a spiritual discourse",
          width: 1600,
          height: 926,
        },
        imageClassName: "object-[52%_18%]",
        allowDownload: false,
      },
      {
        id: "shiva-shrine-worship",
        title: "Shiva Shrine & Devotees",
        categoryId: "puja-rituals",
        categoryLabel: "Puja & Rituals",
        caption:
          "Priests and devotees gathered beside the decorated Shiva shrine adorned with lotus garlands, floral arches, and a hanging golden kalash.",
        image: {
          src: "/images/darshan/shiva-shrine-worship.jpg",
          alt: "Four devotees and priests in traditional attire standing beside a decorated Shiva shrine adorned with lotus garlands and floral arches",
          width: 2000,
          height: 1333,
        },
        imageClassName: "object-[50%_28%]",
        allowDownload: false,
      },
      {
        id: "devotional-kirtan",
        title: "Devotional Kirtan & Bhajan",
        categoryId: "special-occasions",
        categoryLabel: "Special Occasions",
        caption:
          "Musicians performing devotional kirtan with harmonium and tabla during a temple gathering.",
        image: {
          src: "/images/darshan/devotional-kirtan.jpg",
          alt: "Musicians performing devotional kirtan with harmonium and tabla in front of a temple banner",
          width: 1600,
          height: 1066,
        },
        imageClassName: "object-[50%_40%]",
        allowDownload: false,
      },
      {
        id: "go-seva-ashram-care",
        title: "Go-Seva & Morning Care",
        categoryId: "ashram-moments",
        categoryLabel: "Ashram Moments",
        caption:
          "Swami Iswaranand Prabhuji Maharaj offering green fodder to cows in warm morning sunlight at a goshala.",
        image: {
          src: "/images/banners/about-hero-banner.jpg",
          alt: "Swami Iswaranand Prabhuji Maharaj in golden sunlight offering green fodder to cows at a goshala",
          width: 1920,
          height: 836,
        },
        imageClassName: "object-[85%_35%]",
        allowDownload: false,
      },
    ],
  },

  dailyWisdom: {
    id: "daily-spiritual-wisdom",
    eyebrow: "Words That Inspire the Soul",
    title: "Daily Spiritual Wisdom",
    subheading: "Words That Inspire the Soul",
    description:
      "Discover meaningful spiritual thoughts, timeless wisdom and reflections that encourage peace, devotion and inner transformation.",
    includesHeading: "Reflections Include",
    includes: [
      "Daily Spiritual Thought",
      "Short Spiritual Reflection",
      "Wisdom from Scriptures and Spiritual Teachings",
      "Previous Messages Archive",
    ],
    featuredThought: {
      id: "iswr-core-formula",
      label: "Core Spiritual Thought",
      quote: "Silence + Love + Wisdom = Liberation.",
      reflection:
        "Inner order begins when quiet contemplation, heartfelt devotion, and clear understanding are practiced together in everyday life.",
      attribution: "ISWR Foundation Philosophy",
    },
    scripturalTeaching: {
      id: "upanishadic-unity",
      label: "Scriptural Teaching",
      quote: "Ekam Eva Advitiyam Brahma — Reality is One, without a second.",
      reflection:
        "Advaita invites us to recognize a single, indivisible consciousness beneath outward differences, dissolving fear and nurturing harmony.",
      attribution: "Upanishadic Teaching",
    },
    archiveHeading: "Previous Messages Archive",
    archiveEmptyMessage:
      "Additional dated reflections and verified teaching notes will be archived here as they are published.",
    shareLabel: "Share Thought",
    copiedLabel: "Copied to Clipboard",
    archive: [],
  },

  virtualAshram: {
    id: "virtual-ashram",
    eyebrow: "Explore Our Spiritual Environment",
    title: "Experience the Ashram Virtually",
    subheading: "Explore Our Spiritual Environment",
    description:
      "Take a closer look at the peaceful environment, sacred spaces and spiritual atmosphere of our ashram through photographs and videos.",
    includesHeading: "Experience Highlights",
    includes: [
      "Ashram Photo Tour",
      "Video Tour",
      "Spiritual Environment",
      "Sacred Spaces",
    ],
    ctaLabel: "Explore the Ashram",
    featuredImage: {
      src: "/images/banners/about-hero-banner.jpg",
      alt: "Peaceful morning sunlight during go-seva with Swami Iswaranand Prabhuji Maharaj",
      width: 1920,
      height: 836,
    },
    featuredImageClassName: "object-[88%_35%]",
    mediaStatusLabel: "Photo Experience Available",
    mediaStatusNote:
      "Authentic video tours and 360-degree panoramas are not yet available. Explore our current foundation photographs in the interactive photo tour below.",
    has360Media: false,
    tourModalTitle: "Foundation Photo Tour",
  },

  cta: {
    id: "stay-connected",
    title: "Stay Connected With ISWR",
    description:
      "Continue your spiritual journey with us. Explore our activities, participate in upcoming events and stay connected with the teachings of peace, devotion and wisdom.",
    primaryCtaLabel: "Explore Our Activities",
    primaryCtaHref: "/activities",
    secondaryCtaLabel: "Contact Us",
    secondaryCtaHref: "/contact",
  },
};
