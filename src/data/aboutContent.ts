import type { MediaAsset } from "@/data/siteContent";

export type CoreValueId =
  | "spirituality"
  | "peace"
  | "faith"
  | "trust"
  | "tradition"
  | "elegance"
  | "warmth"
  | "service";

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
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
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
    label: "ABOUT ISWR FOUNDATION",
    title: "The Blueprint of a New Spiritual Civilization.",
    description:
      "A sacred confluence where Advaita's quiet infinity meets Gaudiya Bhakti's intimate divinity — rooted in tradition, inner transformation, and service.",
    ctaLabel: "Read Our Story",
    ctaHref: "#about-foundation",
    image: {
      src: "/images/banners/about-hero-banner.jpg",
      alt: "Founder-Chairman Swami Iswaranand Prabhuji Maharaj in golden sunlight offering green fodder to cows at a goshala",
      width: 1920,
      height: 836,
    },
  },

  intro: {
    id: "about-foundation",
    eyebrow: "01. ABOUT ISWOR",
    title: "Rooted in Tradition. Guided by Faith.",
    tagline:
      "Inner Spirituality is the new Dharma. Wisdom is the new Tapasya.",
    paragraphs: [
      "ISWOR Foundation (Inner Spirituality and Wisdom Organisation) represents a vision of a new spiritual civilisation built upon inner spirituality, universal wisdom, devotion, self-realisation, and humanitarian service.",
      "Conceived as a sacred confluence where Advaita's quiet infinity meets Gaudiya Bhakti's intimate divinity, ISWOR draws inspiration from the universal message of Sri Ramakrishna Paramahansa — affirming that devotion and knowledge are complementary paths towards truth.",
      "ISWOR exists because modern humanity faces a widening alignment gap between outer activity and inner awakening. Surrounded by progress yet starved of stillness, the world has learned to move faster while forgetting how to become still.",
      "Seeking to make spirituality relevant to modern life, ISWOR extends beyond external ritual and religious identity towards inner transformation, ethical living, conscious relationships, social responsibility, and universal compassion.",
    ],
    closingQuote:
      "ISWOR is the architecture of inner order in an age of inner noise.",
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
      { id: "service", label: "Service" },
    ],
  },

  founder: {
    id: "founder",
    eyebrow: "02. THE FOUNDER-CHAIRMAN",
    title: "Meet Our Founder-Chairman",
    name: "Swami Iswaranand\nPrabhuji Maharaj",
    designation: "Founder-Chairman – ISWOR Foundation",
    image: {
      src: "/images/founder/acharya-debdutta.jpg",
      alt: "Founder-Chairman Swami Iswaranand Prabhuji Maharaj in yellow traditional attire with a lotus garland performing sacred havan",
      width: 1080,
      height: 1920,
    },
    placeholderNote:
      "Portrait placeholder — Swami Iswaranand Prabhuji Maharaj (public/images/founder/)",
    bioParagraphs: [
      "With over 28 years of experience in Vedic Astrology, Numerology, and Vastu Shastra, Swami Iswaranand Prabhuji Maharaj is a Kolkata-based spiritual practitioner dedicated to sharing the knowledge and wisdom of traditional Indian sciences.",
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
      "Standing at the meeting point of Sri Ramakrishna's timeless message and the demands of a modern, connected world, Swami Iswaranand Prabhuji Maharaj works to articulate eternal spiritual wisdom in a clear contemporary language.",
      "As Founder-Chairman of ISWOR Foundation, his vision is to protect doctrinal clarity, build a Dharma-aligned community, and shape ISWOR into an enduring sanctuary where silence, love, and wisdom become lived reality.",
    ],
  },

  philosophy: {
    id: "our-philosophy",
    eyebrow: "03. OUR PHILOSOPHY",
    title: "Advaita, Bhakti & Lived Awakening",
    subheading: "Silence + Love + Wisdom = Liberation.",
    paragraphs: [
      "At the heart of ISWOR stands the Upanishadic proclamation — Ekam Eva Advitiyam Brahma: Reality is One, without a second. Advaita affirms that all existence rises from a single, indivisible Consciousness, dissolving fear and sectarian boundaries through the recognition of unity.",
      "If Advaita is ISWOR's sky, Gaudiya Bhakti is its heartbeat. Guided by Sri Ramakrishna Paramahansa's truth that Prema Paramam — Love is the highest truth — ISWOR reveres devotion not as empty performance, but as a living relationship of humility, presence, and service.",
      "Refusing to keep Dharma confined to temple walls, ISWOR insists that eternal truth must enter work, family, relationships, and character — cultivating human beings who think clearly, love deeply, act responsibly, and stand inwardly free.",
    ],
    closingQuote:
      "As many faiths, so many paths — yet Truth is One.",
  },
};
