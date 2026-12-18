import { Button } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { EventItem } from "@/data/eventsContent";

export interface EventCardProps {
  event: EventItem;
  registerLabel: string;
  onRegister: (event: EventItem) => void;
}

export function EventCard({
  event,
  registerLabel,
  onRegister,
}: EventCardProps) {
  return (
    <article
      id={`event-${event.id}`}
      className="group flex h-full flex-col border border-border-subtle bg-surface-white transition-colors duration-200 hover:border-accent/80 motion-reduce:transition-none"
    >
      <div className="relative">
        <MediaFrame
          image={event.image}
          placeholderNote={event.placeholderNote}
          aspectRatio="4/3"
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          hoverZoom
          className="border-0 border-b border-border-subtle"
        />
        <span className="absolute top-3 left-3 border border-border-subtle bg-bg-primary/95 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-text-primary uppercase">
          {event.dateBadge}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-medium tracking-[0.16em] text-accent-hover uppercase">
              {event.categoryLabel}
            </span>
            <span className="border border-border-subtle bg-bg-secondary/65 px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
              {event.modeLabel}
            </span>
          </div>

          <h3 className="font-serif text-[24px] leading-snug font-normal text-text-primary sm:text-[26px]">
            {event.title}
          </h3>

          <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
            {event.summary}
          </p>
        </div>

        <div className="space-y-4 border-t border-border-subtle pt-4">
          <div className="space-y-1 text-xs text-text-secondary sm:text-sm">
            {event.time ? <p>{event.time}</p> : null}
            <p className="font-medium text-text-primary/85">{event.location}</p>
          </div>

          {event.registrationHref ? (
            <Button
              href={event.registrationHref}
              variant="primary"
              className="w-full py-2.5 text-sm"
            >
              {registerLabel}
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={() => onRegister(event)}
              className="w-full py-2.5 text-sm"
            >
              {registerLabel}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
