"use client";

import { useMemo, useState } from "react";
import { EventRegistrationModal } from "@/components/events/EventRegistrationModal";
import { EventsCalendarSection } from "@/components/events/EventsCalendarSection";
import { EventsDiscoveryIntro } from "@/components/events/EventsDiscoveryIntro";
import { ExperienceFilters } from "@/components/events/ExperienceFilters";
import { UpcomingEventsSection } from "@/components/events/UpcomingEventsSection";
import { useLanguage } from "@/context/LanguageContext";
import type { EventItem, ExperienceCategoryId } from "@/data/eventsContent";
import { getLocalizedBundle } from "@/data/i18n";

export function EventsPageClient() {
  const { locale } = useLanguage();
  const { intro, filters, upcoming, calendar, modal, items } =
    getLocalizedBundle(locale).events;

  const [activeCategory, setActiveCategory] =
    useState<ExperienceCategoryId>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const featuredEvent = items[0];

  const filteredEvents = useMemo(() => {
    if (activeCategory === "all") {
      return items;
    }
    return items.filter((event) => event.categoryId === activeCategory);
  }, [items, activeCategory]);

  const openRegistration = (event: EventItem | null) => {
    setSelectedEvent(event);
    setModalOpen(true);
  };

  return (
    <>
      <EventsDiscoveryIntro
        config={intro}
        featuredEvent={featuredEvent}
        onViewFeaturedEvent={(event) => openRegistration(event)}
      />

      <ExperienceFilters
        id={filters.id}
        eyebrow={filters.eyebrow}
        title={filters.title}
        categories={filters.categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <UpcomingEventsSection
        config={upcoming}
        allEventsCount={items.length}
        filteredEvents={filteredEvents}
        activeCategory={activeCategory}
        onResetFilter={() => setActiveCategory("all")}
        onRegisterEvent={(event) => openRegistration(event)}
        onOpenNotifyModal={() => openRegistration(null)}
      />

      <EventsCalendarSection
        config={calendar}
        events={items}
        onSelectEvent={(event) => openRegistration(event)}
      />

      <EventRegistrationModal
        isOpen={modalOpen}
        event={selectedEvent}
        config={modal}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
