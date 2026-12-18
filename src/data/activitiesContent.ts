import type { MediaAsset } from "@/data/siteContent";

export type InitiativeId =
  | "ashram"
  | "education"
  | "seva"
  | "publishing"
  | "satsang"
  | "youth";

export interface SupportingMediaItem {
  id: string;
  image?: MediaAsset;
  placeholderNote: string;
}

export interface InitiativeItem {
  id: InitiativeId;
  sectionLabel: string;
  title: string;
  href: `#${InitiativeId}`;
  cardPlaceholderNote: string;
  cardImage?: MediaAsset;
  primaryImage?: MediaAsset;
  primaryPlaceholderNote: string;
  introText: string;
  detailParagraphs: readonly string[];
  editableHint: string;
  supportingMedia: readonly SupportingMediaItem[];
}

export interface ActivitiesHeroConfig {
  id: string;
  label: string;
  title: string;
  tagline: string;
  image: MediaAsset;
}

export interface InitiativeOverviewConfig {
  id: string;
  label: string;
  title: string;
  exploreLabel: string;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  caption: string;
  image?: MediaAsset;
  imageClassName?: string;
  aspectRatio?: "4/3" | "4/5" | "1/1";
  placeholderNote: string;
}

export interface ActivitiesGalleryConfig {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  items: readonly GalleryPhotoItem[];
}

