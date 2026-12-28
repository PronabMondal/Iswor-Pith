import type { HeroImageConfig } from "@/data/siteContent";

export interface ContactPurposeOption {
  id: string;
  label: string;
  subjectPrefix: string;
  guidance: string;
  responseNote: string;
}

export interface ContactDirectoryColumn {
  id: string;
  number: string;
  label: string;
  primary: string;
  secondary: string;
}

export interface ContactPageContent {
  hero: {
    id: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    emailCardLabel: string;
    locationCardLabel: string;
    locationValue: string;
    hoursCardLabel: string;
    hoursValue: string;
    image: HeroImageConfig;
    imageCaption: string;
  };
  concierge: {
    id: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    topicPrompt: string;
    purposes: readonly ContactPurposeOption[];
    /** Set verified foundation email here. */
    officialEmail: string;
    emailFallbackDisplay: string;
    sendEmailLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    pendingEmailNote: string;
  };
  directory: {
    id: string;
    columns: readonly ContactDirectoryColumn[];
  };
}

export const CONTACT_PAGE_CONTENT: ContactPageContent = {
  hero: {
    id: "contact-sanctuary",
    eyebrow: "CONTACT ISWOR",
    title: "Direct Correspondence & Reception",
    subtitle:
      "Reach ISWOR Foundation directly by email for Satsang schedules, Seva Mandal volunteering, institutional inquiries, or publishing updates.",
    emailCardLabel: "OFFICIAL EMAIL",
    locationCardLabel: "BASE",
    locationValue: "Kolkata, West Bengal, India",
    hoursCardLabel: "RECEPTION",
    hoursValue: "By prior correspondence & scheduled observances",
    image: {
      src: "/images/banners/contact-hero-banner.jpg",
      alt: "Sri Ramakrishna Paramahamsa seated in serene meditation before sunlit temple pillars",
      width: 1920,
      height: 836,
    },
    imageCaption: "Kolkata Sanctuary Correspondence · ISWOR Foundation",
  },

  concierge: {
    id: "direct-correspondence",
    eyebrow: "TOPIC-BASED EMAIL",
    title: "Choose Your Inquiry Topic",
    subtitle:
      "Select the area matching your message to open a pre-addressed email to iswor.org@gmail.com.",
    topicPrompt: "SELECT PURPOSE",
    purposes: [
      {
        id: "satsang",
        label: "Satsang & Gatherings",
        subjectPrefix: "[Satsang & Gatherings]",
        guidance:
          "For upcoming observances, spiritual discourses, and gathering timings in Kolkata and upcoming chapters.",
        responseNote: "Includes observance calendar guidance",
      },
      {
        id: "seva",
        label: "ISWOR Seva Mandal",
        subjectPrefix: "[Seva Mandal]",
        guidance:
          "To offer time or support for feeding programmes, education initiatives, rural upliftment, or youth guidance.",
        responseNote: "Routed to humanitarian coordination",
      },
      {
        id: "guidance",
        label: "Spiritual Inquiry",
        subjectPrefix: "[Spiritual Inquiry]",
        guidance:
          "For thoughtful questions regarding ISWOR’s philosophy uniting Advaita Realisation and Gaudiya Bhakti.",
        responseNote: "Handled with personal care",
      },
      {
        id: "publishing",
        label: "Publishing & Media",
        subjectPrefix: "[Publishing & Media]",
        guidance:
          "For ISWOR Wisdom Publishing updates, recordings, and verified institutional media requests.",
        responseNote: "Editorial & archive desk",
      },
    ],
    officialEmail: "iswor.org@gmail.com",
    emailFallbackDisplay: "Official email address pending confirmation",
    sendEmailLabel: "Compose Email",
    copyEmailLabel: "Copy Email",
    copiedEmailLabel: "Copied",
    pendingEmailNote:
      "Add the confirmed foundation email to officialEmail in src/data/contactContent.ts to activate one-click inbox delivery.",
  },

  directory: {
    id: "sanctuary-directory",
    columns: [
      {
        id: "location",
        number: "01",
        label: "SANCTUARY BASE",
        primary: "Kolkata, West Bengal",
        secondary:
          "Confirmed street address will be published here once finalised by the foundation.",
      },
      {
        id: "reception",
        number: "02",
        label: "VISITS & OBSERVANCES",
        primary: "By Prior Appointment",
        secondary:
          "Gathering timings are shared in advance on the Events page and via email.",
      },
      {
        id: "telephone",
        number: "03",
        label: "TELEPHONE DESK",
        primary: "Pending Confirmation",
        secondary:
          "Official reception telephone details will appear here once published.",
      },
    ],
  },
};
