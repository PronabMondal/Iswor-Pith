import { MediaFrame } from "@/components/ui/MediaFrame";
import type { InitiativeItem } from "@/data/activitiesContent";

export interface InitiativeCardProps {
  item: InitiativeItem;
  index: number;
  exploreLabel: string;
}

export function InitiativeCard({
  item,
  index,
  exploreLabel,
}: InitiativeCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <a
      href={item.href}
      className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <MediaFrame
        image={item.cardImage}
        placeholderNote={item.cardPlaceholderNote}
        aspectRatio="16/10"
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
        hoverZoom
        className="transition-colors duration-200 ease-out group-hover:border-accent/70 motion-reduce:transition-none"
      />

      <div className="mt-4 flex flex-1 flex-col justify-between gap-3 border-t border-border-subtle pt-4 transition-colors duration-200 group-hover:border-accent/70 motion-reduce:transition-none">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[25px] leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-[27px] motion-reduce:transition-none">
            {item.title}
          </h3>
          <span className="text-[11px] font-medium tracking-[0.2em] text-accent-hover tabular-nums">
            {numberLabel}
          </span>
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-text-secondary uppercase transition-colors duration-200 group-hover:text-text-primary motion-reduce:transition-none">
          <span>{exploreLabel}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          >
            &rarr;
          </span>
        </span>
      </div>
    </a>
  );
}
