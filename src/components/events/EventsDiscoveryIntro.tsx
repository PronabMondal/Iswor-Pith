import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { EventItem, EventsIntroConfig } from "@/data/eventsContent";

export interface EventsDiscoveryIntroProps {
  config: EventsIntroConfig;
  featuredEvent?: EventItem;
  onViewFeaturedEvent?: (event: EventItem) => void;
}

export function EventsDiscoveryIntro({
  config,
  featuredEvent,
  onViewFeaturedEvent,
}: EventsDiscoveryIntroProps) {
  const spotlightImage = featuredEvent?.image ?? config.fallbackSpotlight.image;
  const spotlightCategory =
    featuredEvent?.categoryLabel ?? config.fallbackSpotlight.categoryLabel;
  const spotlightTitle =
    featuredEvent?.title ?? config.fallbackSpotlight.title;

  return (
    <section
      id={config.id}
      className="border-b border-border-subtle bg-bg-primary py-10 sm:py-14 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: editorial discovery heading & actions */}
          <div className="space-y-6 lg:col-span-6 animate-[fade-up_600ms_ease-out_both] motion-reduce:animate-none">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 shrink-0 bg-accent"
              />
              <p className="text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase sm:text-xs">
                {config.label}
              </p>
            </div>

            <h1 className="font-serif text-[40px] leading-[1.06] font-normal tracking-[-0.015em] text-text-primary sm:text-[50px] md:text-[58px] lg:text-[64px] xl:text-[72px]">
              {config.title}
            </h1>

            <p className="max-w-xl text-[15px] leading-relaxed text-text-secondary sm:text-base lg:text-[18px]">
              {config.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                href="#upcoming-events"
                variant="primary"
                className="px-7 py-3.5 text-sm"
              >
                {config.exploreCtaLabel}
              </Button>
              <Button
                href="#event-calendar"
                variant="text"
                className="px-2 py-2 text-sm"
              >
                {config.calendarLinkLabel} &rarr;
              </Button>
            </div>
          </div>

          {/* Right column: prominent featured ceremony visual */}
          <div className="lg:col-span-6 animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none">
            <article className="group rounded-lg border border-border-subtle bg-surface-white p-4 transition-colors duration-200 hover:border-accent/80 sm:p-5 motion-reduce:transition-none">
              <MediaFrame
                image={spotlightImage}
                placeholderNote={featuredEvent?.placeholderNote}
                aspectRatio={featuredEvent ? "4/3" : "3/2"}
                sizes="(max-width: 1023px) 100vw, 48vw"
                hoverZoom
                className="rounded-md"
                imageClassName={
                  featuredEvent ? undefined : config.fallbackSpotlight.imageClassName
                }
              />

              {!featuredEvent && config.fallbackSpotlight.caption ? (
                <p className="mt-3 text-center text-xs tracking-wide text-text-secondary">
                  {config.fallbackSpotlight.caption}
                </p>
              ) : null}

              <div className="space-y-3 pt-4 sm:pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center border border-accent/40 bg-bg-secondary/70 px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-text-primary uppercase">
                    {spotlightCategory}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.16em] text-text-secondary uppercase">
                    {config.featuredLabel}
                  </span>
                </div>

                <h2 className="font-serif text-[24px] leading-snug font-normal text-text-primary sm:text-[28px]">
                  {spotlightTitle}
                </h2>

                {/* Render date and participation mode ONLY when genuine event data exists */}
                {featuredEvent ? (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary">
                    <span>{featuredEvent.dateBadge}</span>
                    <span aria-hidden="true" className="text-accent">
                      &bull;
                    </span>
                    <span>{featuredEvent.modeLabel}</span>
                  </div>
                ) : null}

                <div className="border-t border-border-subtle pt-3">
                  {featuredEvent && onViewFeaturedEvent ? (
                    <Button
                      variant="text"
                      onClick={() => onViewFeaturedEvent(featuredEvent)}
                      className="px-0 text-sm"
                    >
                      {config.viewEventLabel} &rarr;
                    </Button>
                  ) : (
                    <Button
                      href={config.fallbackSpotlight.viewHref}
                      variant="text"
                      className="px-0 text-sm"
                    >
                      {config.fallbackSpotlight.viewLabel} &rarr;
                    </Button>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
