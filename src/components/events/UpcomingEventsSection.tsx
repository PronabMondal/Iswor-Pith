import { EventCard } from "@/components/events/EventCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type {
  EventItem,
  ExperienceCategoryId,
  UpcomingEventsSectionConfig,
} from "@/data/eventsContent";

export interface UpcomingEventsSectionProps {
  config: UpcomingEventsSectionConfig;
  allEventsCount: number;
  filteredEvents: readonly EventItem[];
  activeCategory: ExperienceCategoryId;
  onResetFilter: () => void;
  onRegisterEvent: (event: EventItem) => void;
  onOpenNotifyModal: () => void;
}

export function UpcomingEventsSection({
  config,
  allEventsCount,
  filteredEvents,
  activeCategory,
  onResetFilter,
  onRegisterEvent,
  onOpenNotifyModal,
}: UpcomingEventsSectionProps) {
  const isFilteredEmpty =
    allEventsCount > 0 && filteredEvents.length === 0 && activeCategory !== "all";

  return (
    <section
      id={config.id}
      className="scroll-mt-24 bg-bg-primary py-14 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={config.eyebrow}
            title={config.title}
            subtitle={config.subtitle}
          />
        </Reveal>

        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredEvents.map((event, index) => (
              <Reveal key={event.id} delayMs={index * 60} className="h-full">
                <EventCard
                  event={event}
                  registerLabel={config.registerLabel}
                  onRegister={onRegisterEvent}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delayMs={60}>
            <div className="border border-border-subtle bg-bg-secondary/45 px-6 py-10 sm:px-10 sm:py-12">
              <div className="max-w-2xl space-y-5">
                <h3 className="font-serif text-[26px] leading-snug font-normal text-text-primary sm:text-[30px]">
                  {config.emptyTitle}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary sm:text-base">
                  {isFilteredEmpty
                    ? config.emptyCategoryMessage
                    : config.emptyMessage}
                </p>
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  {isFilteredEmpty ? (
                    <Button
                      variant="primary"
                      onClick={onResetFilter}
                      className="px-6 py-3 text-sm"
                    >
                      {config.resetFilterLabel}
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={onOpenNotifyModal}
                      className="px-6 py-3 text-sm"
                    >
                      {config.notifyCtaLabel}
                    </Button>
                  )}
                  <Button
                    href="/contact"
                    variant="secondary"
                    className="px-6 py-3 text-sm"
                  >
                    {config.contactCtaLabel}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
