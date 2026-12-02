import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { EventEntry } from "@/data/siteContent";

export interface EventsSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  hideWhenEmpty?: boolean;
  emptyStateMessage?: string;
  items?: readonly EventEntry[];
}

export function EventsSection({
  id = "events",
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  hideWhenEmpty = false,
  emptyStateMessage = "No upcoming events or announcements are currently scheduled.",
  items = [],
}: EventsSectionProps) {
  if (hideWhenEmpty && items.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
            {ctaLabel && ctaHref ? (
              <Button href={ctaHref} variant="text" className="self-start md:self-auto">
                {ctaLabel} &rarr;
              </Button>
            ) : null}
          </div>
        </Reveal>

        <Reveal delayMs={75}>
          {items.length === 0 ? (
            <div className="border border-border-subtle bg-bg-secondary/45 px-6 py-8 sm:px-8">
              <p className="max-w-2xl text-[15px] leading-relaxed text-text-secondary">
                {emptyStateMessage}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border-subtle border-y border-border-subtle">
              {items.map((event) => (
                <li
                  key={event.id}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <p className="text-xs font-medium tracking-[0.14em] text-text-secondary uppercase md:col-span-3">
                    {event.date}
                  </p>
                  <div className="space-y-1.5 md:col-span-6">
                    <h3 className="font-serif text-2xl font-normal text-text-primary">
                      {event.title}
                    </h3>
                    {event.summary ? (
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {event.summary}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                    {event.location ? (
                      <span className="text-sm text-text-secondary">
                        {event.location}
                      </span>
                    ) : null}
                    {event.href ? (
                      <Button href={event.href} variant="text" className="px-0 text-sm">
                        Details &rarr;
                      </Button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
