import type { MediaAsset } from "@/data/siteContent";

export type ExperienceCategoryId =
  | "all"
  | "meditation-retreats"
  | "bhakti-satsang"
  | "wisdom-discourses"
  | "seva-community"
  | "youth-leadership"
  | "learning-workshops";

export type EventCategoryId = Exclude<ExperienceCategoryId, "all">;

export type ParticipationMode = "Online" | "In-Person" | "Hybrid";

export interface ExperienceCategory {
  id: ExperienceCategoryId;
  label: string;
}

export interface EventItem {
  id: string;
  title: string;
  categoryId: EventCategoryId;
  categoryLabel: string;
  /** ISO date string (YYYY-MM-DD) used for calendar matching */
  isoDate: string;
  /** Human-readable date badge label */
  dateBadge: string;
  time?: string;
  participationMode: ParticipationMode;
  modeLabel: string;
  location: string;
  summary: string;
  image?: MediaAsset;
  placeholderNote: string;
  registrationHref?: string;
}

export interface FeaturedSpotlightFallback {
  categoryLabel: string;
  title: string;
  image: MediaAsset;
  imageClassName?: string;
  caption?: string;
  viewLabel: string;
  viewHref: string;
}

export interface EventsIntroConfig {
  id: string;
  label: string;
  title: string;
  description: string;
  exploreCtaLabel: string;
  calendarLinkLabel: string;
  featuredLabel: string;
  viewEventLabel: string;
  fallbackSpotlight: FeaturedSpotlightFallback;
}

export interface ExperienceFilterSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  categories: readonly ExperienceCategory[];
}

export interface UpcomingEventsSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  registerLabel: string;
  emptyTitle: string;
  emptyMessage: string;
  emptyCategoryMessage: string;
  resetFilterLabel: string;
  notifyCtaLabel: string;
  contactCtaLabel: string;
}

export interface EventsCalendarConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  previousMonthLabel: string;
  nextMonthLabel: string;
  weekdayLabels: readonly string[];
  monthNames: readonly string[];
  emptyMonthMessage: string;
  scheduledLabel: string;
}

export interface EventRegistrationModalConfig {
  titlePrefix: string;
  notifyTitle: string;
  subtitle: string;
  fullNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  modeLabel: string;
  modeOptions: readonly string[];
  notesLabel: string;
  submitLabel: string;
  cancelLabel: string;
  closeAriaLabel: string;
  successTitle: string;
  successMessage: string;
  doneLabel: string;
}

export interface EventsPageContent {
  intro: EventsIntroConfig;
  filters: ExperienceFilterSectionConfig;
  upcoming: UpcomingEventsSectionConfig;
  calendar: EventsCalendarConfig;
  modal: EventRegistrationModalConfig;
  /** REAL DATA ONLY: Add verified EventItem entries when official events are scheduled. */
  items: readonly EventItem[];
}

export const EVENTS_PAGE_CONTENT: EventsPageContent = {
  intro: {
    id: "events-discovery",
    label: "EVENTS & EXPERIENCES",
    title: "Find Your Next Meaningful Experience.",
    description:
      "Discover spiritual gatherings, meditation, wisdom and opportunities to connect through meaningful experiences.",
    exploreCtaLabel: "Explore Events",
    calendarLinkLabel: "View Calendar",
    featuredLabel: "Featured Gathering",
    viewEventLabel: "View Event",
    fallbackSpotlight: {
      categoryLabel: "Bhakti & Satsang",
      title: "Sacred Gatherings & Upcoming Observances",
      image: {
        src: "/images/events/events.jpg",
        alt: "Spiritual ceremony at the ashram with devotees seated in prayer before floral offerings and the Maa Kali shrine",
        width: 2000,
        height: 1333,
      },
      imageClassName: "object-center",
      caption: "Moments of Faith, Devotion & Togetherness",
      viewLabel: "View Event",
      viewHref: "#upcoming-events",
    },
  },

  filters: {
    id: "explore-by-experience",
    eyebrow: "EXPERIENCE CATEGORIES",
    title: "Explore by Experience",
    categories: [
      { id: "all", label: "All Experiences" },
      { id: "meditation-retreats", label: "Meditation & Retreats" },
      { id: "bhakti-satsang", label: "Bhakti & Satsang" },
      { id: "wisdom-discourses", label: "Wisdom & Discourses" },
      { id: "seva-community", label: "Seva & Community" },
      { id: "youth-leadership", label: "Youth & Leadership" },
      { id: "learning-workshops", label: "Learning & Workshops" },
    ],
  },

  upcoming: {
    id: "upcoming-events",
    eyebrow: "SCHEDULE & GATHERINGS",
    title: "Upcoming Events",
    subtitle:
      "Verified spiritual gatherings, retreats, discourses, and community initiatives.",
    registerLabel: "Register",
    emptyTitle: "Upcoming gatherings will be announced soon",
    emptyMessage:
      "No upcoming gatherings or announcements are currently scheduled. Confirmed dates, participation formats, and registration details will appear here once announced.",
    emptyCategoryMessage:
      "No upcoming events are currently scheduled under this experience category.",
    resetFilterLabel: "View All Experiences",
    notifyCtaLabel: "Request Event Updates",
    contactCtaLabel: "Contact Us",
  },

  calendar: {
    id: "event-calendar",
    eyebrow: "MONTHLY OVERVIEW",
    title: "Event Calendar",
    subtitle:
      "Browse upcoming months to see confirmed observances and gathering dates as they are published.",
    previousMonthLabel: "Previous month",
    nextMonthLabel: "Next month",
    weekdayLabels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthNames: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    emptyMonthMessage:
      "No confirmed events scheduled for this month yet.",
    scheduledLabel: "Scheduled Events",
  },

  modal: {
    titlePrefix: "Register for",
    notifyTitle: "Request Upcoming Event Updates",
    subtitle:
      "Share your details below to receive confirmation or announcements when new gatherings are scheduled.",
    fullNameLabel: "Full Name",
    emailLabel: "Email Address",
    phoneLabel: "Phone Number (Optional)",
    modeLabel: "Preferred Participation Mode",
    modeOptions: ["In-Person", "Online", "Either"],
    notesLabel: "Questions or Notes (Optional)",
    submitLabel: "Submit Registration Request",
    cancelLabel: "Cancel",
    closeAriaLabel: "Close registration dialog",
    successTitle: "Request Recorded",
    successMessage:
      "Thank you for your interest. Our team will share confirmed details and updates with you as schedules are published.",
    doneLabel: "Done",
  },

  items: [],
};
