import { HERO_IMAGE, type MediaAsset } from "@/data/siteContent";

export type CoreValueId =
  | "spirituality"
  | "peace"
  | "faith"
  | "trust"
  | "tradition"
  | "elegance"
  | "warmth";

export interface CoreValueItem {
  id: CoreValueId;
  label: string;
}

export interface ExpertiseArea {
  number: string;
  title: string;
  description: string;
}

export interface AboutHeroConfig {
  id: string;
  image: MediaAsset;
}

export interface AboutFoundationIntroConfig {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  paragraphs: readonly string[];
  closingQuote: string;
}

export interface AboutCoreValuesConfig {
  id: string;
  eyebrow: string;
  title: string;
  items: readonly CoreValueItem[];
}

export interface AboutFounderConfig {
  id: string;
  eyebrow: string;
  title: string;
  name: string;
  designation: string;
  image?: MediaAsset;
  placeholderNote: string;
  bioParagraphs: readonly string[];
  expertiseHeading: string;
  expertiseAreas: readonly ExpertiseArea[];
  closingParagraphs: readonly string[];
}

export interface AboutPhilosophyConfig {
  id: string;
  eyebrow: string;
  title: string;
  subheading: string;
  paragraphs: readonly string[];
  closingQuote: string;
}

export interface AboutPageContent {
  hero: AboutHeroConfig;
  intro: AboutFoundationIntroConfig;
  coreValues: AboutCoreValuesConfig;
  founder: AboutFounderConfig;
  philosophy: AboutPhilosophyConfig;
}

export const ABOUT_PAGE_CONTENT: AboutPageContent = {
  hero: {
    id: "about-hero",
    image: {
      src: HERO_IMAGE.src,
      alt: "ISWR Foundation architectural heritage banner",
      width: HERO_IMAGE.width,
      height: HERO_IMAGE.height,
    },
  },

  intro: {
    id: "about-foundation",
    eyebrow: "01. ABOUT US",
    title: "About ISWR Foundation",
    tagline: "Rooted in Tradition. Guided by Faith. Inspired by Spirituality.",
    paragraphs: [
      "ISWR Foundation is an initiative inspired by the timeless wisdom of Indian spiritual traditions, the essence of faith, and the pursuit of inner peace. Founded on the belief that spirituality is an integral part of a meaningful life, the foundation seeks to create a space where traditional knowledge, spiritual awareness, and human values come together.",
      "Our philosophy revolves around seven guiding principles: Spirituality, Peace, Faith, Trust, Tradition, Elegance, and Warmth. These values represent our identity and shape the way we connect with individuals, preserve cultural heritage, and share the wisdom of traditional spiritual practices.",
      "We believe that spirituality goes beyond rituals; it is a journey of self-discovery, understanding, devotion, and harmony. Through our commitment to traditional wisdom and spiritual guidance, we aspire to encourage individuals to embrace positivity, strengthen their faith, and discover a deeper sense of balance in life.",
      "At ISWR Foundation, we envision an environment where ancient traditions remain relevant, spiritual values are cherished, and every interaction reflects sincerity, compassion, and respect.",
    ],
    closingQuote:
      "Our purpose is to bring people closer to the essence of spirituality while preserving the beauty of tradition and the values that connect us all.",
  },

  coreValues: {
    id: "core-values",
    eyebrow: "OUR GUIDING PRINCIPLES",
    title: "Our Core Values",
    items: [
      { id: "spirituality", label: "Spirituality" },
      { id: "peace", label: "Peace" },
      { id: "faith", label: "Faith" },
      { id: "trust", label: "Trust" },
      { id: "tradition", label: "Tradition" },
      { id: "elegance", label: "Elegance" },
      { id: "warmth", label: "Warmth" },
    ],
  },

  founder: {
    id: "founder",
    eyebrow: "02. THE FOUNDER",
    title: "Meet Our Founder",
    name: "Acharya Debdutta",
    designation: "Founder – ISWR Foundation",
    placeholderNote:
      "Portrait placeholder — Acharya Debdutta (public/images/founder/)",
    bioParagraphs: [
      "With over 28 years of experience in Vedic Astrology, Numerology, and Vastu Shastra, Acharya Debdutta is a Kolkata-based spiritual practitioner dedicated to sharing the knowledge and wisdom of traditional Indian sciences.",
      "His journey is deeply rooted in the study and practice of ancient spiritual disciplines, including Vedic Astrology (Jyotish Shastra), Kundali Analysis, Horoscope Matching, Lal Kitab, Numerology, Name Analysis, and Vastu Shastra.",
      "Over the years, his areas of practice have focused on understanding the traditional interpretations of planetary positions, numerical influences, and spatial harmony to provide individuals with guidance on different aspects of life.",
    ],
    expertiseHeading: "His areas of expertise include:",
    expertiseAreas: [
      {
        number: "01",
        title: "Vedic Astrology",
        description:
          "Kundali analysis, planetary interpretations, marriage compatibility, horoscope matching, and Lal Kitab.",
      },
      {
        number: "02",
        title: "Numerology",
        description:
          "Birth number analysis, life path numbers, name numerology, and business name analysis.",
      },
      {
        number: "03",
        title: "Name Analysis",
        description:
          "Traditional numerological evaluation of personal, professional, and business names.",
      },
      {
        number: "04",
        title: "Vastu Shastra",
        description:
          "Residential, commercial, and property Vastu consultations based on traditional Indian principles.",
      },
    ],
    closingParagraphs: [
      "Through his knowledge and experience, Acharya Debdutta aims to make traditional spiritual practices accessible to individuals seeking guidance, clarity, and a deeper understanding of life's different dimensions.",
      "As the founder of ISWR Foundation, he envisions an organization that reflects the values of spirituality, faith, trust, and tradition while creating meaningful connections with people through the wisdom of ancient Indian knowledge systems.",
    ],
  },

  philosophy: {
    id: "our-philosophy",
    eyebrow: "03. OUR BELIEFS",
    title: "Our Philosophy",
    subheading: "A Journey of Faith, Tradition and Spiritual Harmony",
    paragraphs: [
      "At ISWR Foundation, we believe that the wisdom of the past holds meaningful lessons for the present and inspiration for the future.",
      "Our philosophy is centred on the belief that spirituality should bring peace, faith should inspire strength, trust should build lasting relationships, and tradition should continue to enrich generations.",
      "We strive to create an identity that reflects the grace of Indian heritage, the warmth of human connection, and the timeless beauty of spiritual values.",
    ],
    closingQuote:
      "ISWR Foundation is more than an identity; it represents a belief in spirituality, a respect for tradition, and a commitment to preserving the values that bring harmony to life.",
  },
};