export interface ActivitiesCtaConfig {
  id: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface ActivitiesPageContent {
  hero: ActivitiesHeroConfig;
  overview: InitiativeOverviewConfig;
  initiatives: readonly InitiativeItem[];
  gallery: ActivitiesGalleryConfig;
  cta: ActivitiesCtaConfig;
}

export const ACTIVITIES_PAGE_CONTENT: ActivitiesPageContent = {
  hero: {
    id: "activities-introduction",
    label: "01 / INTRODUCTION",
    title: "Our Activities",
    tagline:
      "Six Initiatives. One Purpose. A Journey Towards a Better Society.",
    image: {
      src: "/images/banners/about-hero-banner.jpg",
      alt: "ISWR Foundation spiritual and community service in warm golden sunlight",
      width: 1920,
      height: 836,
    },
  },

  overview: {
    id: "explore-activities",
    label: "02 / EXPLORE ACTIVITIES",
    title: "Our Six Initiatives",
    exploreLabel: "Explore More",
  },

  // PLACEHOLDER DESCRIPTIONS: Replace `introText`, `detailParagraphs`, and images below
  // with verified ISWR Foundation details and photographs in `public/images/activities/`.
  initiatives: [
    {
      id: "ashram",
      sectionLabel: "01 / OUR INITIATIVES",
      title: "ISWOR Ashram (2026–2028)",
      href: "#ashram",
      cardPlaceholderNote:
        "Ashram photograph — public/images/activities/ashram-card.jpg",
      primaryPlaceholderNote:
        "Ashram main photograph — public/images/activities/ashram-main.jpg",
      introText:
        "A living university of silence, wisdom, and devotion — envisioned as the heart that beats for generations.",
      detailParagraphs: [
        "Planned for 2026–2028, the proposed ISWOR Ashram is designed as a sanctuary for contemplation, sacred study, and communal upliftment.",
        "Its envisioned spaces include meditation domes, a Kali–Krishna Sangam Mandir, a spiritual healing courtyard, the Sri Ramakrishna Universal Wisdom Library, a Bhakti music and kirtan hall, and a youth spiritual innovation centre.",
      ],
      editableHint:
        "Content placeholder — update Ashram copy and images in src/data/activitiesContent.ts.",
      supportingMedia: [
        {
          id: "ashram-support-1",
          placeholderNote:
            "Supporting photo 01 — public/images/activities/ashram-1.jpg",
        },
        {
          id: "ashram-support-2",
          placeholderNote:
            "Supporting photo 02 — public/images/activities/ashram-2.jpg",
        },
      ],
    },
    {
      id: "education",
      sectionLabel: "02 / OUR INITIATIVES",
      title: "Online Spiritual University",
      href: "#education",
      cardPlaceholderNote:
        "Education photograph — public/images/activities/education-card.jpg",
      primaryPlaceholderNote:
        "Education main photograph — public/images/activities/education-main.jpg",
      introText:
        "A borderless platform where ancient wisdom meets digital mastery.",
      detailParagraphs: [
        "The proposed ISWOR Online Spiritual University is envisioned as an accessible learning space bringing timeless spiritual principles into everyday modern life.",
        "Planned areas of study include meditation, Bhakti psychology, dharma-based leadership, relationship healing, spiritual parenting, mind-body alignment, karma design, and life purpose.",
      ],
      editableHint:
        "Content placeholder — update Education copy and images in src/data/activitiesContent.ts.",
      supportingMedia: [
        {
          id: "education-support-1",
          placeholderNote:
            "Supporting photo 01 — public/images/activities/education-1.jpg",
        },
        {
          id: "education-support-2",
          placeholderNote:
            "Supporting photo 02 — public/images/activities/education-2.jpg",
        },
      ],
    },
    {
      id: "seva",
      sectionLabel: "03 / OUR INITIATIVES",
      title: "ISWOR Seva Mandal",
      href: "#seva",
      cardPlaceholderNote:
        "Seva photograph — public/images/activities/seva-card.jpg",
      primaryPlaceholderNote:
        "Seva main photograph — public/images/activities/seva-main.jpg",
      introText:
        "Because spirituality without service is incomplete — ISWOR creates not believers, but warriors of compassion.",
      detailParagraphs: [
        "ISWOR Seva Mandal is the foundation's humanitarian wing, dedicated to translating inner awakening into practical care for communities in need.",
        "Proposed humanitarian initiatives include feeding programmes, education support, rural upliftment, women's empowerment, mental-health counselling, and youth guidance away from addiction.",
      ],
      editableHint:
        "Content placeholder — update Seva copy and images in src/data/activitiesContent.ts.",
      supportingMedia: [
        {
          id: "seva-support-1",
          placeholderNote:
            "Supporting photo 01 — public/images/activities/seva-1.jpg",
        },
        {
          id: "seva-support-2",
          placeholderNote:
            "Supporting photo 02 — public/images/activities/seva-2.jpg",
        },
      ],
    },
    {
      id: "publishing",
      sectionLabel: "04 / OUR INITIATIVES",
      title: "ISWOR Wisdom Publishing",
      href: "#publishing",
      cardPlaceholderNote:
        "Publishing photograph — public/images/activities/publishing-card.jpg",
      primaryPlaceholderNote:
        "Publishing main photograph — public/images/activities/publishing-main.jpg",
      introText:
        "Books, documentaries, and podcasts designed to help the movement speak in the language of the future.",
      detailParagraphs: [
        "ISWOR Wisdom Publishing is a planned knowledge and media initiative exploring inner spirituality pathways, Bhakti Sutras, the Kali–Krishna unified doctrine, and Sri Ramakrishna for the modern mind.",
        "The publishing wing is structured to grow into books, articles, documentaries, podcasts, and digital publications as works are released.",
      ],
      editableHint:
        "Content placeholder — update Publishing copy and images in src/data/activitiesContent.ts.",
      supportingMedia: [
        {
          id: "publishing-support-1",
          placeholderNote:
            "Supporting photo 01 — public/images/activities/publishing-1.jpg",
        },
        {
          id: "publishing-support-2",
          placeholderNote:
            "Supporting photo 02 — public/images/activities/publishing-2.jpg",
        },
      ],
    },
    {
      id: "satsang",
      sectionLabel: "05 / OUR INITIATIVES",
      title: "Global Satsang Network",
      href: "#satsang",
      cardPlaceholderNote:
        "Satsang photograph — public/images/activities/satsang-card.jpg",
      primaryPlaceholderNote:
        "Satsang main photograph — public/images/activities/satsang-main.jpg",
      introText:
        "A future global network (Phase 1: 2026–2036) carrying one luminous formula: Silence + Love + Wisdom = Liberation.",
      detailParagraphs: [
        "The ISWOR Global Satsang Network envisions connected chapters across India and the world, uniting seekers in shared contemplation and devotion.",
        "Planned chapters span Kolkata, Hooghly, Burdwan, Purulia, Bankura, Uttarakhand, Uttar Pradesh, Kerala, and Karnataka, alongside international chapters in the United Kingdom, the USA, Dubai, and the African continent.",
      ],
      editableHint:
        "Content placeholder — update Satsang copy and images in src/data/activitiesContent.ts.",
      supportingMedia: [
        {
          id: "satsang-support-1",
          placeholderNote:
            "Supporting photo 01 — public/images/activities/satsang-1.jpg",
        },
        {
          id: "satsang-support-2",
          placeholderNote:
            "Supporting photo 02 — public/images/activities/satsang-2.jpg",
        },
      ],
    },
    {
      id: "youth",
      sectionLabel: "06 / OUR INITIATIVES",
      title: "Youth & Inner Awakening",
      href: "#youth",
      cardPlaceholderNote:
        "Youth photograph — public/images/activities/youth-card.jpg",
      primaryPlaceholderNote:
        "Youth main photograph — public/images/activities/youth-main.jpg",
      introText:
        "Guiding young minds toward clarity, resilience, and purposeful living.",
      detailParagraphs: [
        "Through the proposed youth spiritual innovation centre at ISWOR Ashram and youth guidance away from addiction under ISWOR Seva Mandal, the foundation places young people at the heart of renewal.",
        "These planned efforts aim to nurture inner strength, ethical leadership, and compassionate service for the next generation.",
      ],
      editableHint:
        "Content placeholder — update Youth copy and images in src/data/activitiesContent.ts.",
      supportingMedia: [
        {
          id: "youth-support-1",
          placeholderNote:
            "Supporting photo 01 — public/images/activities/youth-1.jpg",
        },
        {
          id: "youth-support-2",
          placeholderNote:
            "Supporting photo 02 — public/images/activities/youth-2.jpg",
        },
      ],
    },
  ],

  gallery: {
    id: "our-journey",
    label: "OUR JOURNEY",
    title: "Moments That Reflect Our Journey",
    subtitle:
      "Existing foundation imagery paired with dedicated gallery slots ready for upcoming activity photographs.",
    items: [
      {
        id: "journey-1",
        title: "Goshala Seva & Golden Sunlight",
        caption:
          "Existing foundation photograph — Goshala care and compassionate service.",
        image: {
          src: "/images/banners/about-hero-banner.jpg",
          alt: "Founder-Chairman Swami Iswaranand Prabhuji Maharaj in golden sunlight offering green fodder to cows at a goshala",
          width: 1920,
          height: 836,
        },
        imageClassName: "object-[88%_center]",
        aspectRatio: "1/1",
        placeholderNote: "Gallery photo 01 — public/images/activities/",
      },
      {
        id: "journey-2",
        title: "Sanctuary Darshan",
        caption:
          "Existing foundation photograph — Sacred Maa Kali shrine adorned with hibiscus garlands.",
        image: {
          src: "/images/banners/hero-banner.jpg",
          alt: "Maa Kali sacred deity adorned with red hibiscus garlands and gold ornaments beside carved temple pillars",
          width: 1500,
          height: 600,
        },
        imageClassName: "object-right",
        aspectRatio: "4/5",
        placeholderNote: "Gallery photo 02 — public/images/darshan/",
      },
      {
        id: "journey-3",
        title: "Sacred Havan Observance",
        caption:
          "Existing foundation photograph — Traditional havan ceremony led by the Founder-Chairman.",
        image: {
          src: "/images/founder/acharya-debdutta.jpg",
          alt: "Founder-Chairman Swami Iswaranand Prabhuji Maharaj performing sacred havan",
          width: 1080,
          height: 1920,
        },
        imageClassName: "object-top",
        aspectRatio: "4/5",
        placeholderNote: "Gallery photo 03 — public/images/darshan/",
      },
      {
        id: "journey-4",
        title: "Ashram & Contemplation",
        caption:
          "Placeholder slot — replace with a verified Ashram activity photograph.",
        aspectRatio: "4/3",
        placeholderNote:
          "Gallery placeholder — public/images/activities/journey-ashram.jpg",
      },
      {
        id: "journey-5",
        title: "Education & Study",
        caption:
          "Placeholder slot — replace with a verified Education activity photograph.",
        aspectRatio: "1/1",
        placeholderNote:
          "Gallery placeholder — public/images/activities/journey-education.jpg",
      },
      {
        id: "journey-6",
        title: "Satsang & Youth Fellowship",
        caption:
          "Placeholder slot — replace with a verified Satsang or Youth photograph.",
        aspectRatio: "4/3",
        placeholderNote:
          "Gallery placeholder — public/images/activities/journey-satsang.jpg",
      },
    ],
  },

  cta: {
    id: "join-our-journey",
    title: "Be a Part of Our Journey",
    description: "Connect with us and contribute to a meaningful purpose.",
    primaryCtaLabel: "Get Involved",
    primaryCtaHref: "/donate",
    secondaryCtaLabel: "Contact Us",
    secondaryCtaHref: "/contact",
  },
};
