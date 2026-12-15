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
      className="group flex h-full flex-col border border-border-subtle bg-surface-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <MediaFrame
        image={item.cardImage}
        placeholderNote={item.cardPlaceholderNote}
        aspectRatio="4/3"
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
        hoverZoom
        className="border-0 border-b border-border-subtle"
      />

      <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium tracking-[0.2em] text-accent-hover uppercase">
            {numberLabel}
          </p>
          <h3 className="font-serif text-[26px] leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-[28px] motion-reduce:transition-none">
            {item.title}
          </h3>
        </div>

        <span className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-text-primary transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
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
