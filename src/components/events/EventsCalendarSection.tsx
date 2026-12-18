"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { EventItem, EventsCalendarConfig } from "@/data/eventsContent";
import { cn } from "@/lib/utils";

export interface EventsCalendarSectionProps {
  config: EventsCalendarConfig;
  events: readonly EventItem[];
  onSelectEvent?: (event: EventItem) => void;
}

export function EventsCalendarSection({
  config,
  events,
  onSelectEvent,
}: EventsCalendarSectionProps) {
  const initialDate = useMemo(() => {
    if (events.length > 0 && events[0]?.isoDate) {
      const parsed = new Date(`${events[0].isoDate}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        return { year: parsed.getFullYear(), month: parsed.getMonth() };
      }
    }
    const now = new Date();
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() };
  }, [events]);

  const [cursor, setCursor] = useState(initialDate);

  const firstWeekday = new Date(cursor.year, cursor.month, 1).getDay();
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();

  const monthEventsByDay = useMemo(() => {
    const map = new Map<number, EventItem[]>();
    for (const item of events) {
      const parsed = new Date(`${item.isoDate}T00:00:00`);
      if (
        !Number.isNaN(parsed.getTime()) &&
        parsed.getFullYear() === cursor.year &&
        parsed.getMonth() === cursor.month
      ) {
        const day = parsed.getDate();
        const existing = map.get(day) ?? [];
        existing.push(item);
        map.set(day, existing);
      }
    }
    return map;
  }, [events, cursor.year, cursor.month]);

  const monthEvents = useMemo(
    () =>
      Array.from(monthEventsByDay.entries())
        .sort(([a], [b]) => a - b)
        .flatMap(([, dayItems]) => dayItems),
    [monthEventsByDay]
  );

  const handlePreviousMonth = () => {
    setCursor((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setCursor((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  };

  const monthLabel = `${config.monthNames[cursor.month] ?? ""} ${cursor.year}`;

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-secondary py-14 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={config.eyebrow}
            title={config.title}
            subtitle={config.subtitle}
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Compact monthly grid */}
            <div className="border border-border-subtle bg-surface-white p-5 sm:p-6 lg:col-span-7">
              <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-4">
                <h3 className="font-serif text-2xl font-normal text-text-primary">
                  {monthLabel}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePreviousMonth}
                    aria-label={config.previousMonthLabel}
                    className="border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label={config.nextMonthLabel}
                    className="border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    &rarr;
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center">
                {config.weekdayLabels.map((weekday) => (
                  <div
                    key={weekday}
                    className="py-2 text-[11px] font-medium tracking-[0.12em] text-text-secondary uppercase"
                  >
                    {weekday}
                  </div>
                ))}

                {Array.from({ length: firstWeekday }).map((_, index) => (
                  <div key={`empty-${index}`} className="h-10 sm:h-11" />
                ))}

                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const dayEvents = monthEventsByDay.get(day) ?? [];
                  const hasEvents = dayEvents.length > 0;

                  return (
                    <div
                      key={day}
                      className={cn(
                        "flex h-10 flex-col items-center justify-center border text-xs sm:h-11 sm:text-sm",
                        hasEvents
                          ? "border-accent bg-accent/15 font-medium text-text-primary"
                          : "border-transparent text-text-secondary"
                      )}
                      title={
                        hasEvents
                          ? dayEvents.map((e) => e.title).join(", ")
                          : undefined
                      }
                    >
                      <span>{day}</span>
                      {hasEvents ? (
                        <span
                          aria-hidden="true"
                          className="mt-0.5 h-1 w-1 rounded-full bg-accent-hover"
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected month events list */}
            <div className="flex flex-col justify-between border border-border-subtle bg-bg-primary/80 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.2em] text-accent-hover uppercase">
                  {config.scheduledLabel} &mdash; {monthLabel}
                </p>

                {monthEvents.length === 0 ? (
                  <p className="text-[15px] leading-relaxed text-text-secondary">
                    {config.emptyMonthMessage}
                  </p>
                ) : (
                  <ul className="divide-y divide-border-subtle border-t border-border-subtle">
                    {monthEvents.map((item) => (
                      <li key={item.id} className="py-4">
                        <p className="text-xs font-medium tracking-[0.14em] text-accent-hover uppercase">
                          {item.dateBadge}
                        </p>
                        <h4 className="mt-1 font-serif text-xl font-normal text-text-primary">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs text-text-secondary">
                          {item.modeLabel} &bull; {item.location}
                        </p>
                        {onSelectEvent ? (
                          <button
                            type="button"
                            onClick={() => onSelectEvent(item)}
                            className="mt-2 text-xs font-medium text-text-primary underline-offset-4 hover:text-accent-hover hover:underline"
                          >
                            Register &rarr;
                          </button>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
