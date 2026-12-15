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
      sectionLabel: "03 / OUR INITIATIVES",
      title: "Ashram",
      href: "#ashram",
      cardPlaceholderNote:
        "Ashram photograph — public/images/activities/ashram-card.jpg",
      primaryPlaceholderNote:
        "Ashram main photograph — public/images/activities/ashram-main.jpg",
      introText:
        "Placeholder introduction for Ashram — replace with confirmed details about ISWR Foundation's ashram space, daily spiritual atmosphere, and sanctuary vision.",
      detailParagraphs: [
        "Editable description block 1 for Ashram: add verified information on the purpose, contemplative environment, and spiritual disciplines nurtured within the ashram.",
        "Editable description block 2 for Ashram: include confirmed visitor guidance, observance schedules, or community welcoming details once finalised.",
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
      sectionLabel: "04 / OUR INITIATIVES",
      title: "Education",
      href: "#education",
      cardPlaceholderNote:
        "Education photograph — public/images/activities/education-card.jpg",
      primaryPlaceholderNote:
        "Education main photograph — public/images/activities/education-main.jpg",
      introText:
        "Placeholder introduction for Education — replace with confirmed details about ISWR Foundation's educational ethos, study initiatives, and value-based learning.",
      detailParagraphs: [
        "Editable description block 1 for Education: outline verified study areas, traditional knowledge preservation, and learning objectives guided by the foundation.",
        "Editable description block 2 for Education: add confirmed details on workshops, study materials, or learning formats when available.",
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
      sectionLabel: "05 / OUR INITIATIVES",
      title: "Seva",
      href: "#seva",
      cardPlaceholderNote:
        "Seva photograph — public/images/activities/seva-card.jpg",
      primaryPlaceholderNote:
        "Seva main photograph — public/images/activities/seva-main.jpg",
      introText:
        "Placeholder introduction for Seva — replace with confirmed details describing ISWR Foundation's spirit of selfless service and community care.",
      detailParagraphs: [
        "Editable description block 1 for Seva: describe the foundation's verified service principles and areas of compassionate community support.",
        "Editable description block 2 for Seva: share confirmed guidance on how volunteers and well-wishers can participate once programmes are finalised.",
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
      sectionLabel: "06 / OUR INITIATIVES",
      title: "Publishing",
      href: "#publishing",
      cardPlaceholderNote:
        "Publishing photograph — public/images/activities/publishing-card.jpg",
      primaryPlaceholderNote:
        "Publishing main photograph — public/images/activities/publishing-main.jpg",
      introText:
        "Placeholder introduction for Publishing — replace with confirmed details about ISWR Foundation's publications, writings, and spiritual literature.",
      detailParagraphs: [
        "Editable description block 1 for Publishing: describe verified editorial goals, themes explored, and the preservation of traditional insights in print or digital form.",
        "Editable description block 2 for Publishing: list confirmed books, journals, or study resources once titles are officially released.",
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
      sectionLabel: "07 / OUR INITIATIVES",
      title: "Satsang",
      href: "#satsang",
      cardPlaceholderNote:
        "Satsang photograph — public/images/activities/satsang-card.jpg",
      primaryPlaceholderNote:
        "Satsang main photograph — public/images/activities/satsang-main.jpg",
      introText:
        "Placeholder introduction for Satsang — replace with confirmed details about spiritual gatherings, discourses, and shared contemplation.",
      detailParagraphs: [
        "Editable description block 1 for Satsang: describe the atmosphere of dialogue, devotion, and reflective fellowship envisioned for seekers.",
        "Editable description block 2 for Satsang: add confirmed gathering rhythms, themes, or participation details when announced.",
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
      sectionLabel: "08 / OUR INITIATIVES",
      title: "Youth",
      href: "#youth",
      cardPlaceholderNote:
        "Youth photograph — public/images/activities/youth-card.jpg",
      primaryPlaceholderNote:
        "Youth main photograph — public/images/activities/youth-main.jpg",
      introText:
        "Placeholder introduction for Youth — replace with confirmed details about ISWR Foundation's engagement with young minds, character, and purposeful living.",
      detailParagraphs: [
        "Editable description block 1 for Youth: add verified information on nurturing inner clarity, ethical values, and spiritual curiosity among youth.",
        "Editable description block 2 for Youth: outline confirmed youth dialogues, mentorship, or community participation initiatives when available.",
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
          alt: "Founder-Chairman Swami Iswarananda Prabhuji in golden sunlight offering green fodder to cows at a goshala",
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
          alt: "Founder-Chairman Swami Iswarananda Prabhuji performing sacred havan",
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
