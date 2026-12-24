"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LiveDarshanSectionConfig } from "@/data/mediaDarshanContent";

export interface LiveDarshanSectionProps {
  config: LiveDarshanSectionConfig;
}

export function LiveDarshanSection({ config }: LiveDarshanSectionProps) {
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const hasActiveStream = Boolean(
    config.liveStream?.isLive && config.liveStream.embedUrl
  );

  const handleWatchLiveClick = () => {
    playerWrapperRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    playerWrapperRef.current?.focus({ preventScroll: true });
  };

  const handleFullscreenToggle = async () => {
    const container = playerWrapperRef.current;
    if (!container || typeof document === "undefined") {
      return;
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
        setIsFullscreen(true);
      }
    } catch {
      // Ignore fullscreen rejections (e.g., restricted environments)
    }
  };

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Content — Left */}
          <Reveal className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow={config.eyebrow}
              title={config.title}
              subtitle={config.description}
            />

            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-medium tracking-[0.18em] text-text-secondary uppercase sm:text-xs">
                {config.includesHeading}
              </p>

              <ul className="space-y-2.5">
                {config.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-text-primary sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-px w-5 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary" onClick={handleWatchLiveClick}>
                {config.ctaLabel} &rarr;
              </Button>
              {hasActiveStream ? (
                <Button variant="secondary" onClick={handleFullscreenToggle}>
                  {isFullscreen
                    ? config.exitFullscreenLabel
                    : config.fullscreenLabel}
                </Button>
              ) : null}
            </div>
          </Reveal>

          {/* Stream Player / Graceful Offline State — Right */}
          <Reveal delayMs={80} className="space-y-5 lg:col-span-7">
            <div
              ref={playerWrapperRef}
              tabIndex={-1}
              className="overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {hasActiveStream && config.liveStream ? (
                <div>
                  <div className="flex items-center justify-between border-b border-border-subtle bg-surface-white px-4 py-2.5 sm:px-5">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8B1E1E] uppercase">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#B92B27]"
                      />
                      {config.liveBadgeLabel}
                    </span>
                    <span className="truncate pl-4 text-xs text-text-secondary">
                      {config.liveStream.title}
                    </span>
                  </div>

                  <div className="relative aspect-[16/9] w-full bg-[#1C1B16]">
                    <iframe
                      src={config.liveStream.embedUrl}
                      title={config.liveStream.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center p-6 text-center sm:aspect-[16/9] sm:p-10">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-md border border-dashed border-border-subtle bg-bg-primary/80 px-6 py-8">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary px-3.5 py-1 text-[11px] font-medium tracking-[0.16em] text-text-secondary uppercase">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-text-secondary/50"
                      />
                      {config.offlineBadgeLabel}
                    </span>

                    <h3 className="mt-5 font-serif text-2xl font-normal text-text-primary sm:text-[28px]">
                      {config.offlineTitle}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                      {config.offlineDescription}
                    </p>

                    <div className="mt-6">
                      <Button
                        href={config.offlineActionHref}
                        variant="secondary"
                      >
                        {config.offlineActionLabel} &rarr;
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-border-subtle bg-bg-secondary/55 p-4 sm:p-5">
                <h3 className="text-xs font-medium tracking-[0.16em] text-text-primary uppercase">
                  {config.upcomingHeading}
                </h3>
                {config.upcomingSessions.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {config.upcomingSessions.map((session) => (
                      <li
                        key={session.id}
                        className="flex items-start justify-between gap-3"
                      >
                        <span className="text-text-primary">{session.title}</span>
                        <span className="shrink-0 text-xs">
                          {session.confirmedDateTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {config.upcomingEmptyMessage}
                  </p>
                )}
              </div>

              <div className="rounded-md border border-border-subtle bg-bg-secondary/55 p-4 sm:p-5">
                <h3 className="text-xs font-medium tracking-[0.16em] text-text-primary uppercase">
                  {config.recordedHeading}
                </h3>
                {config.recordedVideos.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm">
                    {config.recordedVideos.map((video) => (
                      <li key={video.id}>
                        <a
                          href={video.href}
                          className="text-text-primary underline-offset-4 hover:text-accent-hover hover:underline"
                        >
                          {video.title}
                        </a>
                        {video.durationLabel ? (
                          <span className="ml-2 text-xs text-text-secondary">
                            ({video.durationLabel})
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {config.recordedEmptyMessage}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

